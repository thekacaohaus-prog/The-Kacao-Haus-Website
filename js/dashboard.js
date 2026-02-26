/**
 * ============================================================
 *  THE KACAO HAUS — Dashboard Page Script
 *  js/dashboard.js
 * ============================================================
 */

import { supabase } from '../js/supabase-config.js';
import { requireAuth, updateNavbar } from '../auth/auth.js';

document.addEventListener('DOMContentLoaded', async () => {
  /* --- Protect page ---------------------------------------- */
  const session = await requireAuth();
  if (!session) return;

  await updateNavbar();

  const user = session.user;

  /* --- Show user avatar / email ---------------------------- */
  const avatarEl = document.getElementById('user-avatar');
  const userEmail = document.getElementById('user-email');
  const orderCount = document.getElementById('order-count');

  if (avatarEl) avatarEl.textContent = user.email.charAt(0).toUpperCase();
  if (userEmail) userEmail.textContent = user.email;

  /* --- Fetch orders for this user -------------------------- */
  const tableBody = document.getElementById('orders-body');
  const emptyState = document.getElementById('empty-state');
  const skeleton = document.getElementById('skeleton-rows');

  const { data: orders, error } = await supabase
    .from('orders')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  /* Hide skeleton */
  if (skeleton) skeleton.remove();

  if (error) {
    tableBody.innerHTML = `
      <tr><td colspan="6" style="text-align:center;padding:40px;color:#C0392B;">
        ⚠ Could not load orders. Please refresh the page.
      </td></tr>`;
    return;
  }

  if (orderCount) orderCount.textContent = orders.length;

  if (!orders || orders.length === 0) {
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
