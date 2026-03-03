/**
 * ============================================================
 *  THE KACAO HAUS — Firebase Configuration
 * ============================================================
 *  IMPORTANT: Replace the values in firebaseConfig below with
 *  YOUR real Firebase project credentials.
 *  Get them from: console.firebase.google.com
 *    → Your Project → Project Settings → Your apps → Web app
 * ============================================================
 */

import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.11.0/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.11.0/firebase-firestore.js';

// ▼ YOUR FIREBASE CREDENTIALS ▼
const firebaseConfig = {
    apiKey: 'AIzaSyBwpkpqkyBOXOFjFtHGZht8xuy5LEnSspE',
    authDomain: 'the-kacao-haus.firebaseapp.com',
    projectId: 'the-kacao-haus',
    storageBucket: 'the-kacao-haus.firebasestorage.app',
    messagingSenderId: '260984297517',
    appId: '1:260984297517:web:44964b461076b9b87e00a4',
    measurementId: 'G-NPLQ8RVEPC',
};
// ▲ YOUR FIREBASE CREDENTIALS ▲

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
