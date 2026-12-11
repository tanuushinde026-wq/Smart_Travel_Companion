# Smart Travel Companion
Phase 1 (part): registration and login. Currently supports Mumbai, Pune and Goa.

## Run it
1. Start the database (from this folder):   `docker compose up -d`
2. Backend:
   ```
   cd backend
   python -m venv .venv
   .venv\Scripts\activate          (Windows)   |   source .venv/bin/activate  (Mac/Linux)
   pip install -r requirements.txt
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

Change SECRET_KEY in backend/.env before you demo.
