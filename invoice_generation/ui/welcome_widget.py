from PyQt6.QtWidgets import QWidget, QVBoxLayout, QPushButton
from PyQt6.QtGui import QFont
from PyQt6.QtWidgets import QLabel
from PyQt6.QtCore import Qt

class WelcomeWidget(QWidget):
    def __init__(self, parent):
        super().__init__(parent)
        layout = QVBoxLayout()
        #background-image: linear-gradient(0deg, #D9AFD9 0%, #97D9E1 100%);  Cool blue gradient

        # welcome_label = QLabel("Welcome<br>To<br>Invoice Generator")
        # # welcomelabel2 = QLabel("")
        # # welcomelabel3 = QLabel("Invoice Generator")
        # welcome_label.setFont(QFont('Arial', 24, weight=QFont.Weight.Bold))
        # # welcomelabel2.setFont(QFont('Arial', 24, weight=QFont.Weight.Bold))
        # # welcomelabel3.setFont(QFont('Arial', 24, weight=QFont.Weight.Bold))
        # layout.addWidget(welcome_label, alignment=Qt.AlignmentFlag.AlignCenter)
        # # layout.addWidget(welcomelabel2, alignment=Qt.AlignmentFlag.AlignCenter)
        # # layout.addWidget(welcomelabel3, alignment=Qt.AlignmentFlag.AlignCenter)
        welcome_label = QLabel("<div style='text-align: center;'>Welcome<br>To<br>Invoice Generator</div>")
        welcome_label.setStyleSheet("font-size: 40px; font-weight: bold;")
        layout.addWidget(welcome_label, alignment=Qt.AlignmentFlag.AlignCenter)

        login_button_style = """
                           QPushButton {
                               font-family: 'Arial';
                               font-size: 16px;
                               padding: 10px 20px;
                               margin: 10px;
                               background-color: #3498db;
                               color: white;
                               border-radius: 10px;
                               border: 2px solid #2980b9;
                           }
                           QPushButton:hover {
                               background-color: #2980b9;
                               border: 2px solid #3498db;
                           }
                           QPushButton:pressed {
                               background-color: #1f6391;
                           }
                           """
        register_button_style = """
                           QPushButton {
                               font-family: 'Arial';
                               font-size: 16px;
                               padding: 10px 20px;
                               margin: 10px;
                               background-color: #3498db;
                               color: white;
                               border-radius: 10px;
                               border: 2px solid #2980b9;
                           }
                           QPushButton:hover {
                               background-color: #2980b9;
                               border: 2px solid #3498db;
                           }
                           QPushButton:pressed {
                               background-color: #1f6391;
                           }
                           """

        layout.addWidget(welcome_label, alignment=Qt.AlignmentFlag.AlignCenter)

        login_button = QPushButton("Login")
        login_button.setStyleSheet(login_button_style)
        login_button.clicked.connect(parent.show_login_screen)
        login_button.setMaximumSize(300, 75)
        layout.addWidget(login_button)

        register_button = QPushButton("Register")
        register_button.setStyleSheet(register_button_style)
        register_button.clicked.connect(parent.show_register_screen)
        register_button.setMaximumSize(300, 75)
        layout.addWidget(register_button)

        layout.setAlignment(Qt.AlignmentFlag.AlignCenter)    
    

        self.setLayout(layout)


