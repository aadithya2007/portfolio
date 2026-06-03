# Aadithya A — Premium Serverless Portfolio

A production-ready MERN portfolio with a luxury black/navy/gold UI, Vite React frontend, Express serverless API, MongoDB Atlas persistence, JWT admin authentication, CRUD dashboard, blog editor, SEO metadata, robots/sitemap, rate limiting, Helmet, CORS, lazy-loaded routes, animations, skeleton states, toasts, protected routes, and Vercel deployment config.

## Stack

- Frontend: React, Vite, React Router, Framer Motion, Tailwind CSS, React Icons, Axios, React Quill, React Helmet Async
- Backend: Node.js, Express, MongoDB Atlas, Mongoose, JWT, Helmet, rate limiting, CORS
- Deployment: Vercel frontend and serverless backend, MongoDB Atlas database

## Setup

```bash
npm run install:all
cp client/.env.example client/.env
cp server/.env.example server/.env
npm run seed --prefix server
npm run dev:server
npm run dev:client
```

## Environment variables

Frontend `client/.env`:

```env
VITE_API_URL=/api
VITE_SITE_URL=https://your-portfolio.vercel.app
```

Backend `server/.env`:

```env
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/portfolio
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
ADMIN_NAME=Aadithya A
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=change-me
PORT=5000
```

## API endpoints

- `POST /api/auth/login`, `POST /api/auth/register`
- `GET|POST|PUT|DELETE /api/skills`
- `GET|POST|PUT|DELETE /api/projects`
- `GET /api/blogs`, `GET /api/blogs/:slug`, `POST|PUT|DELETE /api/blogs`
- `GET|POST|PUT|DELETE /api/experience`
- `GET|POST|PUT|DELETE /api/certifications`
- `GET|POST|PUT|DELETE /api/achievements`
- `POST /api/contact`, `GET /api/contact`, `DELETE /api/contact/:id`

Admin writes require a Bearer JWT. Contact creation is public; message listing/deletion is for admins.
