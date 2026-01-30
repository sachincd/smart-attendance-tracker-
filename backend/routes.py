from flask import Blueprint, request, jsonify
from .models import *
from datetime import date

api = Blueprint('api', __name__)

@api.route('/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email')
    password = data.get('password')
    user = get_user_by_email(email)
    
    # In a real app, use password hashing!
    if user and user['password'] == password:
        return jsonify({
            "message": "Login successful",
            "user": {
                "id": user['id'],
                "name": user['name'],
                "role": user['role']
            }
        }), 200
    return jsonify({"error": "Invalid email or password"}), 401

@api.route('/students', methods=['GET', 'POST'])
def handle_students():
    if request.method == 'GET':
        students = get_all_students()
        return jsonify([dict(s) for s in students])
    
    if request.method == 'POST':
        data = request.json
        if add_student(data['name'], data['roll_number'], data['class_dept']):
            return jsonify({"message": "Student added successfully"}), 201
        return jsonify({"error": "Student with this Roll Number already exists"}), 400

@api.route('/students/<int:id>', methods=['DELETE'])
def remove_student(id):
    delete_student(id)
    return jsonify({"message": "Student deleted"}), 200

@api.route('/attendance', methods=['POST'])
def mark_att():
    data = request.json
    today = date.today().isoformat()
    # Expecting: { "student_id": 1, "status": "Present" }
    
    if mark_attendance(data['student_id'], today, data['status']):
        return jsonify({"message": "Attendance marked"}), 201
    return jsonify({"error": "Attendance already marked for today"}), 400

@api.route('/reports/today', methods=['GET'])
def report_today():
    today = date.today().isoformat()
    records = get_attendance_reports(today)
    data = []
    for r in records:
        data.append({
            "name": r['name'],
            "roll_number": r['roll_number'],
            "status": r['status'] if r['status'] else "Not Marked"
        })
    
    stats = {
        "total_students": get_total_students(),
        "attendance_percentage": get_today_attendance_percentage(today),
        "records": data
    }
    return jsonify(stats)
