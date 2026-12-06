# CareerQuest 🎯
*Job hunting, organized like a quest.*

## The problem
Students and freshers apply to dozens of jobs at once. Applications get lost in spreadsheets and inboxes, follow-ups are missed, and motivation drops. CareerQuest gives every application a place on one board, so you always know where each one stands.

## What it does (Sprint 0 MVP)
- Sign up, log in and log out with real accounts.
- Add a job application: company, role and an optional job link.
- See it as a card on your **quest board**, with six stages: Wishlist → Applied → Screening → Interview → Offer → Rejected.
- Move it between stages. Every change is saved and is still there next time you log in.
- Your board is private. Each user sees only their own applications.

**Core loop:** add an application, move it through stages and find it where you left it.

## How I built it
1. **Chose the product.** I compared several ideas, including a skill-swap app, a flatmate organizer and a trip planner. I picked CareerQuest because it has the clearest first loop, it's useful to people like me right now, and it can grow over many sprints.
2. **Picked a reference.** [Twenty](https://twenty.com), an open-source CRM, for its pipeline board pattern only. No code was taken from it.
3. **Scoped it.** MVP level, one core loop and a long excludes list. Every cut is recorded in `docs/decisions.md`.
4. **Chose Supabase over local SQLite** so the app has real hosted Postgres and real auth, and can become a real product later.
5. **Reviewed the six specs** (scope, reference brief, PRD, decisions, user stories and API contract) before any code was written.
6. **Ran the agent team.** Using the Sprint Zero kit, a tech lead briefed the build, backend and frontend engineers built in parallel against the API contract, and a QA engineer tested the live app in a real browser.
7. **Verified it myself** by running the core loop by hand with the demo accounts.

## Tools and stack
| Part | Technology |
|------|------------|
| Frontend | React 18 + Vite |
| Backend | Express (Node.js) |
| Database | Supabase Postgres with row-level security |
| Auth | Supabase Auth (email and password) |
| Build process | Claude Code + Sprint Zero kit (4 sub-agents) |
| Testing | Playwright browser QA and an API integration test suite |

**How a request flows:** the browser signs in with Supabase and sends its token to the Express API. The API verifies it and only reads or writes that user's rows. Row-level security in Postgres enforces the same rule as a second line of defence.

## Scope: what's intentionally left out
Editing and deleting applications, drag and drop (a stage dropdown is used instead), notes, dates and salary, search and filters, stats, reminders, gamification, password reset, social login, mobile layouts and deployment. A working 80% beats a broken 100%.

## Roadmap
| Sprint | Adds |
|--------|------|
| 1 | Application details, notes, filters and stage prep checklists |
| 2 | The game layer: XP, levels, streaks and badges |
| 3 | Stats dashboard and follow-up reminders |
| 4 | Resume vault and an AI mock interviewer |
| Final | Polish, dark mode, deployment and a shareable "season recap" |

## Run it locally
*(Keep your existing Supabase setup, .env, seed, start and demo-account sections here unchanged. They're already clear.)*

## Credits
Built with [Sprint Zero](Sprint_Zero/README.md) by Yousuf Alvi (MIT). Reference pattern from Twenty.