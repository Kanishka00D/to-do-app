# 📝 To-Do Task Web Application

A simple full-stack To-Do web application built with **React + Tailwind**, **Node.js + Express**, and **SQLite**, containerized using **Docker**.

---

## 🚀 Features

- Create tasks with a title and description
- View only the 5 most recent incomplete tasks
- Mark tasks as completed (they disappear from view)
- Persistent SQLite storage
- Fully Dockerized (one-command startup)

---

## 🧱 Tech Stack

| Layer            | Technology                     |
| ---------------- | ------------------------------ |
| Frontend         | React (Vite) + TailwindCSS     |
| Backend          | Node.js + Express (ES Modules) |
| Database         | SQLite                         |
| Containerization | Docker & Docker Compose        |

---

## ⚙️ Folder Structure

todo-app/
├── backend/
│ ├── controllers/ # Task logic (CRUD)
│ ├── routes/ # Express routes
│ ├── data/ # SQLite data file
│ ├── db.js # Database connection
│ ├── server.js # Express app
│ ├── Dockerfile
│ └── package.json
│
├── frontend/
│ ├── src/
│ │ ├── App.jsx
│ │ ├── components/
│ │ │ ├── TaskForm.jsx
│ │ │ └── TaskList.jsx
│ │ └── main.jsx
│ ├── Dockerfile
│ ├── package.json
│ └── tailwind.config.js
│
└── docker-compose.yml

---

## RUN WITH NPM

clone
npm install

## 🐳 Run with Docker

### 1️⃣ Build and start containers

```bash
docker compose up --build
```
