# Aadithya Premium MERN Portfolio

A production-ready full-stack MERN portfolio for Aadithya with a cinematic React/Vite frontend, JWT-protected admin dashboard, MongoDB Atlas persistence, and GridFS image storage.

## Stack

- Frontend: React, Vite, Tailwind CSS, Framer Motion, GSAP, React Router, React Icons, Axios
- Backend: Node.js, Express, MongoDB/Mongoose, JWT, Multer, GridFS via `multer-gridfs-storage`
- Deployment targets: Vercel (client), Render (server), MongoDB Atlas (database and images)

## Quick start

```bash
npm install
cp server/.env.example server/.env
cp client/.env.example client/.env
npm run dev
```

## Admin access

Visitor pages intentionally have no login links. The only login route is `/admin`; dashboard routes are protected with JWT.

Seed an admin by calling `POST /api/auth/bootstrap` once with `ADMIN_BOOTSTRAP_KEY`, or create an admin directly in MongoDB.

## Deployment guide

### MongoDB Atlas
1. Create a cluster and database.
2. Add your Render IP allowlist or `0.0.0.0/0` with strong credentials.
3. Set `MONGO_URI` to your Atlas connection string.

### Backend on Render
1. Create a Web Service using the repo.
2. Root directory: `server`.
3. Build command: `npm install`.
4. Start command: `npm start`.
5. Add environment variables from `server/.env.example`.

### Frontend on Vercel
1. Import the repo.
2. Root directory: `client`.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Set `VITE_API_URL` to the Render API URL.

## Production best practices included

- Helmet, CORS allowlist, compression, rate limiting, and centralized errors.
- JWT auth middleware and role checks for admin-only mutations.
- GridFS file upload/retrieval APIs; no Cloudinary usage.
- Pagination, search, filtering, and CRUD endpoints.
- Lazy-loaded React routes, Suspense, SEO metadata, structured data, robots.txt, sitemap.xml.
- Tailwind design tokens for Dusty Sky, Warm Skin Tone, Wood, and Dark Wood.
