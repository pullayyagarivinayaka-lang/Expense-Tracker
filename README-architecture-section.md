## Application Architecture

```
expense-tracker/
├── client/                     React 18 + Vite frontend
│   ├── src/
│   │   ├── main.jsx            app entry
│   │   ├── App.jsx             UI, state, form + list + summary
│   │   ├── api.js              fetch wrapper for the REST API
│   │   └── styles.css
│   └── vite.config.js          dev proxy: /api -> http://localhost:5000
└── server/                     Node.js + Express backend
    ├── src/
    │   ├── index.js            loads .env, connects MongoDB, starts server
    │   ├── app.js              middleware, routes, central error handler
    │   ├── routes/expenses.js  URL -> controller mapping
    │   ├── controllers/
    │   │   └── expenseController.js   request handling and business logic
    │   └── models/Expense.js   Mongoose schema and validation rules
    └── tests/expenses.test.js  Jest + Supertest API tests (in-memory MongoDB)
```

**Request flow:** React component -> `api.js` -> `/api/*` (Vite proxy in dev) -> Express route -> controller -> Mongoose model -> MongoDB Atlas. Errors from any layer reach the central handler in `app.js`, which maps Mongoose `ValidationError` and `CastError` to HTTP 400, unknown routes to 404, and anything else to 500.

**Design decisions**
- Routes only map URLs to controllers; controllers hold the logic; the model owns validation, so rules live in one place.
- Async handlers are wrapped so rejected promises reach the error middleware instead of crashing the server.
- The summary uses a MongoDB aggregation (`$group`) rather than computing totals in the browser.
- Secrets live in `server/.env`, which is git-ignored; `.env.example` documents the variables.
