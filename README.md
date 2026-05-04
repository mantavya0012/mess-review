# UPTTI Mess Review System

A full-stack web app for collecting and analyzing college mess feedback.

## Project Structure

- `frontend/` - React + Tailwind UI
- `backend/` - Express API + Excel storage

## Local Setup

### 1) Backend
```bash
cd backend
npm install
npm run dev
```
Backend runs at `http://localhost:5000`.

### 2) Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at `http://localhost:5173`.

Set API URL in frontend using `.env`:
```bash
VITE_API_URL=http://localhost:5000
```

## API Endpoints
- `POST /submit-review` → saves review into Excel
- `GET /reviews` → returns all reviews
- `GET /download-excel` → downloads `.xlsx`

## Features Delivered
- Attractive responsive glassmorphism UI with gradient blue theme
- Review form with full validation and star-rating components
- Auto current date, dark mode toggle, loading state, toast notifications
- PDF receipt generation and auto-download on submission
- Browser print option
- Admin dashboard with table view + filters (date, branch, rating)
- Excel storage (`backend/data/mess-reviews.xlsx`) with append behavior
- Download Excel from admin panel
- College logo placeholder and favicon

## Deployment Guide

### Frontend on Vercel (Free)
1. Push repo to GitHub.
2. Import repo into Vercel.
3. Set Root Directory to `frontend`.
4. Build Command: `npm run build`.
5. Output Directory: `dist`.
6. Add env variable:
   - `VITE_API_URL=https://<your-backend-domain>`
7. Deploy.

### Backend on Render (Free)
1. Create new **Web Service** on Render connected to GitHub.
2. Set Root Directory to `backend`.
3. Build Command: `npm install`.
4. Start Command: `npm start`.
5. Optional env var: `PORT` (Render usually injects automatically).
6. Deploy and copy service URL.

### Backend on Railway (Free Tier Availability May Vary)
1. New project from GitHub repo.
2. Choose `backend` folder as service root.
3. Railway auto-detects Node app.
4. Add `PORT` only if needed.
5. Deploy and copy public URL.

## Environment Variables

### Frontend
- `VITE_API_URL` → backend URL

### Backend
- `PORT` (optional)

