import sqlite3
import os
from flask import g

# Absolute path to database to avoid CWD issues
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATABASE = os.path.join(BASE_DIR, '..', 'database', 'attendance.db')
SCHEMA = os.path.join(BASE_DIR, '..', 'database', 'schema.sql')

def get_db():
    db = getattr(g, '_database', None)
    if db is None:
        db = g._database = sqlite3.connect(DATABASE)
        db.row_factory = sqlite3.Row  # Access columns by name
    return db

def close_db(exception=None):
    db = getattr(g, '_database', None)
    if db is not None:
        db.close()

def init_db():
    """Initializes the database with the schema."""
    db = get_db()
    with open(SCHEMA, mode='r') as f:
        db.cursor().executescript(f.read())
    db.commit()
    print("Database initialized.")
