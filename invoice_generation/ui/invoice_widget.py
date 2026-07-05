import json
import re
from PyQt6.QtWidgets import (
    QWidget, QVBoxLayout, QLineEdit, QPushButton, QLabel, QHBoxLayout,
    QComboBox, QSpinBox, QTableWidget, QTableWidgetItem, QMessageBox, QFileDialog,QCompleter,
    QHeaderView
)
from PyQt6.QtCore import Qt
from logic.business_logic import BusinessLogic

EMAIL_REGEX = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
MOBILE_REGEX = r'^[6-9]\d{9}$'
USE_LOCAL_STORAGE = False  # Example: Assume we want to use local storage


class InvoiceWidget(QWidget):
    def __init__(self, parent, username, company_id,products=None):
        super().__init__(parent)
        self.username = username
        self.company_id = company_id
        self.logic = BusinessLogic()
        self.products = products or {}

        # layout = QVBoxLayout()
        self.layout = QVBoxLayout()
        self.setLayout(self.layout)

        self.heading = QLabel("Last But Not Least,Lets Generate Your Invoice!")
        self.heading.setStyleSheet("font-size: 24px; font-weight: bold;")
        self.heading.setAlignment(Qt.AlignmentFlag.AlignCenter)
        self.layout.addWidget(self.heading)

        formlayout = QVBoxLayout()

        self.client_name_input = QLineEdit()
        self.client_name_input.setPlaceholderText("Client Name")

        self.client_address_input = QLineEdit()
        self.client_address_input.setPlaceholderText("Client Address")

        self.client_email_input = QLineEdit()
        self.client_email_input.setPlaceholderText("Client Email")

        self.client_mobile_input = QLineEdit()
        self.client_mobile_input.setPlaceholderText("Client Mobile")

        self.client_name_input.setMaximumSize(500, 50)
        self.client_address_input.setMaximumSize(500, 50)
        self.client_email_input.setMaximumSize(500, 50)
        self.client_mobile_input.setMaximumSize(500, 50)

        formlayout.addWidget(self.client_name_input)
        formlayout.addWidget(self.client_address_input)
        formlayout.addWidget(self.client_email_input)
        formlayout.addWidget(self.client_mobile_input)

        formlayout.setAlignment(Qt.AlignmentFlag.AlignCenter)
        self.layout.addLayout(formlayout)

        product_layout = QHBoxLayout()

        # Add search box for products
        # self.product_search = QLineEdit()
        # self.product_search.setPlaceholderText("Search Product")
        # self.product_search.textChanged.connect(self.filter_products)
        # self.product_search.setMinimumWidth(200)  # Set minimum width for search box
        # product_layout.addWidget(self.product_search)

        # self.product_dropdown = QComboBox()
        # self.product_data = self.logic.get_products()
        # self.product_dropdown.addItems(self.product_data.keys())
        # self.product_dropdown.setMinimumWidth(250)  # Set minimum width for dropdown
        # self.product_dropdown.setSizeAdjustPolicy(QComboBox.SizeAdjustPolicy.AdjustToContents)  # Adjust size to content
        # self.product_dropdown.view().setMinimumWidth(self.product_dropdown.minimumSizeHint().width())
        # product_layout.addWidget(self.product_dropdown)

        # self.product_dropdown = QComboBox()
        # self.populate_product_dropdown()
        # # self.product_dropdown.addItems(self.products.keys())
        # self.product_dropdown.setMinimumWidth(250)  # Set minimum width for dropdown
        # self.product_dropdown.setSizeAdjustPolicy(QComboBox.SizeAdjustPolicy.AdjustToContents)  # Adjust size to content
        # self.product_dropdown.view().setMinimumWidth(self.product_dropdown.minimumSizeHint().width())
        # self.layout.addWidget(self.product_dropdown)

        self.product_dropdown = QComboBox()
        self.product_dropdown.setEditable(True) 
        self.product_dropdown.setStyleSheet("width: 300px;")
        self.product_dropdown.setSizeAdjustPolicy(QComboBox.SizeAdjustPolicy.AdjustToContents)

        self.populate_product_dropdown()  

        completer = QCompleter(self.products.keys())  
        completer.setCompletionMode(QCompleter.CompletionMode.PopupCompletion)  
        self.product_dropdown.setCompleter(completer) 
        product_layout.addWidget(self.product_dropdown)

        self.quantity_input = QSpinBox()
        self.quantity_input.setMinimum(1)
        self.quantity_input.setMaximum(1000)
        self.quantity_input.setStyleSheet("width: 300px;")
        product_layout.addWidget(self.quantity_input)

        product_layout.setAlignment(Qt.AlignmentFlag.AlignCenter)
        self.layout.addLayout(product_layout)

        add_product_button_layout = QVBoxLayout()
        add_product_button = QPushButton("Add Product")
        add_product_button.clicked.connect(self.add_product)
        add_product_button.setStyleSheet("width: 200px;")

        add_product_button_layout.addWidget(add_product_button)
        add_product_button_layout.setAlignment(Qt.AlignmentFlag.AlignCenter)
        self.layout.addLayout(add_product_button_layout)

         # create tablelayout and place table,total label, message label
        tablelayout = QVBoxLayout()

        # Styled invoice table
        self.invoice_table = QTableWidget(0, 5)
        self.invoice_table.setHorizontalHeaderLabels(['Product', 'Quantity', 'Price Per Unit', 'Total Price', 'Actions'])
        # added to set this table to centre align
        self.invoice_table.horizontalHeader().setDefaultAlignment(Qt.AlignmentFlag.AlignHCenter)
        self.invoice_table.horizontalHeader().setSectionResizeMode(0, QHeaderView.ResizeMode.Stretch)           
        # items added to table are un editable inside
        self.invoice_table.setEditTriggers(QTableWidget.EditTrigger.NoEditTriggers)
        self.invoice_table.setMaximumSize(800, 600)  

        # Total label styling
        self.total_label = QLabel("Total: ₹0.00")
        self.total_label.setStyleSheet("font-size: 16px; font-weight: bold;")

        self.message_label = QLabel("")
        self.message_label.setStyleSheet("color: red;")

        tablelayout.addWidget(self.invoice_table)
        tablelayout.addWidget(self.total_label)
        tablelayout.addWidget(self.message_label)

        tablelayout.setAlignment(Qt.AlignmentFlag.AlignCenter)

        self.layout.addLayout(tablelayout)

        buttonlayout = QVBoxLayout()
        save_button = QPushButton("Save Invoice")
        save_button.clicked.connect(self.save_invoice)
        save_button.setMaximumSize(300, 75)

        generate_pdf_button = QPushButton("Generate PDF")
        generate_pdf_button.clicked.connect(self.generate_pdf)
        generate_pdf_button.setMinimumWidth(300)

        logout_button = QPushButton("Logout")
        logout_button.clicked.connect(self.logout)
        logout_button.setMaximumWidth(300)

        buttonlayout.addWidget(save_button)
        buttonlayout.addWidget(generate_pdf_button)
        buttonlayout.addWidget(logout_button)

        buttonlayout.setAlignment(Qt.AlignmentFlag.AlignCenter)
        self.layout.addLayout(buttonlayout)

        # added
        self.setup_invoice_page()
        self.setLayout(self.layout)
    #added code
    def setup_invoice_page(self):
        # Placeholder for initial setup logic
        pass

    def refresh(self):
        # Refresh logic for the invoice page
        self.setup_invoice_page()  # Refresh the invoice details

    def populate_product_dropdown(self):
        self.product_dropdown.clear()
        # Add only the item names to the dropdown
        for item in self.products.keys():
            self.product_dropdown.addItem(item)

    def filter_products(self):
        search_text = self.product_search.text().lower()
        filtered_products = [product for product in self.products.keys() if search_text in product.lower()]

        self.product_dropdown.clear()
        self.product_dropdown.addItems(filtered_products)

    def add_product(self):
        product_name = self.product_dropdown.currentText()
        quantity = self.quantity_input.value()

        if product_name in self.products:
            # price = self.products[product_name]['price']
            # total_price = price * quantity
            product_info = self.products[product_name]  # Ensure this is a dictionary
            price = product_info['price']
            total_price = price * quantity

            row_position = self.invoice_table.rowCount()
            self.invoice_table.insertRow(row_position)

            self.invoice_table.setItem(row_position, 0, QTableWidgetItem(product_name))
            self.invoice_table.setItem(row_position, 1, QTableWidgetItem(str(quantity)))
            self.invoice_table.setItem(row_position, 2, QTableWidgetItem(f"₹{price:.2f}"))
            self.invoice_table.setItem(row_position, 3, QTableWidgetItem(f"₹{total_price:.2f}"))

            remove_button = QPushButton("Remove")
            remove_button.clicked.connect(lambda _, row=row_position: self.remove_product(row))
            self.invoice_table.setCellWidget(row_position, 4, remove_button)

            self.update_total()
        else:
            QMessageBox.warning(self, "Error", "Product not available.")

    def remove_product(self, row):
        self.invoice_table.removeRow(row)
        self.update_total()

    def update_total(self):
        total = sum(float(self.invoice_table.item(row, 3).text().replace("₹", "")) for row in
                    range(self.invoice_table.rowCount()))
        self.total_label.setText(f"Total: ₹{total:.2f}")

    def save_invoice(self):
        client_name = self.client_name_input.text().strip()
        client_address = self.client_address_input.text().strip()
        client_email = self.client_email_input.text().strip()
        client_mobile_no = self.client_mobile_input.text().strip()

        if not (client_name and client_address and client_email and client_mobile_no):
            QMessageBox.warning(self, "Incomplete Details", "Please provide complete client details.")
            return

        if not re.match(EMAIL_REGEX, client_email):
            QMessageBox.warning(self, "Invalid Email", "Please enter a valid email address.")
            return

        if not re.match(MOBILE_REGEX, client_mobile_no):
            QMessageBox.warning(self, "Invalid Mobile Number", "Please enter a valid 10-digit mobile number.")
            return

        invoice_details = {
            "client_name": client_name,
            "client_address": client_address,
            "client_email": client_email,
            "client_mobile_no": client_mobile_no,
            "products": []
        }

        for row in range(self.invoice_table.rowCount()):
            product = {
                "name": self.invoice_table.item(row, 0).text(),
                "quantity": int(self.invoice_table.item(row, 1).text()),
                "price": float(self.invoice_table.item(row, 2).text().replace("₹", "")),
                "total_price": float(self.invoice_table.item(row, 3).text().replace("₹", ""))
            }
            invoice_details["products"].append(product)

        if USE_LOCAL_STORAGE:
            try:
                self.update_invoice_locally(invoice_details)
            except Exception as e:
                QMessageBox.critical(self, "Error", f"An error occurred while updating the invoice locally: {e}")
                return

        try:
            self.logic.save_invoice(self.company_id, self.username, invoice_details)
        except Exception as e:
            QMessageBox.critical(self, "Error", f"An error occurred while saving the invoice: {e}")
            return

        QMessageBox.information(self, "Invoice Saved", "The invoice has been saved successfully.")

    def update_invoice_locally(self, new_invoice):
        filename = "invoices.json"
        try:
            with open(filename, 'r') as file:
                invoices = json.load(file)
        except FileNotFoundError:
            invoices = []

        invoices.append(new_invoice)

        with open(filename, 'w') as file:
            json.dump(invoices, file, indent=4)

    def generate_pdf(self):
        client_name = self.client_name_input.text().strip()
        client_address = self.client_address_input.text().strip()
        client_email = self.client_email_input.text().strip()
        client_mobile_no = self.client_mobile_input.text().strip()

        if not (client_name and client_address and client_email and client_mobile_no):
            QMessageBox.warning(self, "Incomplete Details", "Please provide complete client details.")
            return

        if not re.match(EMAIL_REGEX, client_email):
            QMessageBox.warning(self, "Invalid Email", "Please enter a valid email address.")
            return

        if not re.match(MOBILE_REGEX, client_mobile_no):
            QMessageBox.warning(self, "Invalid Mobile Number", "Please enter a valid 10-digit mobile number.")
            return

        invoice_details = {
            "client_name": client_name,
            "client_address": client_address,
            "client_email": client_email,
            "client_mobile_no": client_mobile_no,
            "products": []
        }

        for row in range(self.invoice_table.rowCount()):
            product = {
                "name": self.invoice_table.item(row, 0).text(),
                "quantity": int(self.invoice_table.item(row, 1).text()),
                "price": float(self.invoice_table.item(row, 2).text().replace("₹", "")),
                "total_price": float(self.invoice_table.item(row, 3).text().replace("₹", ""))
            }
            invoice_details["products"].append(product)

        try:
            file_dialog = QFileDialog(self)
            file_path, _ = file_dialog.getSaveFileName(self, "Save PDF", "", "PDF Files (*.pdf)")
            if file_path:
                self.logic.generate_pdf_invoice(invoice_details, file_path)
                QMessageBox.information(self, "PDF Generated", "PDF invoice generated successfully.")
        except Exception as e:
            QMessageBox.critical(self, "Error", f"An error occurred while generating the PDF invoice: {e}")

        self.clear_invoice()

    def clear_invoice(self):
        self.invoice_table.setRowCount(0)
        self.total_label.setText("Total: ₹0.00")
        self.client_name_input.clear()
        self.client_address_input.clear()
        self.client_email_input.clear()
        self.client_mobile_input.clear()
        self.message_label.clear()

    def logout(self):
        self.parent().show_welcome_screen()