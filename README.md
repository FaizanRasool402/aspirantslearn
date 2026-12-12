# Aspirant Academy Website (MERN)

Academy website + FBISE notes platform.

- **server/** Express + MongoDB (Mongoose) API, PDF upload, admin login, sitemap
- **client/** React (Vite) website + admin panel

## Features
- Home page: academy intro, services (online tuition, home tuition, overseas students, test prep), levels (9th, 10th, 1st Year, 2nd Year, O/A Levels, IGCSE)
- FBISE notes: Class -> Subject -> Notes / MCQs / Test Series / Important Questions / Past Papers
- Every note page: PDF viewer + download, text content (English or Urdu RTL), academy advert with WhatsApp button (top and bottom), related notes, share on WhatsApp
- Site search (works for English and Urdu text)
- Admission form + contact form (saved in database, shown in admin)
- Floating WhatsApp button on every page
- Admin panel (`/admin`): upload PDF, auto extract text from PDF, edit/delete notes, add subjects, manage admissions
- SEO: page titles/descriptions, `sitemap.xml`, `robots.txt`, and in production the server puts the note text inside the HTML so Google can read it

## Run locally
```
cd server
npm install
npm run dev        # API on http://localhost:5000
```
```
cd client
npm install
npm run dev        # website on http://localhost:5173
```
If `MONGO_URI` is empty in `server/.env`, a local MongoDB starts automatically (data saved in `server/.localdb`).

Admin login: `http://localhost:5173/admin/login` (email/password are in `server/.env`).

## Things to change before going live
1. `client/src/config.js` -> real WhatsApp number, email, WhatsApp channel link, address
2. `server/.env` -> `MONGO_URI` (MongoDB Atlas), strong `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `SITE_URL`

## Deploy (one server, best for SEO)
```
cd client && npm run build
cd ../server && npm start
```
The server serves the React build from `client/dist` and adds SEO tags for each note page.
Use a VPS or Render/Railway (uploaded PDFs are saved in `server/uploads`, so the host needs a persistent disk,
or later move PDFs to Cloudinary / S3).

## Deploy on Hostinger (Web Apps, from GitHub)
Root folder `package.json` does everything:
- Install command: `npm install`
- Build command: `npm run build` (installs server + client and builds the React site; skips the 600 MB local MongoDB)
- Start command: `npm start` (runs `server/src/index.js`)
- Node.js 20 or newer

Set these environment variables in Hostinger (never commit `.env`):
`MONGO_URI` (MongoDB Atlas), `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `SITE_URL=https://aspirantlearn.com`, `CLIENT_URL=https://aspirantlearn.com`.
`PORT` is usually given by Hostinger.

Note: uploaded PDFs are saved in `server/uploads`. Check that a redeploy does not wipe this folder.
