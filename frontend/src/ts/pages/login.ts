import '../../css/style.css';
import { login } from '../auth';

const app = document.querySelector('#app');
if (app) {
    app.innerHTML = `
    <div class="container" style="display: flex; justify-content: center; align-items: center; height: 100vh;">
        <div class="card" style="width: 100%; max-width: 400px;">
            <h2 style="margin-bottom: 1.5rem; text-align: center;">Smart Attendance</h2>
            <form id="loginForm">
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="email" required placeholder="admin@school.com" value="admin@school.com">
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <input type="password" id="password" required placeholder="Password" value="admin123">
                </div>
                <button type="submit" class="btn" style="width: 100%;">Sign In</button>
                <div id="error" style="color: var(--danger); margin-top: 1rem; text-align: center; display: none;"></div>
            </form>
        </div>
    </div>
    `;

    const form = document.getElementById('loginForm') as HTMLFormElement;
    const errorDiv = document.getElementById('error') as HTMLDivElement;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = (document.getElementById('email') as HTMLInputElement).value;
        const password = (document.getElementById('password') as HTMLInputElement).value;

        try {
            await login(email, password);
            window.location.href = '/dashboard.html';
        } catch (err: any) {
            errorDiv.textContent = err.message || 'Login failed';
            errorDiv.style.display = 'block';
        }
    });
}
