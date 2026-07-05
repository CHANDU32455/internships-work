from PyQt6.QtWidgets import QWidget, QVBoxLayout, QHBoxLayout, QLineEdit, QPushButton, QLabel, QSpacerItem, QSizePolicy,QGroupBox
from PyQt6.QtCore import Qt
import requests

class RegistrationWidget(QWidget):
    def __init__(self, parent):
        super().__init__(parent)
        self.parent = parent

        # Create a vertical layout for the main content
        main_layout = QVBoxLayout()
        main_layout.setSpacing(15)

        # Create a horizontal layout for the back button
        top_layout = QHBoxLayout()

        # Add the back button to the top left
        back_button = QPushButton("Back")
        back_button.clicked.connect(self.back)
        back_button.setFixedWidth(100)
        top_layout.addWidget(back_button, alignment=Qt.AlignmentFlag.AlignLeft)

        top_layout.addSpacerItem(QSpacerItem(20, 40, QSizePolicy.Policy.Expanding, QSizePolicy.Policy.Minimum))

        main_layout.addLayout(top_layout)

        main_layout.addSpacerItem(QSpacerItem(20, 20, QSizePolicy.Policy.Minimum, QSizePolicy.Policy.Expanding))

        input_group_box = QGroupBox("Registration Details")  # Add a title to the group box if desired
        input_layout = QVBoxLayout()
        input_layout.setSpacing(15) 


        self.username_input = QLineEdit()
        self.username_input.setPlaceholderText("Username")
        self.username_input.setFixedWidth(400)
        input_layout.addWidget(self.username_input, alignment=Qt.AlignmentFlag.AlignCenter)

        self.password_input = QLineEdit()
        self.password_input.setPlaceholderText("Password")
        self.password_input.setEchoMode(QLineEdit.EchoMode.Password)
        self.password_input.setFixedWidth(400)
        input_layout.addWidget(self.password_input, alignment=Qt.AlignmentFlag.AlignCenter)

        self.company_name_input = QLineEdit()
        self.company_name_input.setPlaceholderText("Company Name")
        self.company_name_input.setFixedWidth(400)
        input_layout.addWidget(self.company_name_input, alignment=Qt.AlignmentFlag.AlignCenter)

        self.email_input = QLineEdit()
        self.email_input.setPlaceholderText("Email")
        self.email_input.setFixedWidth(400)
        input_layout.addWidget(self.email_input, alignment=Qt.AlignmentFlag.AlignCenter)

        self.address_input = QLineEdit()
        self.address_input.setPlaceholderText("Address")
        self.address_input.setFixedWidth(400)
        input_layout.addWidget(self.address_input, alignment=Qt.AlignmentFlag.AlignCenter)

        self.gstin_input = QLineEdit()
        self.gstin_input.setPlaceholderText("GSTIN")
        self.gstin_input.setFixedWidth(400)
        input_layout.addWidget(self.gstin_input, alignment=Qt.AlignmentFlag.AlignCenter)

        self.pan_input = QLineEdit()
        self.pan_input.setPlaceholderText("PAN")
        self.pan_input.setFixedWidth(400)
        input_layout.addWidget(self.pan_input, alignment=Qt.AlignmentFlag.AlignCenter)

        input_group_box.setLayout(input_layout)

        # Add the group box to the main layout
        main_layout.addWidget(input_group_box, alignment=Qt.AlignmentFlag.AlignCenter)

        self.message_label = QLabel("")
        self.message_label.setAlignment(Qt.AlignmentFlag.AlignCenter)
        main_layout.addWidget(self.message_label)

        register_button_style = """
            QPushButton {
                font-size: 16px;
                padding: 10px 20px;
                margin: 10px;
            }
        """

        register_button = QPushButton("Register")
        register_button.setStyleSheet(register_button_style)
        register_button.clicked.connect(self.register)
        register_button.setFixedWidth(400)
        main_layout.addWidget(register_button, alignment=Qt.AlignmentFlag.AlignCenter)

        # Add a spacer item at the bottom to improve vertical alignment
        main_layout.addSpacerItem(QSpacerItem(20, 40, QSizePolicy.Policy.Minimum, QSizePolicy.Policy.Expanding))

        self.setLayout(main_layout)

    def register(self):
        registration_data = {
            "username": self.username_input.text(),
            "password": self.password_input.text(),
            "company_name": self.company_name_input.text(),
            "email": self.email_input.text(),
            "address": self.address_input.text(),
            "gstin": self.gstin_input.text(),
            "pan": self.pan_input.text()
        }

        try:
            response = requests.post('http://127.0.0.1:5000/register', json=registration_data)
            data = response.json()

            if data['status'] == 'success':
                self.message_label.setText("Registration successful. Please log in.")
                self.parent.show_login_screen()
            else:
                self.message_label.setText(data['message'])
        except requests.exceptions.ConnectionError:
            self.message_label.setText("Error: Unable to connect to the server. Please check your connection.")
        except requests.exceptions.HTTPError as err:
            self.message_label.setText(f"HTTP error occurred: {err}")
        except Exception as e:
            self.message_label.setText(f"Error: {str(e)}")

    def back(self):
        self.parent.show_welcome_screen()

