/**
 * ============================================================
 *  THE KACAO HAUS — Login / Sign Up Page Script
 *  js/login.js
 * ============================================================
 */

import { signIn, signUp, getSession } from '../auth/auth.js';

document.addEventListener('DOMContentLoaded', async () => {
    /* If already logged in, go straight to dashboard */
    const session = await getSession();
    if (session) {
        window.location.href = '../pages/dashboard.html';
        return;
    }

    /* --- Tab switching --------------------------------------- */
    const tabLogin = document.getElementById('tab-login');
    const tabSignup = document.getElementById('tab-signup');
    const formLogin = document.getElementById('form-login');
    const formSignup = document.getElementById('form-signup');

    tabLogin.addEventListener('click', () => switchTab('login'));
    tabSignup.addEventListener('click', () => switchTab('signup'));

    function switchTab(tab) {
        if (tab === 'login') {
            tabLogin.classList.add('active');
            tabSignup.classList.remove('active');
            formLogin.style.display = 'block';
            formSignup.style.display = 'none';
        } else {
            tabSignup.classList.add('active');
            tabLogin.classList.remove('active');
            formSignup.style.display = 'block';
            formLogin.style.display = 'none';
        }
        clearAlerts();
    }

    /* Pre-select tab if URL has ?mode=signup */
    if (new URLSearchParams(window.location.search).get('mode') === 'signup') {
        switchTab('signup');
    }

    /* --- Login Form ------------------------------------------ */
    document.getElementById('login-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value;
        const btn = document.getElementById('btn-login');

        setLoading(btn, true, 'Signing in…');
        clearAlerts();

        const { error } = await signIn(email, password);

        if (error) {
            showAlert('alert-login-error', friendlyError(error.message));
            setLoading(btn, false, 'Login');
        } else {
            showAlert('alert-login-success', '✓ Welcome back! Redirecting…', 'success');
            setTimeout(() => {
                const redirect = new URLSearchParams(window.location.search).get('redirect');
                window.location.href = redirect || '../pages/dashboard.html';
            }, 800);
        }
    });

    /* --- Sign Up Form ---------------------------------------- */
    document.getElementById('signup-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const fullName = document.getElementById('signup-name').value.trim();
        const email = document.getElementById('signup-email').value.trim();
        const password = document.getElementById('signup-password').value;
        const confirm = document.getElementById('signup-confirm').value;
        const btn = document.getElementById('btn-signup');

        clearAlerts();

        if (!fullName) {
            showAlert('alert-signup-error', 'Please enter your full name.');
            return;
        }
        if (password !== confirm) {
            showAlert('alert-signup-error', 'Passwords do not match. Please try again.');
            return;
        }
        if (password.length < 6) {
            showAlert('alert-signup-error', 'Password must be at least 6 characters.');
            return;
        }

        setLoading(btn, true, 'Creating account…');

        const { error } = await signUp(email, password, fullName);

        if (error) {
            showAlert('alert-signup-error', friendlyError(error.message));
            setLoading(btn, false, 'Create Account');
        } else {
            showAlert('alert-signup-success',
                '✓ Account created! You can now log in.',
                'success');
            setLoading(btn, false, 'Create Account');
        }
    });

    /* --- Helpers --------------------------------------------- */
    function setLoading(btn, loading, text) {
        btn.disabled = loading;
        btn.innerHTML = loading
            ? `<span class="spinner-wrap"><span class="spinner"></span>${text}</span>`
            : text;
    }

    function showAlert(id, msg, type = 'error') {
        const el = document.getElementById(id);
        if (!el) return;
        el.textContent = msg;
        el.className = `alert alert-${type} show`;
    }

    function clearAlerts() {
        document.querySelectorAll('.alert').forEach(el => {
            el.className = 'alert';
            el.textContent = '';
        });
    }

    function friendlyError(msg) {
        if (msg.includes('Invalid login')) return 'Incorrect email or password. Please try again.';
        if (msg.includes('Email not confirmed')) return 'Please confirm your email before logging in.';
        if (msg.includes('already registered')) return 'This email is already registered. Try logging in.';
        if (msg.includes('rate limit')) return 'Too many attempts. Please wait a moment and try again.';
        return msg;
    }
});
