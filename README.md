# MERN Task Manager

A full MERN stack task manager with Express, MongoDB, and React.

## Features
- Create tasks
- Edit tasks text
- Mark tasks completed
- Delete tasks
- Full-stack React frontend with live updates

## Setup
1. Copy `.env.example` to `backend/.env`.
2. Set `MONGO_URI` in `backend/.env`.
3. Run `npm run install-all`.
4. Run `npm run dev`.

## Backend
- API base: `http://localhost:5000/api`
- Create task: `POST /api/tasks`
- Get tasks: `GET /api/tasks`
- Update task: `PUT /api/update/:id`
- Delete task: `DELETE /api/delete/:id`

## Frontend
- Open `http://localhost:5173`
- The React app uses the backend API and updates immediately after changes.
