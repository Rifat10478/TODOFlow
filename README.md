# TaskFlow – Todo Management System

Full-stack todo app: **Django REST Framework** backend (JWT auth, SQLite) + **React + Vite** frontend.

## Features (v1)
- Register / login (JWT), per-user tasks — you only ever see your own
- Add, edit, delete tasks (delete asks for confirmation)
- Complete / undo completion
- Search tasks, filter by status (all / pending / completed)
- Priority (Low / Medium / High) and due dates (overdue is highlighted)
- Dashboard with totals, completion %, upcoming deadlines
- Profile page, responsive mobile layout

## Run locally

### Backend (terminal 1)
```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate   |   macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver        # http://127.0.0.1:8000
```
Optional: `python manage.py createsuperuser` for http://127.0.0.1:8000/admin/

### Frontend (terminal 2)
```bash
cd frontend
npm install
npm run dev                       # http://localhost:5173
```
In dev, Vite proxies `/api` to Django on port 8000 — no CORS/env setup needed.

## API
| Method | Endpoint | Notes |
|---|---|---|
| POST | `/api/auth/register/` | `{username, email, password}` → user + tokens |
| POST | `/api/auth/login/` | `{username, password}` → JWT pair |
| POST | `/api/auth/refresh/` | `{refresh}` → new access token |
| GET/PATCH | `/api/auth/me/` | Current user |
| GET | `/api/tasks/` | `?status=pending\|completed`, `?search=…`, `?priority=HIGH` |
| POST | `/api/tasks/` | Create (owner set from token) |
| GET/PUT/PATCH/DELETE | `/api/tasks/<id>/` | Owner only |

`status` is a boolean on the task: `false` = pending, `true` = completed.

## Structure
```
backend/   config/ accounts/ tasks/ manage.py requirements.txt
frontend/  src/{components,pages,layouts,context,hooks,services,utils} App.jsx main.jsx
```

## Deploy notes
- Frontend: Vercel — set `VITE_API_URL=https://<your-backend>/api`
- Backend: Render — Postgres via `DATABASE_URL`, set `DEBUG=False`,
  `ALLOWED_HOSTS=…`, `CORS_ALLOWED_ORIGINS=https://<your-frontend>`, `SECRET_KEY=…`
  Start command: `gunicorn config.wsgi` (run `python manage.py migrate` on deploy)

## Roadmap (v2 ideas)
Dark mode · categories · calendar view · drag-and-drop ordering · notifications · recurring tasks
