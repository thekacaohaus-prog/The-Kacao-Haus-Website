/**
 * ============================================================
 *  THE KACAO HAUS — Home Page Script
 *  js/main.js
 * ============================================================
 */

import { updateNavbar } from '../auth/auth.js';

document.addEventListener('DOMContentLoaded', async () => {
    /* --- Navbar state ---------------------------------------- */
    await updateNavbar();

    /* --- Mobile hamburger toggle ----------------------------- */
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            hamburger.setAttribute('aria-expanded', navLinks.classList.contains('open'));
        });
        /* Close menu when a link is clicked */
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => navLinks.classList.remove('open'));
        });
    }

    /* --- Scroll-reveal animation ----------------------------- */
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    /* --- Page loader fade out -------------------------------- */
    const loader = document.getElementById('page-loader');
    if (loader) {
        setTimeout(() => loader.classList.add('hidden'), 400);
    }
});
