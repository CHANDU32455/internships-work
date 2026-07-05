from PyQt6.QtWidgets import (
    QWidget,
    QVBoxLayout,
    QLineEdit,
    QPushButton,
    QLabel,
    QHBoxLayout,
    QSpacerItem,
    QSizePolicy
)
from PyQt6.QtGui import QFont
from PyQt6.QtCore import Qt
import requests

class LoginWidget(QWidget):
    def __init__(self, parent):
        super().__init__(parent)
        self.parent = parent

        # Main layout
        main_layout = QVBoxLayout()
        
        # Top layout for the back button
        top_layout = QHBoxLayout()
        back_button = QPushButton("Back")
        back_button.clicked.connect(self.back)
        back_button.setFixedWidth(100)
        top_layout.addWidget(back_button, alignment=Qt.AlignmentFlag.AlignLeft)

        # Add the top layout to the main layout
        main_layout.addLayout(top_layout)

        # Spacer to push content below the top layout to the center
        main_layout.addSpacerItem(QSpacerItem(20, 40, QSizePolicy.Policy.Minimum, QSizePolicy.Policy.Expanding))

        # Center layout for the login form
        center_layout = QVBoxLayout()
        center_layout.setAlignment(Qt.AlignmentFlag.AlignCenter)

        # Title label
        title_label = QLabel("Login")
        title_label.setFont(QFont('Arial', 20, weight=QFont.Weight.Bold))
        title_label.setAlignment(Qt.AlignmentFlag.AlignCenter)
        center_layout.addWidget(title_label)

        # Create a container widget for username and password inputs
        input_container = QWidget()
        input_layout = QVBoxLayout(input_container)
        input_layout.setSpacing(15)

        self.username_input = QLineEdit()
        self.username_input.setFixedWidth(200)
        self.username_input.setPlaceholderText("Username")
        input_layout.addWidget(self.username_input, alignment=Qt.AlignmentFlag.AlignCenter)

        self.password_input = QLineEdit()
        self.password_input.setFixedWidth(200)
        self.password_input.setPlaceholderText("Password")
        self.password_input.setEchoMode(QLineEdit.EchoMode.Password)
        input_layout.addWidget(self.password_input, alignment=Qt.AlignmentFlag.AlignCenter)

        # Add the input container to the center layout
        center_layout.addWidget(input_container)

        self.message_label = QLabel("")
        self.message_label.setAlignment(Qt.AlignmentFlag.AlignCenter)
        center_layout.addWidget(self.message_label)

        button_style = """
            QPushButton {
                font-size: 16px;
                padding: 10px 20px;
                margin: 10px;
            }
        """

        # Login button
        login_button = QPushButton("Login")
        login_button.setStyleSheet(button_style)
        login_button.clicked.connect(self.login)
        login_button.setFixedWidth(200)
        center_layout.addWidget(login_button, alignment=Qt.AlignmentFlag.AlignCenter)

        # Add the center layout to the main layout
        main_layout.addLayout(center_layout)

        # Spacer to push content above the bottom layout to the center
        main_layout.addSpacerItem(QSpacerItem(20, 40, QSizePolicy.Policy.Minimum, QSizePolicy.Policy.Expanding))

        self.setLayout(main_layout)

    def login(self):
        username = self.username_input.text()
        password = self.password_input.text()
        try:
            response = requests.post('http://127.0.0.1:5000/login', json={'username': username, 'password': password})
            data = response.json()

            if data['status'] == 'success':
                self.parent.show_dashboard_screen(username, data['company_id'])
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
