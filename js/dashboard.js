/**
 * ============================================================
 *  THE KACAO HAUS — Dashboard Page Script (Firebase)
 *  js/dashboard.js
 * ============================================================
 */

import { db } from '../js/firebase-config.js';
import { requireAuth, updateNavbar } from '../auth/auth.js';
import {
  collection,
  query,
  where,
  getDocs,
} from 'https://www.gstatic.com/firebasejs/10.11.0/firebase-firestore.js';

document.addEventListener('DOMContentLoaded', async () => {
  /* --- Protect page ---------------------------------------- */
  const session = await requireAuth();
  if (!session) return;

  await updateNavbar();

  const user = session.user;

  /* --- Show user avatar / name ---------------------------- */
  const avatarEl = document.getElementById('user-avatar');
  const userEmail = document.getElementById('user-email');
  const orderCount = document.getElementById('order-count');

  // Use displayName if available, otherwise fall back to the part before @ in the email
  const displayName = user.displayName || user.email.split('@')[0];
  const avatarLetter = displayName.charAt(0).toUpperCase();

  if (avatarEl) avatarEl.textContent = avatarLetter;
  if (userEmail) userEmail.textContent = displayName;

  /* --- Fetch orders for this user from Firestore ----------- */
  const tableBody = document.getElementById('orders-body');
  const emptyState = document.getElementById('empty-state');
  const skeleton = document.getElementById('skeleton-rows');

  let orders = [];
  try {
    const q = query(
      collection(db, 'orders'),
      where('user_id', '==', user.uid),
    );
    const snapshot = await getDocs(q);
    orders = snapshot.docs.map(doc => doc.data());
    // Sort by created_at descending (newest first) in JS to avoid composite index
    orders.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  } catch (err) {
    if (skeleton) skeleton.remove();
    tableBody.innerHTML = `
      <tr><td colspan="6" style="text-align:center;padding:40px;color:#C0392B;">
        ⚠ Could not load orders. Please refresh the page.
      </td></tr>`;
    return;
  }

  /* Hide skeleton */
  if (skeleton) skeleton.remove();

  if (orderCount) orderCount.textContent = orders.length;

  if (orders.length === 0) {
    if (emptyState) emptyState.style.display = 'block';
    if (tableBody) tableBody.closest('.orders-table-wrap').style.display = 'none';
    return;
  }

  /* --- Render orders --------------------------------------- */
  tableBody.innerHTML = orders.map(order => `
    <tr>
      <td><strong>#${escHtml(order.order_id)}</strong></td>
      <td>${escHtml(order.product)}</td>
      <td>${escHtml(String(order.quantity))}</td>
      <td>${formatDate(order.delivery_date)}</td>
      <td>${formatDate(order.created_at)}</td>
      <td><span class="badge-pending">Pending</span></td>
    </tr>
  `).join('');
});

/* --- Helpers --------------------------------------------- */
function escHtml(str) {
  return String(str ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric'
  });
}
