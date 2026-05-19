# Smart Leads Dashboard

A full-stack Lead Management Dashboard built with the MERN stack and TypeScript.

## Features

- **JWT Authentication** — Register, login, protected routes, bcrypt password hashing
- **Leads CRUD** — Create, read, update, delete leads with status and source tracking
- **Advanced Filtering** — Filter by status, source; search by name/email; sort latest/oldest (combined filters)
- **Backend Pagination** — 10 records per page with metadata
- **Debounced Search** — 400ms debounce on the frontend
- **CSV Export** — Export filtered leads as CSV
- **Role-Based Access Control** — Admin sees all leads; Sales users see only their own
- **Dark Mode** — Toggle light/dark theme
- **Docker** — Full stack via Docker Compose

## Tech Stack

| Layer    | Technologies                          |
|----------|---------------------------------------|
| Frontend | React, TypeScript, TailwindCSS, Vite |
| Backend  | Node.js, Express, TypeScript, Mongoose |
| Database | MongoDB                               |

## Project Structure

```
smart-leads-dashboard/
├── client/          # React frontend
├── server/          # Express API
├── docker-compose.yml
├── .env.example
└── docs/API.md
```

## Prerequisites

- Node.js 20+
- MongoDB (local or Docker)
- npm

## Setup (Local Development)

### 1. Clone and configure

```bash
cd smart-leads-dashboard
cp .env.example .env
# Edit .env with your values
```

### 2. Backend

```bash
cd server
npm install
npm run dev
```

Server runs at `http://localhost:5000`

### 3. Seed the database (optional)

With MongoDB running:

```bash
cd server
npm run seed
```

This clears existing users/leads and inserts demo data.

| Role  | Email              | Password      |
|-------|--------------------|---------------|
| Admin | admin@example.com  | password123   |
| Sales | rahul@example.com  | password123   |
| Sales | priya@example.com  | password123   |

22 sample leads are created (split between the two sales users) so pagination and filters can be tested.

### 4. Frontend

```bash
cd client
npm install
npm run dev
```

App runs at `http://localhost:5173`

## Docker Setup

```bash
cp .env.example .env
# Set JWT_SECRET in .env

docker compose up --build
```

- Frontend: http://localhost
- API: http://localhost:5000/api
- MongoDB: localhost:27017

## API Documentation

See [docs/API.md](docs/API.md) for full endpoint reference.

## Default Usage

1. Register a new account (choose Admin or Sales role)
2. Log in and create leads from the dashboard
3. Use filters, search, and pagination together
4. Export filtered results as CSV

## Environment Variables

| Variable       | Description                    |
|----------------|--------------------------------|
| `MONGODB_URI`  | MongoDB connection string      |
| `JWT_SECRET`   | Secret for signing JWT tokens  |
| `JWT_EXPIRES_IN` | Token expiry (default: 7d) |
| `CLIENT_URL`   | Frontend URL for CORS          |
| `VITE_API_URL` | API base URL for the client    |

## Scripts

### Server
- `npm run dev` — Development with hot reload
- `npm run build` — Compile TypeScript
- `npm start` — Run production build
- `npm run seed` — Reset DB with demo users and leads

### Client
- `npm run dev` — Vite dev server
- `npm run build` — Production build
- `npm run preview` — Preview production build

## License

MIT
