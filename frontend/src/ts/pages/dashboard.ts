import '../../css/style.css';
import { requireAuth, logout, getUser } from '../auth';
import { apiFetch } from '../api';

requireAuth();
const user = getUser();

const app = document.querySelector('#app');
if (app) {
    app.innerHTML = `
        <nav style="background: var(--surface); padding: 1rem; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center;">
            <div style="font-weight: bold; font-size: 1.2rem;">Smart Attendance</div>
            <div style="display: flex; align-items: center; gap: 1rem;">
                <span style="color: var(--text-light);">Welcome, ${user?.name}</span>
                <button id="logoutBtn" class="btn btn-danger" style="padding: 0.25rem 0.75rem; font-size: 0.9rem;">Logout</button>
            </div>
        </nav>
        
        <div class="container" style="padding-top: 2rem;">
            <h1 style="margin-bottom: 1.5rem;">Dashboard</h1>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin-bottom: 2rem;">
                <div class="card">
                    <h3 style="color: var(--text-light); font-size: 0.9rem; margin-bottom: 0.5rem;">Total Students</h3>
                    <p id="totalStudents" style="font-size: 2.5rem; font-weight: bold; color: var(--primary);">...</p>
                </div>
                <div class="card">
                    <h3 style="color: var(--text-light); font-size: 0.9rem; margin-bottom: 0.5rem;">Attendance Today</h3>
                    <p id="todayAttendance" style="font-size: 2.5rem; font-weight: bold; color: var(--success);">...</p>
                </div>
            </div>
            
            <div class="card">
                <h3 style="margin-bottom: 1rem;">Quick Actions</h3>
                <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                    <a href="/students.html" class="btn">Manage Students</a>
                    <a href="/attendance.html" class="btn" style="background-color: var(--success);">Mark Attendance</a>
                    <a href="/reports.html" class="btn" style="background-color: var(--secondary);">View Reports</a>
                </div>
            </div>
        </div>
    `;

    document.getElementById('logoutBtn')?.addEventListener('click', logout);

    // Load stats
    try {
        const data = await apiFetch('/reports/today');
        document.getElementById('totalStudents')!.textContent = data.total_students;
        document.getElementById('todayAttendance')!.textContent = Math.round(data.attendance_percentage) + '%';
    } catch (e) {
        console.error("Failed to load dashboard data", e);
    }
}
