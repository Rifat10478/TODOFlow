# ✅ TODOFlow – Todo Management System

<p align="center">
  <b>A Modern Full-Stack Task Management Application</b>
  <br />
  Organize tasks, manage priorities, track progress, and stay productive.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Vite-Fast%20Build-646CFF?logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Python-3.x-3776AB?logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/Django-Framework-092E20?logo=django&logoColor=white" />
  <img src="https://img.shields.io/badge/DRF-REST%20API-red?logo=django" />
  <img src="https://img.shields.io/badge/SQLite-Database-003B57?logo=sqlite&logoColor=white" />
  <img src="https://img.shields.io/badge/JWT-Authentication-black?logo=jsonwebtokens" />
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black" />
</p>

<p align="center">
  <a href="https://github.com/Rifat10478/TODOFlow">
    💻 GitHub Repository
  </a>
  &nbsp; • &nbsp;
  <a href="https://github.com/Rifat10478">
    👨‍💻 GitHub Profile
  </a>
  &nbsp; • &nbsp;
  <a href="https://www.linkedin.com/in/mdislamulhaquerifat/">
    💼 LinkedIn
  </a>
</p>

---

## 📌 About The Project

**TODOFlow** is a full-stack task management application designed to help users organize their daily activities, manage priorities, and track their productivity.

Built with **React and Vite** on the frontend and **Django REST Framework** on the backend, TODOFlow provides a smooth and responsive task management experience with secure JWT-based authentication.

Each user has a private task space where they can create, update, delete, search, and manage their own tasks.

The application also includes a productivity dashboard that displays task statistics, completion progress, and upcoming deadlines.

## ✨ Key Features

### 🔐 Authentication & Security
- User registration and login.
- JWT-based authentication.
- Access and refresh token management.
- Protected frontend routes.
- User-specific task management.
- Users can only access their own tasks.

### 📝 Task Management
- Create new tasks.
- Edit existing tasks.
- Delete tasks with confirmation.
- Mark tasks as completed.
- Undo task completion.
- Manage task descriptions and details.

### 🎯 Priority Management
- Low priority tasks.
- Medium priority tasks.
- High priority tasks.
- Visual priority indicators.

### 📅 Deadline Management
- Assign due dates to tasks.
- Identify upcoming deadlines.
- Highlight overdue tasks.
- Track task deadlines easily.

### 🔍 Search & Filtering
- Search tasks by keyword.
- Filter all tasks.
- View pending tasks.
- View completed tasks.
- Filter tasks by priority.

### 📊 Productivity Dashboard
- Total tasks overview.
- Pending task count.
- Completed task count.
- Completion percentage.
- Upcoming deadline overview.
- Visual productivity tracking.

### 👤 Profile Management
- User profile page.
- Display account information.
- Personalized task experience.

### 📱 Responsive Design
- Modern and clean interface.
- Mobile-friendly layout.
- Responsive dashboard.
- Smooth navigation and interactions.

## 🛠️ Technologies Used

### Frontend

| Technology | Purpose |
|---|---|
| React | User Interface |
| Vite | Development & Build Tool |
| JavaScript (ES6+) | Application Logic |
| CSS | Styling |
| React Router | Client-Side Navigation |

### Backend

| Technology | Purpose |
|---|---|
| Python | Programming Language |
| Django | Backend Framework |
| Django REST Framework | REST API Development |
| Simple JWT | Authentication |
| SQLite | Database |
| Django ORM | Database Operations |

### Development Tools

- Git & GitHub
- Visual Studio Code
- Postman / Thunder Client
- Vercel
- Render

## 📸 Screenshots

Here are some previews of the TODOFlow application.

### 🏠 1. Dashboard

<!-- Add dashboard screenshot here -->

![Dashboard](screenshots/dashboard.png)

### 🔐 2. Login Page

<!-- Add login screenshot here -->

![Login Page](screenshots/login.png)

### 📝 3. Task Management

<!-- Add task management screenshot here -->

![Task Management](screenshots/tasks.png)

### ➕ 4. Create / Edit Task

<!-- Add create and edit task screenshot here -->

![Create Task](screenshots/create-task.png)

### 🎯 5. Task Priority & Deadlines

<!-- Add priority and deadlines screenshot here -->

![Task Priority](screenshots/task-priority.png)

### 👤 6. User Profile

<!-- Add profile screenshot here -->

![User Profile](screenshots/profile.png)

### 📱 7. Responsive Mobile Design

<!-- Add mobile screenshot here -->

![Mobile Responsive](screenshots/mobile.png)

> **Note:** Replace these placeholder images with actual screenshots from your application.

## 📂 Project Structure

```text
TODOFlow/
│
├── backend/
│   ├── config/
│   ├── accounts/
│   ├── tasks/
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── screenshots/
│   ├── dashboard.png
│   ├── login.png
│   ├── tasks.png
│   ├── create-task.png
│   ├── task-priority.png
│   ├── profile.png
│   └── mobile.png
│
└── README.md
```

## ⚙️ Getting Started

Follow these instructions to run TODOFlow locally.

### Prerequisites

Make sure you have installed:

- Python 3.x
- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Rifat10478/TODOFlow.git

cd TODOFlow
```

### 2. Backend Setup

Open a terminal and navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment:

**Windows:**

```bash
venv\Scripts\activate
```

**Linux / macOS:**

```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Apply database migrations:

```bash
python manage.py migrate
```

Start the Django development server:

```bash
python manage.py runserver
```

Backend URL:

`http://127.0.0.1:8000/`

Optional: Create an administrator account:

```bash
python manage.py createsuperuser
```

Django Admin:

`http://127.0.0.1:8000/admin/`

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Frontend URL:

`http://localhost:5173/`

### 🔄 API Proxy Configuration

During local development, Vite proxies `/api` requests to the Django backend running on port `8000`.

No additional CORS or frontend environment configuration is required for the default local setup.

## 🔗 API Documentation

TODOFlow uses Django REST Framework to provide RESTful API endpoints.

### Authentication Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register/` | Register a new user |
| POST | `/api/auth/login/` | Authenticate user |
| POST | `/api/auth/refresh/` | Refresh access token |
| GET / PATCH | `/api/auth/me/` | Retrieve or update current user |

### Task Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks/` | Retrieve user's tasks |
| POST | `/api/tasks/` | Create a new task |
| GET | `/api/tasks/<id>/` | Retrieve a specific task |
| PUT | `/api/tasks/<id>/` | Update a task |
| PATCH | `/api/tasks/<id>/` | Partially update a task |
| DELETE | `/api/tasks/<id>/` | Delete a task |

### Task Filtering

The task API supports filtering and searching.

**Filter by status:**

```text
/api/tasks/?status=pending
/api/tasks/?status=completed
```

**Search tasks:**

```text
/api/tasks/?search=project
```

**Filter by priority:**

```text
/api/tasks/?priority=HIGH
```

### Task Status

The task status is stored as a Boolean value:

| Value | Status |
|---|---|
| `false` | Pending |
| `true` | Completed |

## 🔐 Security & Data Privacy

TODOFlow implements user-specific task management through JWT authentication and backend ownership checks.

- Protected API endpoints.
- JWT-based authentication.
- User-specific task access.
- Task ownership validation.
- Secure authentication workflow.

Each authenticated user can manage their own tasks without accessing another user's private task records.

## 🚀 Deployment Guide

TODOFlow can be deployed using Vercel for the frontend and Render for the Django backend.

### Frontend – Vercel

1. Import the frontend project into Vercel.
2. Configure the production API URL:

```env
VITE_API_URL=https://your-backend-url.onrender.com/api
```

3. Deploy the frontend.

### Backend – Render

Configure the backend with:

- `DEBUG=False`
- `SECRET_KEY`
- `ALLOWED_HOSTS`
- `CORS_ALLOWED_ORIGINS`
- `DATABASE_URL`

Use PostgreSQL for the production database.

**Build / Install Command:**

```bash
pip install -r requirements.txt
```

**Start Command:**

```bash
gunicorn config.wsgi
```

Run database migrations during deployment:

```bash
python manage.py migrate
```

> Configure environment variables and database settings according to your deployment configuration. Never commit production secrets to GitHub.

## 🎯 Project Goals

This project demonstrates practical full-stack development skills, including:

- React component-based development.
- Django REST Framework backend development.
- REST API integration.
- JWT authentication and authorization.
- Database design and management.
- CRUD operations.
- Search and filtering functionality.
- User-specific data access.
- Responsive frontend development.
- Full-stack application deployment.

## 🔮 Future Improvements

- 🌙 Dark mode.
- 🗂️ Task categories.
- 📅 Calendar view.
- ↕️ Drag-and-drop task ordering.
- 🔔 Task notifications and reminders.
- 🔁 Recurring tasks.
- 📈 Advanced productivity analytics.
- 📎 File attachments.

## 👨‍💻 Developer

**MD. Islamul Haque Rifat**

Full-Stack Developer | React | Django | Python

I enjoy building modern web applications, solving real-world problems, and developing practical solutions using modern technologies.

### Connect With Me

- 💻 GitHub: [@Rifat10478](https://github.com/Rifat10478)
- 💼 LinkedIn: [MD. Islamul Haque Rifat](https://www.linkedin.com/in/mdislamulhaquerifat/)

---

<p align="center">
  ⭐ If you find TODOFlow useful, consider giving this repository a star!
  <br /><br />
  <b>Built with ❤️ by MD. Islamul Haque Rifat</b>
</p>
