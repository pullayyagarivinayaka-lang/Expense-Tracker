# Expense Tracker (MERN)

A full-stack app to record, categorise, filter and summarise personal expenses.

## Features
- Add, edit, delete expenses (title, amount, category, date)
- Filter by category; totals and per-category summary (MongoDB aggregation)
- Server-side validation (Mongoose) and client-side validation
- Centralised error handling (400 validation, 400 bad id, 404, 500)
- Automated API tests (Jest + Supertest + in-memory MongoDB)

## Tech Stack
MongoDB + Mongoose, Express.js, React 18 (Vite), Node.js

## Architecture
```
client/  React UI (Vite; /api proxied to :5000)
server/
  src/models/Expense.js     schema + validation
  src/routes/expenses.js    REST endpoints
  src/app.js                middleware + error handler
  tests/                    API tests
```
| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/expenses?category= | list / filter |
| GET | /api/expenses/summary | totals by category |
| POST | /api/expenses | create |
| PUT | /api/expenses/:id | update |
| DELETE | /api/expenses/:id | delete |

## Setup
Requires Node 18+ and a running MongoDB (local or Atlas).
```bash
cd server && cp .env.example .env && npm install && npm run dev
cd client && npm install && npm run dev      # http://localhost:5173
cd server && npm test                         # run tests
```

## Screenshots

<img width="1898" height="1020" alt="Screenshot 2026-12-17 142428" src="https://github.com/user-attachments/assets/6efd0d56-de2a-416d-9528-6ff137ef4a6c" />


## Known Limitations
- No authentication; expenses are shared globally
- No pagination
- Single currency (₹)

## AI Development Experience (Code0)
_Fill this in honestly after using the Code0 extension. For each of 3–5 tasks write: what you asked Code0, how it helped, what you verified yourself, final outcome. Example structure:_

1. **Task:** …  **How Code0 helped:** …  **What I verified:** …  **Outcome:** …
