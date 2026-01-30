from .database import get_db
import sqlite3

# User Operations
def create_user(email, password, name, role):
    db = get_db()
    try:
        db.execute('INSERT INTO users (email, password, name, role) VALUES (?, ?, ?, ?)',
                   (email, password, name, role))
        db.commit()
        return True
    except sqlite3.IntegrityError:
        return False

def get_user_by_email(email):
    db = get_db()
    cursor = db.execute('SELECT * FROM users WHERE email = ?', (email,))
    return cursor.fetchone()

# Student Operations
def get_all_students():
    db = get_db()
    cursor = db.execute('SELECT * FROM students')
    return cursor.fetchall()

def add_student(name, roll_number, class_dept):
    db = get_db()
    try:
        db.execute('INSERT INTO students (name, roll_number, class_dept) VALUES (?, ?, ?)',
                   (name, roll_number, class_dept))
        db.commit()
        return True
    except sqlite3.IntegrityError:
        return False

def delete_student(student_id):
    db = get_db()
    db.execute('DELETE FROM students WHERE id = ?', (student_id,))
    db.execute('DELETE FROM attendance WHERE student_id = ?', (student_id,))
    db.commit()

# Attendance Operations
def mark_attendance(student_id, date, status):
    db = get_db()
    try:
        db.execute('INSERT INTO attendance (student_id, date, status) VALUES (?, ?, ?)',
                   (student_id, date, status))
        db.commit()
        return True
    except sqlite3.IntegrityError:
        return False # Already marked for this date

def get_attendance_reports(date):
    db = get_db()
    query = '''
        SELECT s.name, s.roll_number, a.status, a.date
        FROM students s
        LEFT JOIN attendance a ON s.id = a.student_id AND a.date = ?
    '''
    cursor = db.execute(query, (date,))
    return cursor.fetchall()

def get_total_students():
    db = get_db()
    return db.execute('SELECT COUNT(*) FROM students').fetchone()[0]

def get_today_attendance_percentage(date):
    db = get_db()
    total = get_total_students()
    if total == 0:
        return 0
    present = db.execute("SELECT COUNT(*) FROM attendance WHERE date = ? AND status = 'Present'", (date,)).fetchone()[0]
    return (present / total) * 100
