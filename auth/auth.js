/**
 * ============================================================
 *  THE KACAO HAUS — Auth Logic
 *  auth/auth.js
 * ============================================================
 *  Handles: sign up, sign in, sign out, session check,
 *           protected routes, and navbar state.
 * ============================================================
 */

import { supabase } from '../js/supabase-config.js';

/* ---- Sign Up -------------------------------------------- */
export async function signUp(email, password) {
    const { data, error } = await supabase.auth.signUp({ email, password });
    return { data, error };
}

/* ---- Sign In -------------------------------------------- */
export async function signIn(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    return { data, error };
}

/* ---- Sign Out ------------------------------------------- */
export async function signOut() {
    await supabase.auth.signOut();
    window.location.href = getRoot() + 'index.html';
}

/* ---- Get Current Session -------------------------------- */
export async function getSession() {
    const { data: { session } } = await supabase.auth.getSession();
    return session;
}

/* ---- Get Current User ----------------------------------- */
export async function getUser() {
    const session = await getSession();
    return session ? session.user : null;
}

/* ---- Protect a Page ------------------------------------- */
/*  Call this at the top of any protected page.
    If the user is NOT logged in, they get redirected to login. */
export async function requireAuth() {
    const session = await getSession();
    if (!session) {
        window.location.href = getRoot() + 'pages/login.html?redirect=' + encodeURIComponent(window.location.href);
        return null;
    }
    return session;
}

/* ---- Update Navbar State -------------------------------- */
/*  Shows Login button when logged out,
    shows Dashboard + Logout when logged in. */
export async function updateNavbar() {
    const session = await getSession();
    const loginLink = document.getElementById('nav-login');
    const dashLink = document.getElementById('nav-dashboard');
    const logoutBtn = document.getElementById('nav-logout');
    const orderLink = document.getElementById('nav-order');

    if (session) {
        if (loginLink) loginLink.style.display = 'none';
        if (dashLink) dashLink.style.display = 'inline-flex';
        if (logoutBtn) logoutBtn.style.display = 'inline-flex';
        if (orderLink) orderLink.style.display = 'inline-flex';
    } else {
        if (loginLink) loginLink.style.display = 'inline-flex';
        if (dashLink) dashLink.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'none';
        if (orderLink) orderLink.style.display = 'inline-flex';
    }

    /* Attach logout click */
    if (logoutBtn) {
        logoutBtn.addEventListener('click', async () => {
            logoutBtn.textContent = 'Signing out…';
            logoutBtn.disabled = true;
            await signOut();
        });
    }
}

/* ---- Helper: find root path ----------------------------- */
function getRoot() {
    /* Works whether the page is at root or inside /pages/ */
    return window.location.pathname.includes('/pages/') ? '../' : './';
}
