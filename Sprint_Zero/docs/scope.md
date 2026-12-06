# Sprint Zero — Scope

## Reference

- **Company URL:** https://twenty.com
- **Repo URL:** not provided

## Product

**CareerQuest** — a job-application tracker shaped as a "quest board" for students and freshers. It is not a CRM. Twenty is used as a reference only for its pipeline-board (kanban stage columns) pattern.

## Build configuration

- **Project type:** web-app
- **Stack profile:** node-react
- **Data layer:** supabase

A React+Vite UI talking to an Express API, with data in hosted Supabase Postgres and sign-in handled by Supabase Auth (needs a Supabase project and a `.env`).

## Build level

**MVP**

Real Supabase auth and real persisted data, with the one core loop below working end-to-end and nothing beyond it.

## Core loop

A signed-in job seeker adds a job application (company, role, optional job link), which lands in the Applied column of their board, then moves it to another stage via a stage dropdown. The six stages are Wishlist, Applied, Screening, Interview, Offer, Rejected. The change is saved and is still there after logging out and back in, and each user sees only their own applications.

## Demo data

- Primary demo user: `kiran@demo.app` / `demo1234`, with about 15 applications at real-sounding companies (Razorpay, Swiggy, Zoho, Freshworks, Atlassian, Zerodha and similar) spread across all six stages, including exactly 2 Rejected and 1 Offer.
- A second demo user with 5 applications, used to prove per-user isolation.

## Excludes

- Everything CRM in Twenty: companies, people, contacts, opportunities, custom objects and fields, workflows, email and calendar sync, imports, API keys, workspaces and members
- XP, levels, streaks, badges and any gamification
- Stage checklists
- Notes, salary, dates and attachments on applications
- Editing or deleting applications
- Drag and drop (a stage dropdown is enough)
- Search, filters, sorting and pagination
- Stats, charts and dashboards
- Reminders and notifications
- Resumes
- AI features
- Password reset, email verification, OAuth and 2FA
- Profile and settings
- Teams and sharing
- Dark mode and mobile layouts
- Deployment

## Assumptions made during scoping

- [ASSUMED] The second demo user's credentials are `arjun@demo.app` / `demo1234` (the user did not name them).
- [ASSUMED] "Quest board" is only a naming and framing choice; since gamification is excluded, the board is a plain six-column stage board.
- [ASSUMED] Signup is in scope (the MVP auth dance needs it), but with email confirmation disabled so a new user is signed in at once.
