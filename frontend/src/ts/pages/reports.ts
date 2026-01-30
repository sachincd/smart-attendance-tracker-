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
                <h1>Attendance Reports</h1>
                <a href="/dashboard.html" class="btn" style="background: var(--secondary);">Back to Dashboard</a>
            </div>

            <div class="card">
                <h3 style="margin-bottom: 1rem;">Today's Overview (${new Date().toLocaleDateString()})</h3>
                <div style="margin-bottom: 2rem; padding: 1rem; background: var(--background); border-radius: var(--radius);">
                     <p>Attendance Percentage: <strong id="percentage" style="font-size: 1.5rem; color: var(--primary);">Loading...</strong></p>
                </div>
                
                <h4 style="margin-bottom: 1rem;">Detailed Report</h4>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Roll No</th>
                                <th>Name</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody id="reportList">
                            <tr><td colspan="3">Loading...</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;

    document.getElementById('logoutBtn')?.addEventListener('click', logout);

    async function loadReport() {
        try {
            const data = await apiFetch('/reports/today');

            const p = document.getElementById('percentage');
            if (p) p.textContent = Math.round(data.attendance_percentage) + '%';

            const tbody = document.getElementById('reportList')!;
            if (data.records.length === 0) {
                tbody.innerHTML = '<tr><td colspan="3">No records found.</td></tr>';
                return;
            }

            tbody.innerHTML = data.records.map((r: any) => `
                <tr>
                    <td>${r.roll_number}</td>
                    <td>${r.name}</td>
                    <td style="color: ${r.status === 'Present' ? 'var(--success)' : (r.status === 'Absent' ? 'var(--danger)' : 'var(--text-light)')}; font-weight: 500;">
                        ${r.status}
                    </td>
                </tr>
            `).join('');

        } catch (e) {
            console.error(e);
        }
    }

    loadReport();
}
