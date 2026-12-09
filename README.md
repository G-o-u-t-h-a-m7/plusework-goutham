# Student Management System

A MERN application for managing student records, with an Express 5 / Mongoose 9 backend and React 19 / Vite 8 frontend.

## Project Structure

- `backend/` — Express API, MongoDB models, JWT cookie authentication, RBAC, upload handling, Gemini AI endpoint, and Jest/Supertest suite
- `frontend/` — React/Vite user interface

## Prerequisites

- **Node.js `20.19.0` or newer** (required by Mongoose 9)
- A running MongoDB instance (local or Atlas)

## Setup

1. Copy `backend/.env.example` to `backend/.env` and configure `MONGO_URI`, `JWT_SECRET`, `PORT` (defaults to `5000`), and `CLIENT_URL` (defaults to `http://localhost:5173`).
   - `GEMINI_API_KEY` is optional and only required for `/api/students/ai`.
   - `CLOUDINARY_*` variables are optional and only required for image uploads.
2. Optionally copy `frontend/.env.example` to `frontend/.env` to override `VITE_API_URL` / `VITE_SOCKET_URL`.
3. Install dependencies:
   - `cd backend && npm install`
   - `cd frontend && npm install`
4. Start the backend from `backend/` with `npm run dev` (or `npm start`).
5. Start the frontend from `frontend/` with `npm run dev`.

## Verification Commands

- Backend tests: `cd backend && npm test`
- Frontend lint: `cd frontend && npm run lint`
- Frontend build: `cd frontend && npm run build`

## Deploy: Backend on Render, frontend on Vercel

### Render backend

Create a **Web Service** from this repository, using `backend/` as the Root Directory. Set:

- Build Command: `npm install`
- Start Command: `npm start`
- Health Check Path: `/health`

Set these environment variables in Render (never commit their values):

- `NODE_ENV=production`
- `MONGO_URI` — MongoDB Atlas SRV connection string and database name
- `JWT_SECRET` — long, random signing secret
- `CLIENT_URL` — exact Vercel origin, for example `https://your-project.vercel.app`; add additional origins as comma-separated values. `http://localhost:5173` is already allowed for local development.
- `ADMIN_BOOTSTRAP_KEY` — temporary private key to create the first administrator
- Optional: `GEMINI_API_KEY` for AI and `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` for image uploads

Render provides `PORT`; the backend defaults to `5000` locally. In Atlas Network Access, allow connections from Render. Render’s outbound IPs can change on many plans; `0.0.0.0/0` is the simple option but broadens network access, so use a strong database password and restrict access where your plan/network setup allows it. URL-encode special characters in the Atlas database username or password.

After the backend deploys, copy its `https://...onrender.com` URL for the frontend configuration. To create the first administrator, enter the private `ADMIN_BOOTSTRAP_KEY` in the optional field on the registration page while the Atlas database has no student accounts. Then remove or replace that key in Render. Without the key, new registrations receive the student role.

### Vercel frontend

Import the same repository into Vercel and set the Root Directory to `frontend/`:

- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

Set these Vercel environment variables for Production (and Preview if needed):

- `VITE_API_URL` — Render backend origin, such as `https://your-backend.onrender.com`
- `VITE_SOCKET_URL` — same Render backend origin

The included `vercel.json` rewrites frontend paths to the SPA entry point. The backend enables credentialed CORS for the configured `CLIENT_URL` origins. Since Vercel and Render use different sites, auth cookies require HTTPS and cross-site cookie support in the browser; for the smoothest cookie behavior, use custom domains under the same parent domain if available. Use Atlas for persistent data; Render’s local filesystem is not persistent storage for uploads.

