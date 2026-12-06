# CareerQuest

A job-application tracker for students and freshers, laid out as a "quest board". You add each application you send out, with the company, the role and an optional job link, and move it across six stages as it progresses: Wishlist, Applied, Screening, Interview, Offer, Rejected. Your board is private to your account, and every change is saved.

This repository is an MVP. It does one loop well (sign in, add an application, move it between stages, and find it where you left it next time) and deliberately leaves everything else out.

## How it was built

CareerQuest was generated with [Sprint Zero](Sprint_Zero/README.md), a Claude Code kit that turns a reference product and a few scoping answers into a spec set and a working app. The reference was [Twenty](https://twenty.com), an open-source CRM, used only for its pipeline-board pattern (records as cards in stage columns). No code was taken from Twenty.

The full spec set lives in [Sprint_Zero/docs/](Sprint_Zero/docs/), and it is the best place to understand the product's intent:

- [scope.md](Sprint_Zero/docs/scope.md): the build level, the core loop and everything excluded
- [prd.md](Sprint_Zero/docs/prd.md): the problem, goals, users and acceptance criteria
- [user-stories.md](Sprint_Zero/docs/user-stories.md): stories with testable acceptance criteria
- [api-contract.md](Sprint_Zero/docs/api-contract.md): every endpoint, request and response
- [decisions.md](Sprint_Zero/docs/decisions.md): what was cut from the reference, and why
- [reference-brief.md](Sprint_Zero/docs/reference-brief.md): research notes on Twenty

## Stack

| Part | Technology | Location | Port |
|------|------------|----------|------|
| Frontend | React 18 + Vite, plain JavaScript | [Sprint_Zero/client/](Sprint_Zero/client/) | 5173 |
| Backend | Express, plain JavaScript | [Sprint_Zero/server/](Sprint_Zero/server/) | 3001 |
| Database | Supabase Postgres, with row-level security | created by `server/migrate.js` | hosted |
| Auth | Supabase Auth (email and password) | browser SDK, tokens verified by the API | hosted |

The browser signs in with Supabase and sends its access token to the Express API, which verifies it and only ever reads or writes the signed-in user's rows. Row-level security in Postgres enforces the same rule as a second line of defence.

## Running it locally

You need Node.js 18 or newer and a free [Supabase](https://supabase.com) project.

### 1. Set up Supabase

1. Create a new Supabase project.
2. Under **Authentication → Sign In / Providers → Email**, keep Email enabled and turn **Confirm email** off, then save. The app expects a new signup to be signed in straight away.

### 2. Add your keys

Copy `Sprint_Zero/.env.example` to `Sprint_Zero/.env` and fill in four values:

| Key | Where to find it |
|-----|------------------|
| `SUPABASE_URL` | The project API URL, `https://<project-ref>.supabase.co`. Not the dashboard link. |
| `SUPABASE_PUBLISHABLE_KEY` | Project Settings → API Keys |
| `SUPABASE_SECRET_KEY` | Project Settings → API Keys (server only, never share it) |
| `DATABASE_URL` | Settings → Database → Connection string → URI, Session mode, port 5432 |

Then copy `Sprint_Zero/client/.env.example` to `Sprint_Zero/client/.env` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` to the same URL and publishable key. Only these two browser-safe values go in the client file.

Both `.env` files are gitignored.

### 3. Create the database and demo data

```bash
cd Sprint_Zero/server
npm install
node seed.js
```

The seed creates the `applications` table and its security policies, then two demo accounts. It is safe to run again; it resets the demo data each time.

### 4. Start the app

In one terminal:

```bash
cd Sprint_Zero/server
node index.js
```

In a second terminal:

```bash
cd Sprint_Zero/client
npm install
npm run dev
```

Open http://localhost:5173.

### Demo accounts

| Email | Password | What you'll see |
|-------|----------|-----------------|
| `kiran@demo.app` | `demo1234` | 15 applications at companies like Razorpay, Swiggy, Zoho and Atlassian, across all six stages |
| `arjun@demo.app` | `demo1234` | 5 different applications, which shows that each user sees only their own board |

You can also sign up with any email address to start from an empty board.

## Testing

The API has an integration test suite that runs against your Supabase project. With the backend running:

```bash
cd Sprint_Zero/server
node tests/integration.test.js
node seed.js   # the tests add records, so reset the demo data afterwards
```

It covers authentication (401 without a valid token), listing, creating and moving applications, input validation, and isolation between users. The browser flows (signup, login, logout, the core loop) were checked end to end with Playwright during the Sprint Zero QA phase.

## What's intentionally not here

To keep the MVP focused, the following are out of scope: editing or deleting applications, drag and drop (a stage dropdown is used instead), notes, dates and salary, search and filters, stats and dashboards, reminders, any gamification (XP, levels, badges), password reset and social sign-in, mobile layouts and deployment. [decisions.md](Sprint_Zero/docs/decisions.md) explains each cut and ranks what would be worth adding next.

## Repository layout

```
CareerQuest-AI/
└── Sprint_Zero/
    ├── docs/       the CareerQuest spec set
    ├── server/     Express API, migration, seed and tests
    ├── client/     React + Vite frontend
    ├── .claude/    Sprint Zero's commands and sub-agents
    ├── presenter/  Sprint Zero's optional demo UI
    └── examples/   Sprint Zero's own worked example (not part of CareerQuest)
```

## Credits

Sprint Zero is by Yousuf Alvi and is MIT-licensed; see [Sprint_Zero/LICENSE](Sprint_Zero/LICENSE). Its own README is at [Sprint_Zero/README.md](Sprint_Zero/README.md).
