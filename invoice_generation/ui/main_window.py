from PyQt6.QtWidgets import QMainWindow
from PyQt6.QtCore import Qt
from ui.welcome_widget import WelcomeWidget
from ui.login_widget import LoginWidget
from ui.register_widget import RegistrationWidget
from ui.invoice_widget import InvoiceWidget
from ui.dashboard_widget import DashboardWidget
from database.database_manager import DatabaseManager

class MainWindow(QMainWindow):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("Invoice Generator")
        
        # Open in fullscreen
        self.showFullScreen()

        self.database_manager = DatabaseManager()
        self.database_manager.create_tables()
        self.show_welcome_screen()

    def show_welcome_screen(self):
        self.welcome_widget = WelcomeWidget(self)
        self.setCentralWidget(self.welcome_widget)

    def show_login_screen(self):
        self.login_widget = LoginWidget(self)
        self.setCentralWidget(self.login_widget)

    def show_register_screen(self):
        self.register_widget = RegistrationWidget(self)
        self.setCentralWidget(self.register_widget)
    
    def show_dashboard_screen(self, username, company_id):
        self.dashboard_widget = DashboardWidget(self, username, company_id)
        self.setCentralWidget(self.dashboard_widget)

    def show_invoice_screen(self, username, company_id, products=None):
        self.invoice_widget = InvoiceWidget(self, username, company_id, products)
        self.setCentralWidget(self.invoice_widget)

if __name__ == "__main__":
    import sys
    from PyQt6.QtWidgets import QApplication
    app = QApplication(sys.argv)
    main_window = MainWindow()
    main_window.show()
    sys.exit(app.exec())
