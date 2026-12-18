# Healton-Orthopedics-Center

Official web application for **Healton Orthopedics Center & Super Speciality Polyclinic** (Mithila Chowk, Opp. Saraswati Vidya Mandir, Manigachhi, Darbhanga, Bihar 847422).

## Features
- **Strict Light Medical Theme** (`color-scheme: light`)
- **Bilingual SEO Routes**: English (`/`) and Hindi (`/hi`) with build-time static HTML pre-rendering, `hreflang` tags, `sitemap.xml`, and `MedicalClinic` JSON-LD schema
- **9 Departments**: Orthopedics & Spine, Trauma & Digital Plaster / Minor OT, Obs & Gynae, Pediatrics, General Medicine, Urology, Physiotherapy, Digital X-Ray/ECG/USG, and Authorised Dr. Lal PathLabs Collection Centre
- **WhatsApp Appointment Booking**: Saves booking tokens locally and opens WhatsApp directly (`9325801907` / `9661772013`) with printable token slips
- **Local File Data Store**: Vite local disk JSON sync (`./data/*.json`), Browser File System Access API (`.json` direct disk sync on desktop Chrome/Edge), `localStorage` fallback, and JSON/CSV export & import
- **Admin Dashboard (`/admin`)**: PIN-protected clinic & appointment manager with Walk-In registration and 1-click WhatsApp booking importer
- **Firebase Hosting & Analytics**: Configured for `nirviai-projects` (`https://healton-orthopedics-center.web.app/`)

## Commands
```bash
npm install
npm run dev      # Local development with ./data/*.json disk sync
npm run build    # TypeScript check + Vite build + bilingual SEO prerender
firebase deploy --only hosting
```
