# CampusLink

A full-stack university web app for student engagement, peer connection (study buddies), and campus event participation.

## Architecture

- **Frontend**: React 18 + React Router v6 + Axios + Bootstrap 5, running on port 3000 (mapped to external port 80)
- **Backend**: Node.js + Express 5, running on port 8000
- **Database**: PostgreSQL (Replit built-in)
- **Auth**: JWT authentication with bcrypt password hashing

## Project Structure

```
frontend/   - React SPA (port 5000)
backend/    - Express REST API (port 3000)
database/   - Original MySQL schema/seed (reference only; PostgreSQL is used)
```

## Key Features

- Student registration & JWT login
- Profile management
- Study buddy requests (send/accept/reject)
- Campus event browsing & saving
- Admin dashboard for event management

## Development

Two workflows run concurrently:
- **Start application** - React dev server on port 5000
- **Backend API** - Express API server on port 3000

The React app proxies `/api` requests to `http://localhost:3000` via the `proxy` field in `frontend/package.json`.

## Environment Variables

Backend `.env`:
- `PORT=3000`
- `JWT_SECRET` - JWT signing secret
- `DATABASE_URL` - Auto-set by Replit PostgreSQL

Frontend `.env`:
- `PORT=5000`
- `HOST=0.0.0.0`
- `REACT_APP_API_BASE_URL=/api`
- `DANGEROUSLY_DISABLE_HOST_CHECK=true`

## Database

PostgreSQL (Replit built-in). Tables: `users`, `events`, `buddy_requests`, `saved_events`.

Demo accounts:
- Student: `aisha@student.university.edu` / `Student@123`
- Student 2: `liam@student.university.edu` / `Student@123`
- Admin: `admin@campuslink.edu` / `Admin@123`

## Notes

- Originally used MySQL; migrated to PostgreSQL for Replit compatibility
- MySQL `?` placeholders converted to PostgreSQL `$1, $2...` style
- `mysql2` replaced with `pg` package in backend
