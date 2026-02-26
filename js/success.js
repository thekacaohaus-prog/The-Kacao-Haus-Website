/**
 * ============================================================
 *  THE KACAO HAUS — Success Page Script
 *  js/success.js
 * ============================================================
 */

import { updateNavbar } from '../auth/auth.js';

document.addEventListener('DOMContentLoaded', async () => {
    await updateNavbar();

    /* Read order_id from URL: success.html?order_id=12345 */
    const params = new URLSearchParams(window.location.search);
    const orderId = params.get('order_id');

    const badge = document.getElementById('order-id-display');
    if (badge) {
        badge.textContent = orderId ? '#' + orderId : '—';
    }
});
