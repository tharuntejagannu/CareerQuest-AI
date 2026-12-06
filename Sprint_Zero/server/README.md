# CareerQuest API

Express API for CareerQuest, backed by Supabase Postgres and Supabase Auth. Runs on **http://localhost:3001**.

## Setup

1. Create a Supabase project. Under Authentication -> Sign In / Providers, keep Email enabled and turn **Confirm email** off.
2. Fill in the four keys in the project-root `.env` (copy `.env.example`). The server reads it from there, so there's no need to copy it into `server/`.
   - `SUPABASE_URL`: the project API URL, `https://<project-ref>.supabase.co`. Don't use the dashboard link.
   - `SUPABASE_PUBLISHABLE_KEY` and `SUPABASE_SECRET_KEY`: from Settings -> API Keys.
   - `DATABASE_URL`: from Settings -> Database -> Connection string -> URI, in Session mode on port 5432.
3. Install, seed and start:

```bash
cd server
npm install
node seed.js     # creates the table and RLS policies, then the demo users and data
node index.js    # http://localhost:3001
```

The seed can safely run more than once. It prints the demo logins:

- `kiran@demo.app` / `demo1234` has 15 applications across all six stages.
- `arjun@demo.app` / `demo1234` has 5 applications, which shows that each user sees only their own.

## Endpoints

| Method | Path | Notes |
|--------|------|-------|
| GET | `/api/health` | Public. Returns `{ "status": "ok" }`. |
| GET | `/api/applications` | Lists your applications, newest first. |
| GET | `/api/applications/:id` | Returns one of your applications, or 404. |
| POST | `/api/applications` | Takes `{ company, role, job_link? }`. The application always starts in `applied`. |
| PATCH | `/api/applications/:id` | Takes `{ stage }`, which must be one of the six stages. |

Every endpoint except health needs `Authorization: Bearer <Supabase access token>`. See `docs/api-contract.md` for the full contract.

## Files

- `index.js` is the Express app (CORS for http://localhost:5173, JSON 404 and 500 handlers).
- `routes/applications.js` holds the four application endpoints.
- `middleware/auth.js` verifies tokens through the project JWKS (RS256/ES256) and falls back to `supabase.auth.getUser` when that's needed.
- `lib/supabase.js` sets up the clients. The routes use the publishable key plus your own token, so row-level security applies. Only `seed.js` uses the secret key.
- `migrate.js` and `migrations/001_init.sql` create the table, the stage check and the RLS policies.
- `seed.js` holds the demo users and data.
