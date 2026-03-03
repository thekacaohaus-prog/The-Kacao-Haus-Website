/**
 * ============================================================
 *  THE KACAO HAUS — Order Page Script (Firebase)
 *  js/order.js
 * ============================================================
 *  Guest policy:
 *    • First order → allowed without login (saved with user_id = null)
 *    • Second+ order as guest → blocked; user must sign in
 *    • Logged-in users → always unrestricted
 * ============================================================
 */

import { db } from '../js/firebase-config.js';
import { getSession, updateNavbar } from '../auth/auth.js';
import {
    collection,
    addDoc,
} from 'https://www.gstatic.com/firebasejs/10.11.0/firebase-firestore.js';

// ▼ Make.com Webhook URL — sends you an email on every new order ▼
const MAKE_WEBHOOK_URL = 'https://hook.us2.make.com/c96rw48zc92leihmbrwh34u4e89ngm5j';
// ▲ Make.com Webhook URL ▲

const GUEST_KEY = 'kh_guest_ordered';

document.addEventListener('DOMContentLoaded', async () => {

    /* --- Update navbar (shows Login/Logout based on state) --- */
    await updateNavbar();

    /* --- Check session ---------------------------------------- */
    const session = await getSession();
    const emailField = document.getElementById('order-email');
    const guestBanner = document.getElementById('guest-banner');

    if (session) {
        /* Logged-in: pre-fill email and user id */
        const user = session.user;
        if (emailField) {
            emailField.value = user.email;
            emailField.setAttribute('readonly', true);
            emailField.classList.add('readonly-field');
        }
        document.getElementById('order-user-id').value = user.id;

    } else {
        /* Guest: make email editable so they can provide contact */
        if (emailField) {
            emailField.removeAttribute('readonly');
            emailField.removeAttribute('tabindex');
            emailField.classList.remove('readonly-field');
            emailField.placeholder = 'your@email.com';
        }

        /* If guest has already placed one order, show the banner */
        if (localStorage.getItem(GUEST_KEY)) {
            if (guestBanner) guestBanner.style.display = 'block';
        }
    }

    /* --- Always generate an order ID and timestamp ----------- */
    document.getElementById('order-id-field').value = generateOrderId();
    document.getElementById('order-created').value = new Date().toISOString();

    /* --- Set today as min date for delivery date ------------- */
    const dateField = document.getElementById('delivery-date');
    if (dateField) {
        dateField.setAttribute('min', new Date().toISOString().split('T')[0]);
    }

    /* --- Handle form submission ------------------------------ */
    const form = document.getElementById('order-form');
    const btn = document.getElementById('btn-place-order');
    const errMsg = document.getElementById('order-error');
    const loader = document.getElementById('order-loader');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        clearMsg(errMsg);

        /* Re-check session at submit time (may have changed) */
        const currentSession = await getSession();

        if (!currentSession) {
            /* ── Guest path ── */
            if (localStorage.getItem(GUEST_KEY)) {
                /* Already used their free guest order → redirect to login */
                showMsg(
                    errMsg,
                    '🔒 You\'ve already placed a guest order. Please sign in to order again.',
                    'error'
                );
                setTimeout(() => {
                    window.location.href =
                        `./login.html?redirect=${encodeURIComponent(window.location.href)}`;
                }, 1800);
                return;
            }

            /* First guest order — allow it */
            setLoading(true);

            const orderData = buildOrderData(null, emailField ? emailField.value.trim() : '');

            try {
                await addDoc(collection(db, 'orders'), orderData);
                localStorage.setItem(GUEST_KEY, '1');
                await notifyOwner(orderData);
                window.location.href = `./success.html?order_id=${orderData.order_id}`;
            } catch (err) {
                showMsg(errMsg, '⚠ ' + (err.message || 'Something went wrong. Please try again.'), 'error');
                setLoading(false);
            }

        } else {
            /* ── Logged-in path ── */
            setLoading(true);

            const user = currentSession.user;
            document.getElementById('order-user-id').value = user.id;
            if (emailField) emailField.value = user.email;

            const orderData = buildOrderData(user.id, user.email);

            try {
                await addDoc(collection(db, 'orders'), orderData);
                await notifyOwner(orderData);
                window.location.href = `./success.html?order_id=${orderData.order_id}`;
            } catch (err) {
                showMsg(errMsg, '⚠ ' + (err.message || 'Something went wrong. Please try again.'), 'error');
                setLoading(false);
            }
        }
    });

    /* --- Helpers --------------------------------------------- */
    function buildOrderData(userId, email) {
        return {
            user_id: userId,
            order_id: document.getElementById('order-id-field').value,
            email: email,
            full_name: document.getElementById('full-name').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            address: document.getElementById('address').value.trim(),
            product: document.getElementById('product').value,
            quantity: parseInt(document.getElementById('quantity').value),
            delivery_date: document.getElementById('delivery-date').value,
            instructions: document.getElementById('instructions').value.trim(),
            created_at: document.getElementById('order-created').value,
        };
    }

    function generateOrderId() {
        return String(Math.floor(10000 + Math.random() * 90000));
    }

    async function notifyOwner(orderData) {
        try {
            await fetch(MAKE_WEBHOOK_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData),
            });
        } catch (err) {
            // Webhook failure should not block the order — silently ignore
            console.warn('Webhook notification failed:', err);
        }
    }

    function setLoading(loading) {
        btn.disabled = loading;
        btn.innerHTML = loading
            ? `<span class="spinner-wrap"><span class="spinner"></span>Placing Order…</span>`
            : 'Place Order';
        if (loader) loader.style.display = loading ? 'flex' : 'none';
    }

    function showMsg(el, msg, type) {
        el.textContent = msg;
        el.className = `alert alert-${type} show`;
    }

    function clearMsg(el) {
        el.textContent = '';
        el.className = 'alert';
    }
});
