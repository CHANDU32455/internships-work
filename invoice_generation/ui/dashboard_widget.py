from PyQt6.QtWidgets import QWidget, QVBoxLayout, QLineEdit,QHeaderView, QPushButton, QLabel, QTableWidget, QTableWidgetItem, QAbstractItemView, QMessageBox,QSpacerItem,QSizePolicy
from PyQt6.QtCore import Qt

class DashboardWidget(QWidget):
    def __init__(self, parent, username, company_id):
        super().__init__(parent)
        self.parent = parent
        self.username = username
        self.company_id = company_id

        layout = QVBoxLayout()
        # Welcome label
        self.welcome_label = QLabel(f"Welcome, {username}")
        self.welcome_label.setStyleSheet("font-size: 24px; font-weight: bold;")
        layout.addWidget(self.welcome_label, alignment=Qt.AlignmentFlag.AlignCenter)

        # Horizontal layout for item input and price input
        input_layout = QVBoxLayout()

        self.item_input = QLineEdit()
        self.item_input.setPlaceholderText("Item Name")
        self.item_input.setFixedWidth(400)
        input_layout.addWidget(self.item_input, alignment=Qt.AlignmentFlag.AlignCenter)

        self.price_input = QLineEdit()
        self.price_input.setPlaceholderText("Item Price")
        self.price_input.setFixedWidth(400)
        input_layout.addWidget(self.price_input, alignment=Qt.AlignmentFlag.AlignCenter)

        # Add Item button below inputs
        add_button = QPushButton("Add Item")
        add_button.clicked.connect(self.add_item)
        input_layout.addWidget(add_button, alignment=Qt.AlignmentFlag.AlignCenter)

        # Center the input layout horizontally
        input_layout_widget = QWidget()
        input_layout_widget.setLayout(input_layout)
        layout.addWidget(input_layout_widget, alignment=Qt.AlignmentFlag.AlignCenter)

        # Table widget to display items and prices
        table_layout = QVBoxLayout()
        self.table = QTableWidget(0, 3)
        self.table.setHorizontalHeaderLabels(["Item", "Price", "Actions"])
        self.table.setSelectionBehavior(QTableWidget.SelectionBehavior.SelectRows)
        self.table.setEditTriggers(QAbstractItemView.EditTrigger.NoEditTriggers)
        self.table.horizontalHeader().setSectionResizeMode(QHeaderView.ResizeMode.Stretch)
        self.table.setMaximumSize(800, 500)
        table_layout.addWidget(self.table)
        table_layout.setAlignment(Qt.AlignmentFlag.AlignCenter)
        layout.addLayout(table_layout)

        # Button to go to invoice page
        refreshbutton_layout = QVBoxLayout()
        refresh_button = QPushButton("Update the Invoice Page")
        refresh_button.clicked.connect(self.refresh_invoice_page)
        refresh_button.setFixedWidth(400)
        refreshbutton_layout.addWidget(refresh_button)
        refreshbutton_layout.setAlignment(Qt.AlignmentFlag.AlignCenter)
        layout.addLayout(refreshbutton_layout)
        self.setLayout(layout)

        self.products = {}  # Initialize a dictionary to store items and prices

    def add_item(self):
        item = self.item_input.text().strip()
        item_price = self.price_input.text().strip()
        try:
            price = float(item_price)
            if item and price >= 0:
                if item not in self.products:
                    self.products[item] = {"price": price}
                    self.update_table()
                    self.item_input.clear()
                    self.price_input.clear()
                else:
                    QMessageBox.warning(self, "Duplicate Item", "Item already exists in the list.")
            else:
                raise ValueError("Invalid item or price")
        except ValueError as e:
            self.welcome_label.setText(f"Error: {str(e)}")

    def update_table(self):
        self.table.setRowCount(0)
        for row, (item, data) in enumerate(self.products.items()):
            self.table.insertRow(row)
            self.table.setItem(row, 0, QTableWidgetItem(item))
            self.table.setItem(row, 1, QTableWidgetItem(f"₹{data['price']:.2f}"))

            remove_button = QPushButton("Remove")
            remove_button.clicked.connect(lambda _, r=row: self.remove_item(r))
            self.table.setCellWidget(row, 2, remove_button)

    def remove_item(self, row):
        item = self.table.item(row, 0).text()
        if item in self.products:
            del self.products[item]
            self.update_table()
        else:
            QMessageBox.warning(self, "Error", "Item not found in the list.")

    def refresh_invoice_page(self):
        # self.parent.show_invoice_screen(self.username, self.company_id, self.products)
        if not self.products:
            QMessageBox.warning(self, "No Items", "Please add at least one item before updating the invoice page.")
        else:
            self.parent.show_invoice_screen(self.username, self.company_id, self.products)  
