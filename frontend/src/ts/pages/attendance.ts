import '../../css/style.css';
import { requireAuth, logout } from '../auth';
import { apiFetch } from '../api';

requireAuth();

const app = document.querySelector('#app');
if (app) {
    app.innerHTML = `
        <nav style="background: var(--surface); padding: 1rem; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center;">
             <a href="/dashboard.html" style="font-weight: bold; font-size: 1.2rem;">Smart Attendance</a>
             <button id="logoutBtn" class="btn btn-danger" style="font-size: 0.9rem;">Logout</button>
        </nav>
        
        <div class="container" style="padding-top: 2rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h1>Mark Attendance</h1>
                <a href="/dashboard.html" class="btn" style="background: var(--secondary);">Back to Dashboard</a>
            </div>

            <div class="card">
                <p style="margin-bottom: 1rem; color: var(--text-light);">Date: ${new Date().toLocaleDateString()}</p>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Roll No</th>
                                <th>Name</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody id="studentList">
                            <tr><td colspan="4">Loading...</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;

    document.getElementById('logoutBtn')?.addEventListener('click', logout);

    async function loadStudents() {
        try {
            const students = await apiFetch('/students');
            const tbody = document.getElementById('studentList')!;

            if (students.length === 0) {
                tbody.innerHTML = '<tr><td colspan="4">No students to mark.</td></tr>';
                return;
            }

            tbody.innerHTML = students.map((s: any) => `
                <tr id="row-${s.id}">
                    <td>${s.roll_number}</td>
                    <td>${s.name}</td>
                    <td class="status-cell" style="font-weight: bold;">-</td>
                    <td>
                        <button class="btn mark-btn" data-id="${s.id}" data-status="Present" style="padding: 0.25rem 0.5rem; margin-right: 0.5rem;">Present</button>
                        <button class="btn btn-danger mark-btn" data-id="${s.id}" data-status="Absent" style="padding: 0.25rem 0.5rem;">Absent</button>
                    </td>
                </tr>
            `).join('');

            document.querySelectorAll('.mark-btn').forEach(btn => {
                btn.addEventListener('click', async (e) => {
                    const target = e.target as HTMLElement;
                    const id = target.dataset.id;
                    const status = target.dataset.status;
                    if (id && status) await markAttendance(parseInt(id), status);
                });
            });

        } catch (e) {
            console.error(e);
        }
    }

    async function markAttendance(id: number, status: string) {
        try {
            await apiFetch('/attendance', 'POST', { student_id: id, status });
            // Update UI
            const row = document.getElementById(`row-${id}`);
            if (row) {
                const statusCell = row.querySelector('.status-cell');
                if (statusCell) {
                    statusCell.textContent = status;
                    statusCell.style.color = status === 'Present' ? 'var(--success)' : 'var(--danger)';
                }
            }
        } catch (e: any) {
            alert(e.message || 'Error marking attendance (Already marked?)');
        }
    }

    loadStudents();
}
