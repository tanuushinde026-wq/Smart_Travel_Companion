# Smart Travel Companion

An AI-powered travel planning web application. Plan trips, track expenses and stay safe while travelling.

Currently supports Mumbai, Pune and Goa. More cities can be added through the destinations table.

**Built by ICEM students.**

## Current status
- Phase 1, user authentication: complete (registration, login, logout, protected pages)
- Planned: trips, preferences, weather, itinerary, expenses and budget, emergency help, group planning

## Screenshots

### Login page
<img width="1948" height="1167" alt="login_page" src="https://github.com/user-attachments/assets/9a9b939f-1249-453a-aa78-18c90bcb1b40" />


### Home page (after login)
<img width="1895" height="1167" alt="home_page" src="https://github.com/user-attachments/assets/54769422-d2e8-42b7-8016-a1665b92e019" />


### Users table with hashed passwords
<img width="2075" height="1167" alt="db_page" src="https://github.com/user-attachments/assets/1f5ebea5-7970-4c85-b1dc-c93cc9880785" />


## Tech stack
- **Frontend:** React, Vite, Tailwind CSS, React Router
- **Backend:** Python, FastAPI, SQLAlchemy, Pydantic
- **Database:** PostgreSQL (Docker)
- **Security:** bcrypt password hashing, JWT in an httpOnly cookie, rate-limited login, CORS limited to the frontend

## Features so far
- Registration with input validation (valid email, 8+ character password with a letter and a number)
- Login with a generic error message ("Invalid email or password")
- Session stays active after a page refresh
- Protected routes on both the frontend and the backend
- Travel-themed, mobile-friendly interface

## How to run

1. Start the database from the project folder:
   ```
   docker compose up -d
   ```
2. Backend:
   ```
   cd backend
   python -m venv .venv
   .venv\Scripts\activate
   pip install -r requirements.txt
   copy .env.example .env
   uvicorn app.main:app --reload
   ```
   API docs: http://localhost:8000/docs
3. Frontend (new terminal):
   ```
   cd frontend
   npm install
   npm run dev
   ```
   Open http://localhost:5173

Change `SECRET_KEY` in `backend/.env` before using the app.

## Project structure
```
backend/app/    API routes, database models, validation, security
frontend/src/   pages, components, auth context, API helper
docker-compose.yml   PostgreSQL database
```
