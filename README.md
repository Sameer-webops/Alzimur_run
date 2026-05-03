# alzimer_run

This repository contains a full-stack app (backend + frontend). These instructions explain how to run the project locally on Windows.

## Prerequisites

- Node.js (v18+ recommended) and `npm`
- PostgreSQL running locally (or update the DB config to point to a remote instance)
- (Optional) A Gmail account and app password if you want OTP email delivery

## Quick start (recommended)

Open two terminals (one for the backend, one for the frontend).

Backend:

```bash
cd backend
npm install
# Edit DB / secrets as described below
npm run dev
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

After both are running:
- Backend GraphQL (Apollo) will be available at http://localhost:4000
- Frontend (Vite) typically runs at http://localhost:5173

## What to configure before running

The project contains some hard-coded values for convenience during development. For a safe local setup, replace these with your own values before running the app.

- Database connection:
  - Edit [backend/src/config/data-source.ts](backend/src/config/data-source.ts) and update `host`, `port`, `username`, `password`, and `database` to match your PostgreSQL instance.
  - The helper [backend/src/config/createDatabase.ts](backend/src/config/createDatabase.ts) will try to create the `alzimer_db` database if it does not exist, but it uses the same credentials — ensure the `user` you set has permission to create databases or create `alzimer_db` manually.

- JWT secret:
  - Replace the placeholder secret in [backend/src/utils/jwt.ts](backend/src/utils/jwt.ts) (`MY_SECRET_KEY`) with a secure secret. Do not commit secrets to source control.

- Email (OTP):
  - The project uses Gmail via nodemailer in [backend/src/utils/sendEmail.ts](backend/src/utils/sendEmail.ts). Replace the `user` and `pass` values with your Gmail address and an app-specific password (recommended) or other SMTP credentials.
  - Gmail regular account passwords may not work; use an app password and enable the appropriate account settings.

## Scripts

- Backend
  - `npm run dev` — starts the backend in development using `ts-node-dev` (auto-reload)

- Frontend (Vite)
  - `npm run dev` — starts the frontend dev server
  - `npm run build` — build for production
  - `npm run preview` — preview production build

## Notes & troubleshooting

- If the backend fails to connect to the database, verify PostgreSQL is running and the credentials in `data-source.ts` are correct.
- If database creation fails due to permissions, create the `alzimer_db` database manually using a superuser and then run the backend.
- If emails are not sent, double-check SMTP credentials and network/firewall rules.
- Change any hard-coded secrets to environment variables or a `.env` loader before deploying to production.

## Useful file locations

- Backend entry: `backend/src/index.ts`
- Backend DB config: [backend/src/config/data-source.ts](backend/src/config/data-source.ts)
- JWT utils: [backend/src/utils/jwt.ts](backend/src/utils/jwt.ts)
- Email helper: [backend/src/utils/sendEmail.ts](backend/src/utils/sendEmail.ts)
- Frontend entry: `frontend/src/main.jsx`

## License & safety

This repo contains example credentials and secrets for local development only. Replace them with secure values and never commit real credentials.

---

If you want, I can:
- update the backend to read secrets from environment variables, or
- create a `.env.example` file listing the recommended variables.

Tell me which option you prefer and I’ll implement it.
