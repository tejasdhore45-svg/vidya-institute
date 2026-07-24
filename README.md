# Vidya Bharati Institute — School & College Admission Website

Premium demo project built with **React + Vite + Tailwind CSS**.

## Features

### Prompt 1 — UI/UX
- Premium UI with glassmorphism, gradients, animations
- 5 pages, dark mode, mobile-first responsive design
- AI Chatbot, WhatsApp integration, SEO meta tags

### Prompt 2 — Development
- **Complete Admission Form** (4 steps with validation, uploads, application number)
- **Faculty & Campus** with 6 departments + 12 facilities
- SEO structured data, accessibility, production-ready build

### Prompt 3 — AI Chatbot & Admin
- **AI Chatbot** with 20 topics, English + Hindi, context memory, course recommendations, admission guide, form help, escalation to office
- **Admin Dashboard** at `/admin` with 17 management sections
- Student queries auto-logged when chatbot can't answer
- Backup export/import (JSON)

### Prompt 4 — Optimization & Final Polish
- **Performance**: Code splitting (vendor/motion/icons chunks), PWA service worker, lazy route loading, LazyImage component, content-visibility, image caching
- **Accessibility**: WCAG 2.2 (skip link, ARIA, focus-visible, reduced motion, semantic HTML, breadcrumbs, alt text)
- **SEO**: Schema.org JSON-LD, Open Graph, Twitter Cards, canonical URLs, breadcrumbs schema, robots.txt, sitemap.xml, manifest.json
- **Security**: Input sanitization (XSS), rate limiting on forms, file type validation
- **New Demo Content**: Principal message, Awards & Rankings, Admission Timeline, Campus Video, Leadership profiles, Academic Calendar, Prospectus
- **Contact Info** displayed in Footer, Contact page, Admission Office section

## Run Locally

```bash
cd vidya-institute
npm install
npm run dev
```

Open http://localhost:5173

## Build for Production

```bash
npm run build
npm run preview
```

## Deploy on Vercel (Fix 404 Error)

Your React app lives in the `vidya-institute` folder. If Vercel shows **404**, it is usually pointing at the wrong folder.

### Option A — Upload whole `schoolcollege project` folder (recommended)

Push these files to GitHub, then import the repo in Vercel. The root `vercel.json` already tells Vercel where the app is:

| Setting | Value |
|---------|-------|
| Framework Preset | Vite |
| Root Directory | leave blank (repo root) |
| Build Command | `npm run build --prefix vidya-institute` |
| Output Directory | `vidya-institute/dist` |
| Install Command | `npm install --prefix vidya-institute` |

### Option B — Upload only `vidya-institute` folder

If your GitHub repo root already contains `package.json` and `index.html`:

| Setting | Value |
|---------|-------|
| Framework Preset | Vite |
| Root Directory | `.` (default) |
| Build Command | `npm run build` |
| Output Directory | `dist` |

After changing settings, click **Redeploy** in Vercel.

## Test Email Forms

1. **First time only:** FormSubmit will send a confirmation email to `tejasdhore45@gmail.com` — click the activation link.
2. Submit Quick Admission (Homepage), Full Admission (Courses page), or Contact form.
3. Check your Gmail inbox for submissions.

## Test WhatsApp

Click the green WhatsApp button (bottom-right) or Contact page link.

## Test Chatbot

Click the blue robot button. Try:
- English: "How to apply?", "Recommend course for 85%", "Fee structure"
- Hindi: "शुल्क कितना है?", "प्रवेश कैसे करें?", "छात्रावास"
- Type "apply" for step-by-step admission guide

## Admin Panel

URL: **http://localhost:5173/admin**

| Field | Value |
|-------|-------|
| Email | tejasdhore45@gmail.com |
| Password | admin123 |

**Admin sections:** Dashboard, Admissions, Courses, Faculty, Gallery, News, Events, Notices, Student Queries, Chatbot KB, SEO, Settings, Media, Users, Analytics, Reports, Backup

## Customize for Real College

Edit JSON files in `src/data/`:
- `collegeInfo.json` — name, contact, admission dates
- `courses.json` — programs & fees
- `faculty.json`, `faq.json`, `chatbotFAQ.json`, etc.

## Project Owner

**Tejas Shukracharya Dhore**  
Email: tejasdhore45@gmail.com | Phone: +91 9370247537
