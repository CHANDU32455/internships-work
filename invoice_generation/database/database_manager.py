import sqlite3
import threading
import json
import os

USE_DATABASE = True  # Set this to False for 2-tier architecture
DATABASE = 'invoice_generator1.db'
JSON_FILE = 'local_storage.json'

class DatabaseManager:
    _local = threading.local()

    @classmethod
    def get_conn(cls):
        if USE_DATABASE:
            if not hasattr(cls._local, 'conn'):
                cls._local.conn = sqlite3.connect(DATABASE)
            return cls._local.conn
        else:
            if not os.path.exists(JSON_FILE):
                with open(JSON_FILE, 'w') as f:
                    json.dump({'companies': [], 'users': [], 'invoices': []}, f)
            with open(JSON_FILE, 'r') as f:
                return json.load(f)

    @classmethod
    def get_cursor(cls):
        if USE_DATABASE:
            return cls.get_conn().cursor()
        else:
            return None  # Not needed for JSON storage

    @classmethod
    def create_tables(cls):
        if USE_DATABASE:
            cursor = cls.get_cursor()
            cursor.execute('''
                CREATE TABLE IF NOT EXISTS companies (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    company_name TEXT NOT NULL,
                    email TEXT NOT NULL,
                    address TEXT NOT NULL,
                    GSTIN TEXT NOT NULL,
                    PAN TEXT NOT NULL
                )
            ''')
            cursor.execute('''
                CREATE TABLE IF NOT EXISTS users (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    username TEXT NOT NULL UNIQUE,
                    password TEXT NOT NULL,
                    company_id INTEGER NOT NULL,
                    FOREIGN KEY (company_id) REFERENCES companies (id)
                )
            ''')
            cursor.execute('''
                CREATE TABLE IF NOT EXISTS invoices (
                    company_id INTEGER NOT NULL,
                    user_id INTEGER NOT NULL,
                    invoice_details TEXT NOT NULL,
                    FOREIGN KEY (company_id) REFERENCES companies (id),
                    FOREIGN KEY (user_id) REFERENCES users (id)
                )
            ''')
            cls.get_conn().commit()
        else:
            # Ensure JSON file exists with initial structure
            if not os.path.exists(JSON_FILE):
                with open(JSON_FILE, 'w') as f:
                    json.dump({'companies': [], 'users': [], 'invoices': []}, f)

    @classmethod
    def execute_query(cls, query, params=()):
        if USE_DATABASE:
            cursor = cls.get_cursor()
            cursor.execute(query, params)
            cls.get_conn().commit()
        else:
            data = cls.get_conn()
            if query.startswith("INSERT INTO companies"):
                company = dict(zip(['company_name', 'email', 'address', 'GSTIN', 'PAN'], params))
                company['id'] = len(data['companies']) + 1
                data['companies'].append(company)
            elif query.startswith("INSERT INTO users"):
                user = dict(zip(['username', 'password', 'company_id'], params))
                user['id'] = len(data['users']) + 1
                data['users'].append(user)
            elif query.startswith("INSERT INTO invoices"):
                invoice = dict(zip(['company_id', 'user_id', 'invoice_details'], params))
                data['invoices'].append(invoice)
            with open(JSON_FILE, 'w') as f:
                json.dump(data, f, indent=2)

    @classmethod
    def fetch_one(cls, query, params=()):
        if USE_DATABASE:
            cursor = cls.get_cursor()
            cursor.execute(query, params)
            return cursor.fetchone()
        else:
            data = cls.get_conn()
            if "FROM users WHERE username=?" in query:
                for user in data['users']:
                    if user['username'] == params[0]:
                        return (user['id'], user['username'], user['password'], user['company_id'])
            elif "SELECT last_insert_rowid()" in query:
                if "INTO companies" in query:
                    return (len(data['companies']),)
                elif "INTO users" in query:
                    return (len(data['users']),)
            return None

    @classmethod
    def fetch_all(cls, query, params=()):
        if USE_DATABASE:
            cursor = cls.get_cursor()
            cursor.execute(query, params)
            return cursor.fetchall()
        else:
            data = cls.get_conn()
            if "FROM companies" in query:
                return [(c['id'], c['company_name'], c['email'], c['address'], c['GSTIN'], c['PAN']) for c in data['companies']]
            elif "FROM users" in query:
                return [(u['id'], u['username'], u['password'], u['company_id']) for u in data['users']]
            elif "FROM invoices" in query:
                return [(i['company_id'], i['user_id'], i['invoice_details']) for i in data['invoices']]
            return []

    @classmethod
    def close(cls):
        if USE_DATABASE:
            if hasattr(cls._local, 'conn'):
                cls._local.conn.close()
                del cls._local.conn

# Initialize the database or JSON file
if __name__ == "__main__":
    DatabaseManager.create_tables()
    if USE_DATABASE:
        DatabaseManager.close()
    print("Schema created successfully.")