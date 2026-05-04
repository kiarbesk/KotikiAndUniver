const API_BASE = 'http://core:8000/api';

let currentUser = null;

async function apiRequest(path, options = {}) {
    const url = `${API_BASE}${path}`;
    const defaults = {
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': getCookie('csrftoken'),
        },
    };
    const response = await fetch(url, { ...defaults, ...options, headers: { ...defaults.headers, ...(options.headers || {}) } });
    const data = await response.json().catch(() => ({}));
    return { ok: response.ok, status: response.status, data };
}

function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return '';
}

async function checkAuth() {
    const { ok, data } = await apiRequest('/auth/me/');
    if (ok) {
        currentUser = data;
        renderAuthSection();
    }
}

function renderAuthSection() {
    const section = document.getElementById('authSection');
    if (!section) return;

    if (currentUser) {
        section.innerHTML = `
            <div class="user-bar">
                <span class="user-bar__name">${currentUser.username}</span>
                <button onclick="handleLogout()" class="btn btn--outline btn--danger">Выйти</button>
            </div>`;
    } else {
        section.innerHTML = `
            <button onclick="showLogin()" class="btn btn--outline">Войти</button>
            <button onclick="showRegister()" class="btn btn--primary">Регистрация</button>`;
    }
}

function showLogin() {
    document.getElementById('loginModal').classList.remove('hidden');
    document.getElementById('overlay').classList.remove('hidden');
}

function showRegister() {
    document.getElementById('registerModal').classList.remove('hidden');
    document.getElementById('overlay').classList.remove('hidden');
}

function closeModals() {
    document.querySelectorAll('.modal').forEach(m => m.classList.add('hidden'));
    document.getElementById('overlay').classList.add('hidden');
}

async function handleLogout() {
    await apiRequest('/auth/logout/', { method: 'POST' });
    currentUser = null;
    renderAuthSection();
    window.location.reload();
}

document.addEventListener('DOMContentLoaded', () => {
    checkAuth();

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const errorEl = document.getElementById('loginError');
            errorEl.classList.add('hidden');

            const { ok, data } = await apiRequest('/auth/login/', {
                method: 'POST',
                body: JSON.stringify({
                    username: document.getElementById('loginUsername').value,
                    password: document.getElementById('loginPassword').value,
                }),
            });

            if (ok) {
                currentUser = data;
                closeModals();
                renderAuthSection();
            } else {
                errorEl.textContent = data.error || 'Ошибка входа';
                errorEl.classList.remove('hidden');
            }
        });
    }

    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const errorEl = document.getElementById('registerError');
            errorEl.classList.add('hidden');

            const { ok, data } = await apiRequest('/auth/register/', {
                method: 'POST',
                body: JSON.stringify({
                    username: document.getElementById('regUsername').value,
                    email: document.getElementById('regEmail').value,
                    password: document.getElementById('regPassword').value,
                }),
            });

            if (ok) {
                currentUser = data;
                closeModals();
                renderAuthSection();
            } else {
                const messages = Object.values(data).flat().join(' ');
                errorEl.textContent = messages || 'Ошибка регистрации';
                errorEl.classList.remove('hidden');
            }
        });
    }
});
