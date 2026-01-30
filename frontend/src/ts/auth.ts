import { apiFetch } from './api';

export interface User {
    id: number;
    name: string;
    role: 'admin' | 'teacher';
}

export async function login(email: string, pass: string) {
    const data = await apiFetch('/login', 'POST', { email, password: pass });
    if (data.user) {
        localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
}

export function logout() {
    localStorage.removeItem('user');
    window.location.href = '/login.html';
}

export function getUser(): User | null {
    const u = localStorage.getItem('user');
    return u ? JSON.parse(u) : null;
}

export function requireAuth() {
    if (!getUser()) {
        window.location.href = '/login.html';
    }
}
