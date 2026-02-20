# Full-Stack Bank Web Application

This project is a full-stack bank web app with JWT authentication, protected routes, and MongoDB (Aiven-ready) persistence.

## Tech Stack

### Frontend
- React.js (Vite)
- Tailwind CSS
- Axios
- React Router

### Backend
- Node.js
- Express.js
- JWT Authentication
- bcrypt
- Mongoose

### Database
- MongoDB hosted on Aiven (or any MongoDB URI)

---

## Project Structure

```bash
backend/
  server.js
  config/db.js
  models/User.js
  routes/auth.js
  routes/user.js
  middleware/authMiddleware.js
  controllers/
  .env.example

frontend/
  src/pages/Login.jsx
  src/pages/Register.jsx
  src/pages/Dashboard.jsx
  src/components/ProtectedRoute.jsx
```

---

## Backend Setup (Aiven + Express)

1. Go to `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` file from sample:
   ```bash
   cp .env.example .env
   ```
4. Update `.env` with your credentials:
   ```env
   PORT=5000
   MONGO_URI=<AIVEN_MONGODB_URL>
   JWT_SECRET=<SECRET_KEY>
   ```
5. Start backend:
   ```bash
   npm run dev
   ```

### Backend API Endpoints

- `POST /api/auth/register` – user signup
- `POST /api/auth/login` – user login (returns JWT token, expires in 1h)
- `GET /api/user/dashboard` – protected, returns user profile info
- `GET /api/user/balance` – protected, returns user balance
- `GET /api/user/credits` – protected, returns user credits

---

## Frontend Setup (React + Tailwind)

1. Open new terminal and go to `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` file:
   ```bash
   cp .env.example .env
   ```
4. Start frontend:
   ```bash
   npm run dev
   ```
5. Open shown URL (usually `http://localhost:5173`).

---

## Authentication + Security

- Passwords are hashed with `bcrypt` before saving.
- Login generates JWT token with a **1 hour** expiration.
- Frontend stores token in `localStorage`.
- Axios attaches token to protected requests via `Authorization: Bearer <token>` header.
- Backend middleware validates JWT for all private routes.
- Invalid/expired token returns `401`.
- Frontend logs user out and redirects to login when `401` occurs.

---

## User Schema

`User` model fields:
- `name` (String, required)
- `email` (String, unique, required)
- `password` (String, required, hashed)
- `balance` (Number, default `0`)
- `credits` (Number, default `0`)
- `createdAt` (Date, default now)

---

## Error Handling Included

- Missing fields validation
- Invalid email validation
- Password length validation
- Duplicate email handling (`409`)
- Invalid credentials handling (`401`)
- Invalid/expired token handling (`401`)

---

## Postman Testing Guide

### 1) Register
- **Method**: POST
- **URL**: `http://localhost:5000/api/auth/register`
- **Body (JSON)**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "secret123"
  }
  ```

### 2) Login
- **Method**: POST
- **URL**: `http://localhost:5000/api/auth/login`
- **Body (JSON)**:
  ```json
  {
    "email": "john@example.com",
    "password": "secret123"
  }
  ```
- Copy `token` from response.

### 3) Protected Route Tests
Use header:
- `Authorization: Bearer <token>`

Test endpoints:
- `GET http://localhost:5000/api/user/dashboard`
- `GET http://localhost:5000/api/user/balance`
- `GET http://localhost:5000/api/user/credits`

### 4) Invalid Token Test
- Send a random or expired token and verify `401 Unauthorized` response.

---

## Run Both Quickly

From repository root (separate terminals):

```bash
cd backend && npm install && npm run dev
```

```bash
cd frontend && npm install && npm run dev
```

