# Felege Mihret Backend

Node.js + Express backend workspace for the **Felege Mihret Sunday School** portal.

## Folder Layout

```text
backend/
├── src/
│   ├── config/       # Environment & database setup (db.js)
│   ├── controllers/  # Request handlers (ready for feature endpoints)
│   ├── middleware/   # Auth & error handling middleware
│   ├── models/       # Database models & schemas
│   ├── routes/       # Express route definitions (index.js)
│   ├── app.js        # Express app configuration
│   └── server.js     # HTTP server entry point
├── .env.example
└── package.json
```

## Scripts

```bash
npm run dev    # Start server with Node file watcher
npm start      # Start server normally
```
