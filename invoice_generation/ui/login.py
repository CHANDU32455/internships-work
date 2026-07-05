from PyQt6.QtWidgets import QWidget, QVBoxLayout, QLineEdit, QPushButton, QLabel , QSpacerItem ,QSizePolicy
from PyQt6.QtCore import Qt
import requests

class LoginWidget(QWidget):
    def __init__(self, parent):
        super().__init__(parent)
        self.parent = parent

        layout = QVBoxLayout()
        layout.setAlignment(Qt.AlignmentFlag.AlignCenter)

        title_label = QLabel("Login")
        layout.addWidget(title_label, alignment=Qt.AlignmentFlag.AlignCenter)

        self.username_input = QLineEdit()
        self.username_input.setPlaceholderText("Username")
        layout.addWidget(self.username_input)

        self.password_input = QLineEdit()
        self.password_input.setPlaceholderText("Password")
        self.password_input.setEchoMode(QLineEdit.EchoMode.Password)
        layout.addWidget(self.password_input)

        self.message_label = QLabel("")
        layout.addWidget(self.message_label)

        login_button = QPushButton("Login")
        login_button.clicked.connect(self.login)
        layout.addWidget(login_button)

        back_button = QPushButton("Back")
        back_button.clicked.connect(self.back)
        layout.addWidget(back_button)

        self.setLayout(layout)

    def login(self):
        username = self.username_input.text()
        password = self.password_input.text()

        try:
            response = requests.post('http://127.0.0.1:5000/login', json={'username': username, 'password': password})
            data = response.json()

            if data['status'] == 'success':
                self.parent.show_invoice_screen(username, data['company_id'])
            else:
                self.message_label.setText(data['message'])
        except Exception as e:
            self.message_label.setText(f"Error: {str(e)}")

    def back(self):
        self.parent.show_welcome_screen()
