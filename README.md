# Scalable REST API + Basic Frontend (Intern Assignment)

This project implements a secure, modular backend API with JWT authentication, role-based access control (user/admin), and CRUD operations for tasks. It also includes a lightweight frontend UI to test all endpoints.

## Tech Stack

- Backend: Node.js, Express, MongoDB (Mongoose)
- Auth/Security: bcrypt, JWT, Helmet, rate limiting, validation/sanitization
- API Docs: Swagger UI (`/api-docs`)
- Frontend: Vanilla HTML/CSS/JS

## Project Structure

```text
backend/
  src/
    config/
    controllers/
    docs/
    middlewares/
    models/
    routes/v1/
    scripts/
    utils/
    validators/
frontend/
  index.html
  app.js
  styles.css
```

## Backend Setup

1. Install dependencies:

```bash
cd backend
npm install
```

2. Create `.env` file from `.env.example`:

```bash
cp .env.example .env
```

3. Update environment values:

- `MONGODB_URI`
- `JWT_SECRET`
- Optional for admin seeding: `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`

4. Start backend:

```bash
npm run dev
```

API base URL: `http://localhost:5000/api/v1`

Swagger docs: `http://localhost:5000/api-docs`

## Admin User (RBAC Testing)

Create an admin user:

```bash
npm run seed:admin
```

This creates or promotes a user to role `admin` based on `ADMIN_EMAIL`.

## Frontend Setup

Open `frontend/index.html` using any static server (for example VS Code Live Server).

Default API base in UI: `http://localhost:5000/api/v1`

The UI supports:

- Register + login
- Calling protected profile endpoint (`/auth/me`)
- Calling admin-only endpoint (`/auth/admin/ping`)
- Full task CRUD

## API Summary

### Auth

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me` (protected)
- `GET /api/v1/auth/admin/ping` (admin only)

### Tasks

- `POST /api/v1/tasks` (protected)
- `GET /api/v1/tasks` (protected)
- `GET /api/v1/tasks/:id` (protected)
- `PUT /api/v1/tasks/:id` (protected)
- `DELETE /api/v1/tasks/:id` (protected)

## Security Implemented

- Password hashing with bcrypt
- JWT authentication
- RBAC middleware for admin/user separation
- Input validation and sanitization (`express-validator`)
- Helmet security headers
- Rate limiting on auth routes
- Centralized error handling

## Scalability Note

This codebase is organized by modules (controllers, routes, validators, middlewares, models) so new entities can be added without refactoring existing features.

For horizontal scaling and production readiness:

- Move from monolith to microservices by domain if traffic grows
- Add Redis for caching and token/session acceleration
- Add centralized logging + monitoring (ELK/Cloud logging)
- Run behind load balancer with multiple stateless API instances
- Use Docker + CI/CD for consistent deployability

## Optional Improvements

- Refresh token flow using secure HttpOnly cookies
- Pagination/filtering for task list
- Unit/integration tests (Jest + Supertest)
- Docker Compose for app + MongoDB
