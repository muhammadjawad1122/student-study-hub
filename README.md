
# 🎓 Student Study Hub

A comprehensive full-stack web application designed to help students organize their academic life efficiently. Manage subjects, take notes, track tasks, and monitor your study progress all in one place.

![GitHub](https://img.shields.io/badge/GitHub-Repo-blue?logo=github)
![React](https://img.shields.io/badge/React-18-blue?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?logo=node.js)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-green?logo=mongodb)
![Vite](https://img.shields.io/badge/Build-Vite-purple?logo=vite)

---

## 🚀 Live Demo

- **Frontend (Live App):** https://student-study-hub-six.vercel.app
- **Backend API:** https://student-study-hub-production.up.railway.app
- **GitHub Repo:** https://github.com/muhammadjawad1122/student-study-hub

---

## ✨ Features

### 🔐 Authentication & Security
- Secure user registration and login with JWT authentication
- Protected routes ensuring data privacy
- Password hashing using bcrypt

### 📊 Dashboard Analytics
- Real-time statistics overview
- Visual task progress bar
- Quick navigation cards
- Recent activity tracking

### 📚 Subject Management
- Create and delete subjects
- Organize notes by subject

### 📝 Notes System
- Add, edit, delete notes
- Filter notes by subject
- Timestamp tracking

### ✅ Task Manager
- Create tasks with due dates
- Mark tasks as completed
- Filter (All / Pending / Completed)
- Sort tasks
- Progress tracking

### 🎨 UI/UX
- Clean responsive design
- Modern dashboard layout
- Protected routes
- Smooth navigation

---

## 🛠️ Tech Stack

### Frontend
- React 18 (Vite)
- React Router DOM
- Context API
- Axios

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcrypt
- CORS

---

## 📸 Screenshots

### 🔐 Authentication
![Login](./screenshots/login.png)
![Register](./screenshots/register.png)

### 📊 Dashboard
![Dashboard](./screenshots/dashboard.png)

### 📚 Subjects
![Subjects](./screenshots/subjects.png)

### 📝 Notes
![Notes](./screenshots/notes.png)

### ✅ Tasks
![Tasks](./screenshots/tasks.png)

---

## 🏁 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB Atlas or local MongoDB
- Git

---

## Installation

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/muhammadjawad1122/student-study-hub.git
cd student-study-hub
```

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

```env
PORT=8000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
```

---

### 3️⃣ Frontend Setup

```bash
cd ../frontend
npm install
```

Create `.env` inside the frontend folder:

```env
VITE_API_URL=http://localhost:8000/api
```

Start the frontend:

```bash
npm run dev
```

---

## 🌍 Environment Variables

### Backend

| Variable | Description |
|----------|-------------|
| PORT | Server port (default: 8000) |
| MONGODB_URI | MongoDB connection string |
| JWT_SECRET | Secret key for JWT tokens |
| CLIENT_URL | Frontend URL for CORS |

### Frontend

| Variable | Description |
|----------|-------------|
| VITE_API_URL | Backend API base URL |

---

## 🚀 Deployment

- **Frontend:** Vercel
- **Backend:** Railway / Render
- **Database:** MongoDB Atlas

---

## 👨‍💻 Author

**Muhammad Jawad**

GitHub: https://github.com/muhammadjawad1122

---

## 📄 License

This project is created for educational purposes.

---

<p align="center">⭐ If you like this project, consider giving it a star!</p>
