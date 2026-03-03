# 🍫 The Kacao Haus — Setup Guide (Firebase)

Welcome! This guide walks you through setting up the website with **Firebase**.

---

## 📁 Project Structure

```
The Kacao Haus Website/
├── index.html              ← Home Page
├── css/
│   └── style.css
├── js/
│   ├── firebase-config.js  ← ⚠ Add your Firebase keys here
│   ├── main.js
│   ├── login.js
│   ├── order.js
│   ├── dashboard.js
│   └── success.js
├── auth/
│   └── auth.js             ← Login / session management
└── pages/
    ├── login.html
    ├── order.html
    ├── success.html
    ├── menu.html
    └── dashboard.html
```

---

## � Step 1 — Create a Firebase Project

1. Go to **[https://console.firebase.google.com](https://console.firebase.google.com)**
2. Click **Add project** → Name it `kacao-haus` → Continue (disable Google Analytics if you like)
3. Wait for the project to be ready

---

## 🔑 Step 2 — Enable Email/Password Auth

1. In your Firebase project, go to **Build → Authentication → Get started**
2. Click **Email/Password** → Toggle **Enable** → Save

---

## 🗄️ Step 3 — Create Firestore Database

1. Go to **Build → Firestore Database → Create database**
2. Choose **Start in test mode** → Next
3. Pick a region close to you → Done

---

## ⚙️ Step 4 — Add Firebase Keys to the Website

1. Go to ⚙ **Project Settings** (gear icon, top-left) → scroll to **Your apps**
2. Click **Add app** → choose **Web** (`</>`) → Register app
3. Copy the `firebaseConfig` object shown
4. Open `js/firebase-config.js` and replace the placeholder values:

```js
// BEFORE:
const firebaseConfig = {
  apiKey:            'YOUR-API-KEY',
  authDomain:        'YOUR-PROJECT-ID.firebaseapp.com',
  projectId:         'YOUR-PROJECT-ID',
  storageBucket:     'YOUR-PROJECT-ID.appspot.com',
  messagingSenderId: 'YOUR-SENDER-ID',
  appId:             'YOUR-APP-ID',
};

// AFTER (paste your real values):
const firebaseConfig = {
  apiKey:            'AIzaSy...',
  authDomain:        'kacao-haus.firebaseapp.com',
  projectId:         'kacao-haus',
  storageBucket:     'kacao-haus.appspot.com',
  messagingSenderId: '123456789',
  appId:             '1:123456789:web:abc123',
};
```

5. **Save the file**

---

## 🌐 Step 5 — Start the Website

Open a terminal in the project folder and run:

```bash
npm start
```

Then open **`http://localhost:5500`** in your browser.

> ⚠ Do NOT open `index.html` by double-clicking — use `npm start`.

---

## 🔒 Step 6 — Secure Firestore (after testing)

Once everything works, go to **Firestore → Rules** and replace the rules with:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /orders/{orderId} {
      allow create: if true;
      allow read: if request.auth != null && request.auth.uid == resource.data.user_id;
    }
  }
}
```

Click **Publish**.

---

## ✅ Step 7 — Test Everything

| Step | What to do | Expected result |
|------|-----------|----------------|
| 1 | Open `http://localhost:5500` | Home page loads |
| 2 | Sign up with your email | Account created; check Firebase → Authentication → Users |
| 3 | Log in | Redirects to Dashboard |
| 4 | Place an order | Redirects to Success page; check Firebase → Firestore → `orders` |
| 5 | View Dashboard | Your order appears in the table |
| 6 | Click Logout | Navbar switches back to Login button |

---

## 📬 Step 8 — Email Notifications via Make.com

1. Go to **[https://make.com](https://make.com)** → New Scenario
2. Add a **Firebase / Firestore** trigger → Watch Documents → `orders` collection
3. Add an **Email** action → compose with order details
4. Turn the scenario **ON**

---

## ❓ Common Issues

| Issue | Fix |
|-------|-----|
| Page blank / JS not loading | Use `npm start`, not `file://` |
| "auth/invalid-api-key" | Check `firebase-config.js` values |
| Orders not showing in dashboard | Make sure you're logged in; check Firestore rules |

---

*Built for The Kacao Haus — Crafted to Indulge. 🍫*
