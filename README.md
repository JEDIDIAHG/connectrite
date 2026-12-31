# CONNECTRITE

**One campus. Every block. Properly connected.**

CONNECTRITE is a privacy-first campus community directory built for students and staff of **Ritman University**. It bridges the gap between faculties, departments, year levels (100L–500L), staff, and future alumni—so no one spends their university years limited to a single block.

---

## Why CONNECTRITE?

* **vs. Official Campus App:** The Campus App manages individual student administration (Digital IDs, results, course registration, gate passes, movements, incident reports). CONNECTRITE focuses purely on **community and cross-campus connection**.
* **vs. Large WhatsApp Groups:** WhatsApp is great for fast announcements and casual chat, but finding specific peers across 800+ unsaved numbers is noisy and exposes everyone's phone number. CONNECTRITE is a **calm, searchable, email-first directory**.

---

## Core Features (v1)

* **Dual Login & Registration:** Sign in using either your **email** or **matric/reg number** plus a chosen password.
* **Searchable Student Directory:** Browse and filter students by **Name**, **Matric Number**, **Faculty**, **Department**, and **Level**.
* **Staff Directory:** Dedicated section for lecturers and administrative staff, filterable by faculty or unit.
* **Privacy by Default:** Phone numbers are never collected or displayed. Users reach out via a one-click **Send Email** (`mailto:`) button and decide for themselves who gets their direct contact.
* **Profile Management & Photo Upload:** Update your name, level, bio, and profile photo at any time (or delete your profile).
* **Dark & Light Mode:** Automatic device theme detection with a manual toggle saved in `localStorage`.

---

## Tech Stack

* **Frontend:** HTML5, CSS3, Vanilla JavaScript
* **Backend, Auth, Database & Storage:** [Supabase](https://supabase.com) (PostgreSQL, Row-Level Security, Auth, Storage)
* **Hosting:** GitHub Pages

---

## Project Structure

```text
connectrite/
├── index.html           # Landing page
├── auth.html            # Sign In / Create Account (Email or Matric No.)
├── students.html        # Live Student Directory with search & filters
├── staff.html           # Live Staff Directory
├── profile.html         # View profile, Edit profile, & Avatar upload
├── styles.css           # Shared design system + Dark/Light Mode tokens
├── theme.js             # Theme toggle & localStorage persistence 
└── supabase-config.js   # Supabase URL & anon public key configuration
---

## Running Locally

1. Clone or download this repository.
2. Open `supabase-config.js` and add your **Supabase Project URL** and **`anon` / `public` key** (found in *Project Settings → API*).
3. Open `index.html` in any modern web browser.

---

## Security & Privacy Notes

* **Row-Level Security (RLS)** is enabled on all tables (`students` and `staff`) so only authenticated users can browse the directories.
* Users can only insert, update, or delete **their own** profile row.
* Profile photos are stored in a public Supabase Storage bucket (`avatars`) with policies restricting uploads/updates to authenticated users.

---

## Roadmap (Phase 2+)

* Campus Notice / Alert Board for important events and urgent campus updates
* Alumni Mode (graduating sets stay searchable instead of disappearing)
* Optional in-app connect requests and messaging
* Role badges (e.g., Course Rep, SLT, Club Lead)

---

## Author

Built by **Simon Hope Mba (Jedidiah)**  
Software Engineering · Ritman University

