# Student Management System

A MERN application for managing student records, with an Express/Mongoose backend and React/Vite frontend.

This cleaned personal copy is based on the public source repository by [m-pranav-67](https://github.com/m-pranav-67/Student-Management). Generated dependencies, runtime logs, uploaded test files, and unrelated standalone demos were excluded.

## Project structure

- `backend/` — Express API, MongoDB models, authentication, student routes, and tests
- `frontend/` — React/Vite user interface

## Setup

1. Install Node.js 20.19.0 or newer.
2. Copy `backend/.env.example` to `backend/.env`. Set `MONGO_URI` to your own MongoDB connection string and replace `JWT_SECRET` with a random secret of at least 32 characters. Do not commit `.env`.
3. Copy `frontend/.env.example` to `frontend/.env` if you need different API URLs. The example uses the local backend.
4. Run `npm install` in both `backend/` and `frontend/`.
5. Start the backend with `npm run dev` from `backend/`.
6. Start the frontend with `npm run dev` from `frontend/`.

MongoDB and a JWT secret are required for the app to start and authenticate users. Gemini AI needs `GEMINI_API_KEY`; Cloudinary credentials are needed for profile image uploads. Use your own service credentials and never put them in the public repository.

Never commit `.env` files, credentials, or generated uploads. Review the upstream repository’s terms before redistributing or reusing this project.
