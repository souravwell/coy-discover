# Coy Discover

A full-stack profile discovery application built with React, Node.js, Express, and SQLite. Browse sample profiles, like or pass, and see a match only when the like is mutual.

## Features

- Discover feed with 30 seeded fictional profiles.
- Like and pass profiles using buttons or horizontal swipe gestures.
- Animated swipe feedback and responsive layouts for desktop and mobile.
- Swiped profiles are removed from the feed and are not shown again.
- Duplicate swipes are rejected by the API.
- Mutual matches are saved and displayed in the Matches tab.
- Match data and swipe history persist in a local SQLite database.
- The feed API does not expose the private `liked_user` field.

## Tech stack

**Frontend:** React 19, Vite, Lucide React  
**Backend:** Node.js, Express 5, better-sqlite3  
**Database:** SQLite

## Project structure

```text
coy-discover/
├── client/
│   ├── public/
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       └── main.jsx
├── server/
│   ├── data/
│   │   └── profiles.js
│   ├── database/
│   │   ├── db.js
│   │   └── seed.js
│   ├── routes/
│   │   ├── feed.js
│   │   ├── matches.js
│   │   └── swipe.js
│   └── server.js
└── .gitignore
```

## Run locally

### Prerequisites

- Node.js and npm
- Git (optional, for cloning the repository)

### 1. Clone the repository

```bash
git clone https://github.com/souravwell/coy-discover.git
cd coy-discover
```

### 2. Install and start the backend

Open a terminal in the project root and run:

```bash
cd server
npm install
npm run dev
```

The API starts at [http://localhost:5000](http://localhost:5000).

The SQLite database is created automatically and the sample profiles are seeded on the first server start.

### 3. Install and start the frontend

Open a second terminal from the project root and run:

```bash
cd client
npm install
npm run dev
```

Open the Vite URL shown in the terminal, normally [http://localhost:5173](http://localhost:5173).

Keep both terminals running while using the application.

## API reference

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Health check |
| GET | `/feed` | Get profiles that have not been swiped |
| POST | `/swipe` | Like or pass a profile |
| GET | `/matches` | Get mutual matches |

### Submit a swipe

Request:

```http
POST /swipe
Content-Type: application/json
```

```json
{
  "profileId": 1,
  "action": "like"
}
```

Use `"like"` or `"pass"` for `action`.

The response includes `matched: true` and match details only when the profile has also liked the current user. A repeated swipe returns HTTP `409 Conflict`.

## Database and sample data

The backend uses SQLite. The database file is created locally under `server/database/` when the backend starts. It is intentionally excluded from Git so each local installation gets its own database and seeded sample data.

The included profiles are fictional demonstration data. This project is a prototype and does not include production authentication, real user accounts, or a deployed hosted database.

## Build the frontend

From the `client/` directory:

```bash
npm run build
```

Vite writes the production build to `client/dist/`.

## Notes

- The frontend currently calls the local API at `http://localhost:5000` (configured in `client/src/App.jsx`).
- For deployment, configure the frontend API endpoint for your hosted backend and use a persistent database appropriate for the hosting environment.

---

Built by [Sourav Kumar](https://github.com/souravwell).
