import re
import json
import logging
from datetime import datetime
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter, inch
from reportlab.platypus import Table, TableStyle
from reportlab.pdfgen import canvas
from database.database_manager import DatabaseManager

EMAIL_REGEX = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
MOBILE_REGEX = r'^[6-9]\d{9}$'
PAN_REGEX = r'^[A-Z]{5}[0-9]{4}[A-Z]$'
GSTIN_REGEX = r'^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}[Z]{1}[0-9A-Z]{1}$'

class BusinessLogic:
    def __init__(self):
        self.db_manager = DatabaseManager()

    def register_user(self, username, password, company_name, email, address, gstin, pan):
        if not (username and password and company_name and email and address and gstin and pan):
            raise ValueError("Please fill in all fields.")

        if not re.match(EMAIL_REGEX, email):
            raise ValueError("Please enter a valid email address.")

        if not re.match(PAN_REGEX, pan):
            raise ValueError("Please enter a valid PAN.")

        if not re.match(GSTIN_REGEX, gstin):
            raise ValueError("Please enter a valid GSTIN.")

        try:
            DatabaseManager.execute_query(
                "INSERT INTO companies (company_name, email, address, GSTIN, PAN) VALUES (?, ?, ?, ?, ?)",
                (company_name, email, address, gstin, pan))
            company_id = DatabaseManager.fetch_one("SELECT last_insert_rowid()")[0]
            DatabaseManager.execute_query("INSERT INTO users (username, password, company_id) VALUES (?, ?, ?)",
                                          (username, password, company_id))
            logging.debug(f"User {username} registered successfully.")
            return True
        except Exception as e:
            logging.error(f"Registration failed for user {username}: {str(e)}")
            raise ValueError("Registration failed. Please try again.")

    def login_user(self, username, password):
        result = self.db_manager.fetch_one("SELECT company_id FROM users WHERE username=? AND password=?",
                                           (username, password))
        if result:
            logging.debug(f"User {username} logged in successfully.")
            return result[0]
        else:
            logging.warning(f"Login failed for user {username}.")
            raise ValueError("Invalid username or password.")

    def get_products(self):
        # This method remains unchanged
        return {
            "Apple": {"price": 100},
            "Banana": {"price": 30},
            "Mango": {"price": 150},
            "Milk": {"price": 50},
            "Bread": {"price": 40},
            "Rice": {"price": 60},
            "Sugar": {"price": 45},
            "Salt": {"price": 20},
            "Eggs": {"price": 6},
            "Chicken": {"price": 200},
        }

    def save_invoice(self, company_id, username, invoice_details):
        try:
            self.db_manager.execute_query("""
                INSERT INTO invoices (company_id, user_id, invoice_details)
                VALUES (?, (SELECT id FROM users WHERE username = ?), ?)
            """, (company_id, username, json.dumps(invoice_details)))
            logging.debug(f"Invoice saved successfully for user {username}")
            return True
        except Exception as e:
            logging.error(f"Error saving invoice for user {username}: {str(e)}")
            raise ValueError("Failed to save invoice. Please try again.")

    def generate_pdf_invoice(self, invoice_details, file_path):
        # This method remains largely unchanged
        c = canvas.Canvas(file_path, pagesize=letter)
        width, height = letter

        c.drawString(100, height - 100, f"Invoice for {invoice_details['client_name']}")
        c.drawString(100, height - 120, f"Address: {invoice_details['client_address']}")
        c.drawString(100, height - 140, f"Email: {invoice_details['client_email']}")
        c.drawString(100, height - 160, f"Mobile: {invoice_details['client_mobile_no']}")

        data = [['Product', 'Quantity', 'Price Per Unit', 'Total Price']]
        for product in invoice_details['products']:
            data.append([
                product['name'],
                str(product['quantity']),
                f"₹{product['price']:.2f}",
                f"₹{product['total_price']:.2f}"
            ])

        table = Table(data)
        table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.grey),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
            ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
            ('BACKGROUND', (0, 1), (-1, -1), colors.beige),
            ('GRID', (0, 0), (-1, -1), 1, colors.black),
        ]))

        table.wrapOn(c, width, height)
        table.drawOn(c, 100, height - 300)

        c.save()
        logging.debug(f"PDF invoice generated: {file_path}")
        return True