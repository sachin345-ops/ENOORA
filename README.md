# Kala Namak Rice E-Commerce Platform

A premium, heritage-focused full-stack web application for marketing and selling GI-tagged Kala Namak Rice.

## Tech Stack
- **Backend**: Java 17, Spring Boot 3, MySQL 8, Flyway, Spring Security (JWT).
- **Frontend**: React 18, Vite, TypeScript, TailwindCSS, React Query, Zustand.
- **Infrastructure**: Docker, Docker Compose.

## Prerequisites
- Docker & Docker Compose
- Java 17 (optional, for local dev without Docker)
- Node.js 18+ (optional, for local dev without Docker)

## Getting Started

### 1. Environment Setup
The backend is configured to use an in-memory H2 database by default for local development, so no external database setup is required.
You can view the H2 console at `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:kalanamak_db`, User: `sa`, Password: ``).

### 2. Running Locally

**Backend (Spring Boot):**
Open a terminal in the root directory:
```bash
# Using the portable Maven wrapper provided (Windows)
.\apache-maven-3.9.6\bin\mvn.cmd spring-boot:run -f backend/pom.xml
```

**Frontend (React):**
Open a new terminal in the `frontend` directory:
```bash
cd frontend
npm run dev
```
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8080/api
- **Swagger UI**: http://localhost:8080/swagger-ui.html

### 3. Docker (Optional)
If you have Docker Desktop running, you can still run the full stack with MySQL:
```bash
docker-compose up --build
```

## Features
- **Public:** Home, Story, Shop, Product Details, Cart, Checkout (COD/Razorpay), Order Tracking.
- **Admin:** Dashboard (Pending), Product Management (Create/Edit), Order Management.

## Project Structure
- `backend/`: Spring Boot application.
- `frontend/`: React Vite application.
- `uploads/`: Local storage for product images.
- `docker-compose.yml`: Orchestration.

## API Documentation
Access Swagger UI at `http://localhost:8080/swagger-ui.html` to explore all endpoints.
