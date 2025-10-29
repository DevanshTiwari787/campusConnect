# CampusConnect (MERN)

A simple, clean MERN app for campus clubs and events. Students can browse clubs, see past and upcoming work (with images), and join/leave clubs. Pre-seeded clubs: IETE, GeeksforGeeks, Coding Club.

- Backend: Node.js + Express + MongoDB (Mongoose), all routes in `backend/src/routes.js`
- Frontend: Vite + React (JSX, no TypeScript), React Router, Axios
- UI: modern, student-friendly cards and sections
- Auth: email/password with JWT (signup & signin)

## Features

- List all clubs and view details
- Join/leave a club (demo user auto-created)
- Past and upcoming work with images and dates
- Simple, not over-engineered folder structure

## Requirements

- Node.js 18+
- MongoDB running locally on `mongodb://localhost:27017` (default)

## Quick setup (Windows PowerShell)

Use the script to install dependencies, create `.env`, and seed the DB.

```powershell
# From the project root
./scripts/install.ps1
```

Then run backend and frontend in two terminals:

```powershell
# Terminal 1
cd backend
npm run dev

# Terminal 2
cd frontend
npm run dev
```

- Backend: http://localhost:5000
- Frontend: http://localhost:5173

## Environment

Copy `backend/.env.example` to `backend/.env` (the script does this automatically):

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/campus_connect
CLIENT_ORIGIN=http://localhost:5173
JWT_SECRET=supersecret_change_me
```

Optionally set a custom API URL for the frontend via Vite envs (create `frontend/.env`):

```
VITE_API_URL=http://localhost:5000/api
```

## Scripts

Backend (`backend/package.json`):
- `npm run dev` – start Express with nodemon
- `npm start` – start Express
- `npm run seed` – seed initial clubs

Frontend (`frontend/package.json`):
- `npm run dev` – Vite dev server
- `npm run build` – production build
- `npm run preview` – preview production build

Root PowerShell helper:
- `./scripts/install.ps1` – install all deps and seed DB

## API

All routes under `/api`:
- `POST /api/auth/signup` – body `{ name, email, password }` → `{ token, user }`
- `POST /api/auth/signin` – body `{ email, password }` → `{ token, user }`
- `GET /api/auth/me` – header `Authorization: Bearer <token>` → `{ user }`
- `GET /api/clubs` – list clubs, returns `{ userId, clubs }`
- `GET /api/clubs/:id` – club details, returns `{ userId, club }`
- `POST /api/clubs/:id/join` – header `Authorization: Bearer <token>`
- `POST /api/clubs/:id/leave` – header `Authorization: Bearer <token>`
- `GET /api/users/:id/clubs` – list clubs joined by user

Auth notes:
- Use the frontend Sign In/Sign Up pages to obtain a token. The app stores it locally and sends it as a Bearer token for protected routes.
- If not authenticated, Join/Leave actions redirect to Sign In.

## Notes

- Images use Unsplash URLs for demo purposes.
- CORS is enabled to allow the Vite dev origin.
- The structure intentionally keeps routes in a single file to match the requirement.
