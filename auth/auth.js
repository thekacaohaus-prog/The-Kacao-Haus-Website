/**
 * ============================================================
 *  THE KACAO HAUS — Auth Logic (Firebase)
 *  auth/auth.js
 * ============================================================
 *  Handles: sign up, sign in, sign out, session check,
 *           protected routes, and navbar state.
 * ============================================================
 */

import { auth } from '../js/firebase-config.js';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile,
    signOut as firebaseSignOut,
    onAuthStateChanged,
} from 'https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js';

/* ---- Helper: get current user as a Promise -------------- */
/*  Waits for Firebase to restore auth state before resolving */
function getCurrentUser() {
    return new Promise((resolve) => {
        const unsub = onAuthStateChanged(auth, (user) => {
            unsub();
            resolve(user);
        });
    });
}

/* ---- Sign Up -------------------------------------------- */
export async function signUp(email, password, fullName) {
    try {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        // Save the full name as displayName so it shows on the dashboard
        if (fullName) {
            await updateProfile(cred.user, { displayName: fullName.trim() });
        }
        return { data: cred.user, error: null };
    } catch (err) {
        return { data: null, error: err };
    }
}

/* ---- Sign In -------------------------------------------- */
export async function signIn(email, password) {
    try {
        const cred = await signInWithEmailAndPassword(auth, email, password);
        return { data: cred.user, error: null };
    } catch (err) {
        return { data: null, error: err };
    }
}

/* ---- Sign Out ------------------------------------------- */
export async function signOut() {
    await firebaseSignOut(auth);
    window.location.href = getRoot() + 'index.html';
}

/* ---- Get Current Session (returns user or null) --------- */
export async function getSession() {
    const user = await getCurrentUser();
    /* Return a session-like object so existing code keeps working */
    return user ? { user: { id: user.uid, email: user.email, uid: user.uid, displayName: user.displayName } } : null;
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
        window.location.href =
            getRoot() + 'pages/login.html?redirect=' + encodeURIComponent(window.location.href);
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
