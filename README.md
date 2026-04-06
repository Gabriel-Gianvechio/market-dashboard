# Market Dashboard

Fullstack application for real-time market data visualization with user authentication, JWT-protected routes, and automated data ingestion pipelines.

## Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Backend   | Node.js 20, Express, bcrypt, JWT    |
| Frontend  | React 18, React Router, Fetch API   |
| Database  | PostgreSQL 16                       |
| Infra     | Docker, Docker Compose              |

## Features

- User registration and login with JWT authentication
- Market data dashboard — Emerging markets, VIX, Futures
- Background scheduler that seeds mock data at configurable intervals
- Pluggable external API integration layer (ready for real data sources)
- Auto-refreshing UI (30s poll interval)
- Docker-based development environment

## Project Structure

```
.
├── backend/
│   ├── src/
│   │   ├── config/          # Database pool
│   │   ├── controllers/     # Request handlers
│   │   ├── middleware/      # JWT verification
│   │   ├── routes/          # Express route definitions
│   │   ├── services/        # Business logic
│   │   └── server.js        # Entry point
│   ├── db/migrations/        # SQL migrations
│   ├── .env.example
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── context/         # Auth context provider
│   │   ├── pages/           # Page-level components
│   │   └── services/        # API client
│   └── public/
├── docker-compose.yml
└── .gitignore
```

## Getting Started

### Prerequisites

- Docker & Docker Compose
- Node.js 18+ (frontend only; backend runs inside Docker)

### 1. Start backend and database

```bash
docker compose up --build
```

This launches:
- PostgreSQL on port `5432`
- Express API on port `3000`

Migrations run automatically on first boot via `docker-entrypoint-initdb.d`.

### 2. Start frontend

```bash
cd frontend
npm install
npm start
```

Open `http://localhost:3001`. The CRA dev server proxies `/api` requests to the backend at `http://localhost:3000`.

### Environment Variables

| Variable              | Default     | Description                   |
|-----------------------|-------------|-------------------------------|
| `NODE_ENV`            | development |                               |
| `PORT`                | 3000        | Backend port                  |
| `DB_HOST`             | localhost   | PostgreSQL host               |
| `DB_PORT`             | 5432        | PostgreSQL port               |
| `DB_USER`             | postgres    | Database user                 |
| `DB_PASSWORD`         | postgres    | Database password             |
| `DB_NAME`             | app_db      | Database name                 |
| `JWT_SECRET`          | *(required)* | Signing secret for JWT tokens |
| `FETCH_INTERVAL_MIN`  | 1           | Mock data refresh interval    |

Copy `backend/.env.example` to `backend/.env` for local development.

## API Overview

### Authentication

| Method | Endpoint             | Body                            | Description              |
|--------|----------------------|---------------------------------|--------------------------|
| POST   | `/api/users`         | `name, email, phone, username, password` | Register a new user |
| POST   | `/api/auth/login`    | `identifier, password`          | Login (email or username) |

### Market Data (unprotected)

| Method | Endpoint                        | Description                      |
|--------|---------------------------------|----------------------------------|
| GET    | `/api/market/emergentes`        | List all emerging markets data   |
| GET    | `/api/market/vix`               | List all VIX data                |
| GET    | `/api/market/futuros`           | List all futures data            |
| GET    | `/api/market/:table/latest`     | Most recent record per table     |
| GET    | `/health`                       | Health check                     |

### Protected Routes

| Method | Endpoint              | Description           |
|--------|-----------------------|-----------------------|
| GET    | `/api/dashboard`      | Authenticated user info |

Protected routes require `Authorization: Bearer <token>` header.

## Authentication Flow

1. **Register** — POST `/api/users` with user details. Password is hashed with bcrypt (10 rounds) before storage.
2. **Login** — POST `/api/auth/login` with `identifier` (email or username) and `password`.
3. **JWT issued** — Response contains an 8-hour signed token with `{ sub: userId, username }`.
4. **Access** — Include `Authorization: Bearer <token>` on subsequent requests. The `authMiddleware` validates and decodes the token before reaching protected handlers.

### Example Requests

```bash
# Register
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","phone":"5511999999999","username":"johndoe","password":"secret"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"identifier":"john@example.com","password":"secret"}'

# Protected route
curl http://localhost:3000/api/dashboard \
  -H "Authorization: Bearer <token>"
```

## Integrating Real Market Data

The `dataScheduler` currently uses mock data. To connect real APIs:

1. Set the API URL in `backend/src/services/dataIngester.js`:
   ```js
   this.vixApi = new ExternalApi('https://your-api.com/v1');
   ```
2. Uncomment the scheduler start call in `server.js`.
3. The ingester fetches and persists data at the configured interval.
