from flask import Flask, redirect, request, jsonify
from flask_cors import CORS
from logic.business_logic import BusinessLogic
from database.database_manager import DatabaseManager

app = Flask(__name__)
CORS(app)

logic = BusinessLogic()
db_manager = DatabaseManager()



@app.route('/register', methods=['POST'])
def register():
    data = request.json
    try:
        logic.register_user(
            data['username'],
            data['password'],
            data['company_name'],
            data['email'],
            data['address'],
            data['gstin'],
            data['pan']
        )
        return jsonify({"status": "success", "message": "User registered successfully"}), 201
    except ValueError as e:
        return jsonify({"status": "error", "message": str(e)}), 400

@app.route('/login', methods=['POST'])
def login():
    data = request.json
    try:
        company_id = logic.login_user(data['username'], data['password'])
        return jsonify({"status": "success", "message": "Login successful", "company_id": company_id, "username": data['username']}), 200
    except ValueError as e:
        return jsonify({"status": "error", "message": str(e)}), 401

@app.route('/products', methods=['GET'])
def get_products():
    products = logic.get_products()
    return jsonify(products), 200

@app.route('/save_invoice', methods=['POST'])
def save_invoice():
    data = request.json
    try:
        logic.save_invoice(data['company_id'], data['username'], data['invoice_details'])
        return jsonify({"status": "success", "message": "Invoice saved successfully"}), 201
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route('/generate_pdf', methods=['POST'])
def generate_pdf():
    data = request.json
    try:
        file_path = f"invoices/{data['client_name']}_invoice.pdf"
        logic.generate_pdf_invoice(data['invoice_details'], file_path)
        return jsonify({"status": "success", "message": "PDF generated successfully", "file_path": file_path}), 200
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)
