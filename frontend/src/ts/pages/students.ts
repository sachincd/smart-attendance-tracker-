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
                <h1>Students</h1>
                <a href="/dashboard.html" class="btn" style="background: var(--secondary);">Back to Dashboard</a>
            </div>

            <div class="card" style="margin-bottom: 2rem;">
                <h3 style="margin-bottom: 1rem;">Add New Student</h3>
                <form id="addStudentForm" style="display: flex; gap: 1rem; flex-wrap: wrap; align-items: flex-end;">
                    <div class="form-group" style="flex: 1; margin-bottom: 0;">
                        <label>Name</label>
                        <input type="text" id="name" required placeholder="John Doe">
                    </div>
                    <div class="form-group" style="flex: 1; margin-bottom: 0;">
                        <label>Roll Number</label>
                        <input type="text" id="roll" required placeholder="101">
                    </div>
                    <div class="form-group" style="flex: 1; margin-bottom: 0;">
                        <label>Class/Dept</label>
                        <input type="text" id="class" required placeholder="CS-A">
                    </div>
                    <button type="submit" class="btn">Add Student</button>
                </form>
            </div>

            <div class="card">
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Roll No</th>
                                <th>Name</th>
                                <th>Class</th>
                                <th>Actions</th>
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
                tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;">No students found.</td></tr>';
                return;
            }

            tbody.innerHTML = students.map((s: any) => `
                <tr>
                    <td>${s.roll_number}</td>
                    <td>${s.name}</td>
                    <td>${s.class_dept}</td>
                    <td>
                        <button class="delete-btn btn btn-danger" data-id="${s.id}" style="padding: 0.25rem 0.5rem; font-size: 0.8rem;">Delete</button>
                    </td>
                </tr>
            `).join('');

            document.querySelectorAll('.delete-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = (e.target as HTMLElement).dataset.id;
                    if (id) handleDelete(parseInt(id));
                });
            });

        } catch (e) {
            console.error(e);
        }
    }

    async function handleDelete(id: number) {
        if (confirm('Are you sure you want to delete this student?')) {
            await apiFetch(`/students/${id}`, 'DELETE');
            loadStudents();
        }
    }

    document.getElementById('addStudentForm')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const nameNode = document.getElementById('name') as HTMLInputElement;
        const rollNode = document.getElementById('roll') as HTMLInputElement;
        const clsNode = document.getElementById('class') as HTMLInputElement;

        try {
            await apiFetch('/students', 'POST', {
                name: nameNode.value,
                roll_number: rollNode.value,
                class_dept: clsNode.value
            });
            (e.target as HTMLFormElement).reset();
            loadStudents();
        } catch (err: any) {
            alert(err.message || 'Error adding student');
        }
    });

    loadStudents();
}
