<<<<<<< HEAD
# 🔐 Auth System — Login & Registration

A full-stack authentication system built with **React**, **Spring Boot**, **JWT**, and **MySQL**.

![Java](https://img.shields.io/badge/Java-17-orange?style=flat-square)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2-green?style=flat-square)
![React](https://img.shields.io/badge/React-18-blue?style=flat-square)
![MySQL](https://img.shields.io/badge/MySQL-8-blue?style=flat-square)

---

## ✨ Features

- **User Registration** — Name, email, password with BCrypt encryption
- **JWT Authentication** — Stateless login with Bearer token
- **Forgot Password** — Email-based password reset with UUID tokens
- **Protected Dashboard** — Accessible only to authenticated users
- **Modern UI** — Dark glassmorphism theme with animations

---

## 🏗️ Project Structure

```
demo/
├── backend/                    # Spring Boot REST API
│   ├── src/main/java/com/demo/auth/
│   │   ├── config/             # Security configuration
│   │   ├── controller/         # REST controllers
│   │   ├── dto/                # Request/Response objects
│   │   ├── entity/             # JPA entities
│   │   ├── exception/          # Global error handling
│   │   ├── repository/         # Data access layer
│   │   ├── security/           # JWT utilities & filters
│   │   └── service/            # Business logic
│   └── Dockerfile
├── frontend/                   # React (Vite) SPA
│   └── src/
│       ├── api/                # Axios configuration
│       ├── components/         # Reusable components
│       └── pages/              # Login, Register, ForgotPassword, Dashboard
├── .github/workflows/          # CI/CD pipeline
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Java 17+**
- **Node.js 18+**
- **MySQL 8+**
- **Maven 3.8+**

### 1. Database Setup

```sql
CREATE DATABASE auth_db;
```

### 2. Backend Setup

```bash
cd backend

# Update MySQL credentials in src/main/resources/application.properties
# spring.datasource.username=your_username
# spring.datasource.password=your_password

# Run the application
mvn spring-boot:run
```

The backend starts at `http://localhost:8080`.

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend starts at `http://localhost:5173`.

---

## 📡 API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/api/auth/register` | Register a new user | ❌ |
| `POST` | `/api/auth/login` | Login and get JWT token | ❌ |
| `POST` | `/api/auth/forgot-password` | Request password reset | ❌ |
| `POST` | `/api/auth/reset-password` | Reset password with token | ❌ |
| `GET` | `/api/auth/me` | Get current user info | ✅ |

### Sample Requests

**Register:**
```json
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Login:**
```json
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "message": "Login successful",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "USER"
}
```

---

## 🐳 Docker

```bash
cd backend
docker build -t auth-system .
docker run -p 8080:8080 auth-system
```

---

## ⚙️ Configuration

Edit `backend/src/main/resources/application.properties`:

| Property | Description | Default |
|----------|-------------|---------|
| `spring.datasource.url` | MySQL connection URL | `jdbc:mysql://localhost:3306/auth_db` |
| `spring.datasource.username` | DB username | `root` |
| `spring.datasource.password` | DB password | `root` |
| `jwt.secret` | JWT signing key (Base64) | Sample key |
| `jwt.expiration` | Token expiry (ms) | `86400000` (24h) |
| `spring.mail.*` | SMTP email config | Gmail defaults |

---

## 🧪 CI/CD

GitHub Actions pipeline (`.github/workflows/ci-cd.yml`) runs on push to `main`/`develop`:

1. **Frontend** — Install deps → Build
2. **Backend** — Maven build → Run tests
3. **Docker** — Build & package image (main only)

---

## 📄 License

MIT
=======
# Auth-System-using-React-Spring-Boot-JWT
>>>>>>> 053d9f216d9d4faf2476e2e7eb4cad7941918bf2
