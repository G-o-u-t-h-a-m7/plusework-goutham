# Student Management System

A MERN application for managing student records, with an Express 5 / Mongoose 9 backend and React 19 / Vite 8 frontend.

This cleaned personal copy is based on the public source repository by [m-pranav-67](https://github.com/m-pranav-67/Student-Management).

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

Never commit `.env` files, credentials, or generated uploads.
