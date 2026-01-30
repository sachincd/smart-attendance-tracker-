# Smart Attendance & Activity Tracker

A full-stack web application for managing student attendance in schools and institutions.

## Features
- **Admin/Teacher Login**: Secure access to the system.
- **Student Management**: Add, view, and delete students.
- **Attendance System**: Mark daily attendance (Present/Absent).
- **Reports & Dashboard**: View daily statistics and attendance percentages.
- **Modern UI**: Clean, responsive interface built with TypeScript and Vite.

## Tech Stack
- **Frontend**: HTML5, CSS3, TypeScript, Vite
- **Backend**: Python Flask, SQLite
- **Database**: SQLite3

## Prerequsites
- Node.js & npm
- Python 3.8+

## Setup Instructions

### 1. Backend Setup
Navigate to the `backend` folder and set up the virtual environment:

```bash
cd backend
python -m venv venv
```

Activate the virtual environment:
- **Windows**: `.\venv\Scripts\activate` (or `.\venv\bin\activate` if using Git Bash)
- **Mac/Linux**: `source venv/bin/activate`

Install dependencies:
```bash
pip install -r requirements.txt
```

Initialize the database (run once):
```bash
python -c "from database import init_db; init_db()"
# Or just run the app, it initializes on first run
```

Start the backend server:
```bash
python app.py
```
Server runs at `http://localhost:5000`.

### 2. Frontend Setup
Open a new terminal and navigate to the `frontend` folder:

```bash
cd frontend
npm install
```

Start the development server:
```bash
npm run dev
```
The app will be available at `http://localhost:5173`.

## Usage
1. Open the frontend URL.
2. Login with default Admin credentials:
   - **Email**: `admin@school.com`
   - **Password**: `admin123`
3. Add students via the "Manage Students" page.
4. Mark attendance via the "Mark Attendance" page.
5. View stats on the Dashboard.

## Project Structure
- `backend/`: Flask API and Database logic.
- `frontend/`: Vite + TypeScript frontend source code.
