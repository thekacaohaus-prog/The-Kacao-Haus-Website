# 🍫 The Kacao Haus — Setup Guide

Welcome! This guide will walk you through setting up the website step by step.
**You do not need to be a developer to follow these steps.**

---

## 📁 Project Structure

```
The Kacao Haus Website/
├── index.html              ← Home Page (open this in browser first)
├── css/
│   └── style.css           ← All the visual styling
├── js/
│   ├── supabase-config.js  ← ⚠ Add your Supabase keys here
│   ├── main.js             ← Home page logic
│   ├── login.js            ← Login / Signup logic
│   ├── order.js            ← Order form logic
│   ├── dashboard.js        ← My Orders logic
│   └── success.js          ← Order confirmation logic
├── auth/
│   └── auth.js             ← Login / session management
└── pages/
    ├── login.html          ← Login & Sign Up page
    ├── order.html          ← Place an Order (must be logged in)
    ├── success.html        ← Order confirmation page
    └── dashboard.html      ← View your past orders
```

---

## 🚀 Step 1 — Create a Supabase Account

1. Go to **[https://supabase.com](https://supabase.com)** and click **Start your project**
2. Sign up with GitHub or email
3. Click **New Project** → Give it a name like `kacao-haus`
4. Choose a region and set a database password (save this somewhere safe)
5. Wait ~1 minute for the project to be ready

---

## 🔑 Step 2 — Get Your Supabase Keys

1. In your Supabase project, go to **Settings → API** (from the left sidebar)
2. Copy:
   - **Project URL** (looks like: `https://abcxyz.supabase.co`)
   - **anon / public key** (a long string starting with `eyJ...`)

---

## ⚙️ Step 3 — Add Keys to the Website

1. Open the file: `js/supabase-config.js`
2. Replace the placeholder values:

```js
// BEFORE (placeholder):
const SUPABASE_URL      = 'https://YOUR-PROJECT-ID.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR-ANON-PUBLIC-KEY';

// AFTER (your real values):
const SUPABASE_URL      = 'https://abcxyz.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJS...your-full-key...';
```

3. **Save the file**

---

## 🗄️ Step 4 — Create the Orders Table in Supabase

1. In your Supabase project, go to **SQL Editor** (left sidebar)
2. Click **New Query**
3. Paste the following SQL and click **Run**:

```sql
create table orders (
  id           uuid  default gen_random_uuid() primary key,
  user_id      uuid  references auth.users(id),
  order_id     text,
  full_name    text,
  phone        text,
  email        text,
  address      text,
  product      text,
  quantity     int,
  delivery_date date,
  instructions text,
  created_at   timestamp default now()
);

-- Allow logged-in users to insert and view their own orders only:
alter table orders enable row level security;

create policy "Users can insert own orders"
  on orders for insert
  with check (auth.uid() = user_id);

create policy "Users can view own orders"
  on orders for select
  using (auth.uid() = user_id);
```

4. You should see "Success. No rows returned."

---

## 📧 Step 5 — Enable Email Authentication in Supabase

1. Go to **Authentication → Providers** in your Supabase project
2. Make sure **Email** provider is **Enabled** ✅
3. Optional: Under **Authentication → Settings**, you can turn off "Confirm email" while testing

---

## 🌐 Step 6 — Open the Website

> ⚠ **Important:** Because this website uses JavaScript modules (`import/export`),
> you **cannot** just double-click `index.html`. You need a local server.

### Option A — VS Code (Recommended for beginners)
1. Install **[VS Code](https://code.visualstudio.com/)**
2. Install the extension **"Live Server"** (by Ritwick Dey)
3. Right-click `index.html` → **"Open with Live Server"**
4. Your browser will open at `http://127.0.0.1:5500`

### Option B — Python (if installed)
Open a terminal in the project folder and run:
```bash
python -m http.server 5500
```
Then open `http://localhost:5500` in your browser.

---

## ✅ Step 7 — Test Everything

| Step | What to do | Expected result |
|------|-----------|----------------|
| 1 | Open `index.html` | Home page loads with navbar and product cards |
| 2 | Click "Order Now" without logging in | Redirects to Login page |
| 3 | Sign up with your email | Account created message appears |
| 4 | Confirm email (check inbox) then log in | Redirects to Dashboard |
| 5 | Go to Order page and fill the form | Submit shows loading spinner |
| 6 | Submit the order | Redirects to Success page with your Order ID |
| 7 | Click "View My Orders" | Dashboard shows the order in a table |
| 8 | Click Logout | Navbar switches back to Login button |

---

## 📬 Step 8 — Connect Make.com (Email Notifications)

Once orders are appearing in your Supabase database, you can connect Make.com:

1. Go to **[https://make.com](https://make.com)** and create a free account
2. Create a **New Scenario**
3. Add a **Supabase** module as trigger → **Watch Rows** → select `orders` table
4. Add an **Email (Gmail / SMTP)** module → compose email with order details
5. Turn the scenario **ON**

From now on, every time a new order arrives, Make.com will email you automatically.

---

## 📤 GitHub Upload

To push this to GitHub:

```bash
git init
git add .
git commit -m "Initial commit - The Kacao Haus website"
git remote add origin https://github.com/YOUR-USERNAME/kacao-haus.git
git push -u origin main
```

---

## ❓ Common Issues

| Issue | Fix |
|-------|-----|
| Page is blank / JS not loading | Use Live Server (see Step 6), not file:// |
| "Invalid login credentials" | Double-check email & password. Confirm email if required. |
| Orders not saving | Check Supabase URL & key in `supabase-config.js` |
| Order page redirects to login | You need to be logged in to access that page |

---

*Built for The Kacao Haus — Crafted to Indulge. 🍫*
