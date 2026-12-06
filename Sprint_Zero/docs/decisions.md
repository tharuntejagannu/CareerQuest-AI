# Decisions

_Sprint Zero build compared to Twenty. Level: MVP._

## Why this document exists

CareerQuest is a personal job-application tracker for students and freshers. We studied Twenty, an open-source CRM, but borrowed only one idea from it: the pipeline board, where every record is a card sitting in a stage column. Twenty is a large platform for whole sales teams, and almost everything else in it is either irrelevant to a job seeker or too much for an MVP. Each cut below is tied to the one loop that must work: add an application, then move it to another stage, with the change saved and private to the user.

## Scope decisions

### Applications instead of CRM objects

- **Reference does:** tracks companies, people, opportunities, tasks and notes, all linked together.
- **We chose to:** have one thing, an application, with a company name, a role and an optional job link.
- **Reason:** the core loop needs only an application and its stage. The CRM objects are excluded in the scope.

### Fixed six stages

- **Reference does:** lets admins add, rename and remove pipeline stages.
- **We chose to:** use six fixed stages: Wishlist, Applied, Screening, Interview, Offer, Rejected.
- **Reason:** six stages cover a fresher's job hunt, and fixed stages keep the MVP board simple.

### Stage dropdown instead of drag and drop

- **Reference does:** moves cards between columns by dragging.
- **We chose to:** put a stage dropdown on each card. Picking a stage moves the card.
- **Reason:** drag and drop is excluded in the scope. A dropdown delivers the same loop and is reliable to test.

### One board view only

- **Reference does:** offers table, kanban and calendar views, plus saved views and multiple pipelines.
- **We chose to:** show one kanban-style board per user.
- **Reason:** the board is the core loop. The other views add no value at MVP.

### No editing or deleting

- **Reference does:** edits any field inline and deletes records, alone or in bulk.
- **We chose to:** let users only create applications and change their stage.
- **Reason:** editing and deleting are excluded in the scope. Changing the stage is the only update the loop needs.

### No notes, dates, salary or attachments

- **Reference does:** attaches notes, tasks, dates and rich fields to every record.
- **We chose to:** store only the company, the role, the job link and the stage.
- **Reason:** excluded in the scope, and none of them are needed to add and move an application.

### No custom objects or fields

- **Reference does:** lets teams extend the data model from Settings or in code.
- **We chose to:** use a fixed data model.
- **Reason:** custom objects and fields are excluded in the scope.

### No search, filters, sorting or pagination

- **Reference does:** filters, sorts and searches records, with a Cmd+K command menu.
- **We chose to:** show all of the user's applications on one board, newest first within each column.
- **Reason:** excluded in the scope. A fresher's board holds tens of cards, not thousands.

### No bulk actions, import or export

- **Reference does:** imports and exports CSV and runs bulk actions on selected records.
- **We chose to:** add applications one at a time.
- **Reason:** imports are excluded in the scope, and bulk actions are not part of the loop.

### No email or calendar sync

- **Reference does:** logs emails and meetings against contacts automatically.
- **We chose to:** leave this out.
- **Reason:** excluded in the scope.

### No workflows, reminders or notifications

- **Reference does:** runs no-code and AI-driven workflows on record changes.
- **We chose to:** leave all automation and reminders out.
- **Reason:** workflows, reminders and notifications are excluded in the scope.

### No AI features

- **Reference does:** includes an AI chat assistant, AI agents and an MCP server.
- **We chose to:** have no AI in the product.
- **Reason:** excluded in the scope. The loop is plain data entry.

### No dashboards or stats

- **Reference does:** builds dashboards and charts over CRM data.
- **We chose to:** show only a card count in each column header.
- **Reason:** stats and dashboards are excluded in the scope. A count is part of the board itself.

### Personal accounts instead of team workspaces

- **Reference does:** shares a workspace across team members, with roles and permissions.
- **We chose to:** give each user a private board that only they can see.
- **Reason:** workspaces, teams and sharing are excluded in the scope. Privacy per user is part of the core loop.

### Email and password sign-in only

- **Reference does:** supports Google and Microsoft sign-in, SSO and two-factor authentication.
- **We chose to:** support email and password only, with no email verification and no password reset.
- **Reason:** OAuth, 2FA, verification and reset are excluded in the scope. Signing in itself stays, because the loop depends on it.

### No API keys, webhooks, apps or audit logs

- **Reference does:** exposes public APIs, webhooks, an apps marketplace and audit logs.
- **We chose to:** keep the app's API private to the CareerQuest screens.
- **Reason:** API keys are excluded in the scope, and the rest serves admins and developers, not job seekers.

### No real-time updates, dark mode or translations

- **Reference does:** pushes live updates, has dark mode and supports 30+ languages.
- **We chose to:** use a desktop, light-mode, English-only board that refreshes on each action.
- **Reason:** dark mode and mobile are excluded in the scope. Live sync is not needed for a single-user board.

### Run locally, no deployment

- **Reference does:** offers a hosted cloud and Docker self-hosting.
- **We chose to:** run the app on the demoer's machine against a hosted Supabase project.
- **Reason:** deployment is excluded in the scope.

### No gamification

- **Reference does:** has no gamification.
- **We chose to:** treat "quest board" as a name only, with no XP, levels, streaks or badges.
- **Reason:** gamification is excluded in the scope, even though the name hints at it.

## Technical decisions

### Stack: node-react with the supabase data layer

- **We chose:** a React (Vite) frontend and an Express backend, plain JavaScript, with data in Supabase Postgres and sign-in through Supabase Auth.
- **Reason:** the user picked Supabase so the data lives in a real hosted database they can inspect in the Supabase dashboard. Sprint Zero ships from a small catalog of profiles so the build stays predictable.

### Privacy enforced on the server, with database rules as a backstop

- **We chose:** the Express API checks the sign-in token on every request and only reads or writes rows belonging to that user. Row-level security is also enabled on the applications table.
- **Reason:** "each user sees only their own applications" is part of the core loop, so it is protected twice.

### Stage stored as one fixed list of values

- **We chose:** each application has a single stage value that must be one of the six stages.
- **Reason:** this mirrors how Twenty builds its board (a board grouped by one select field) and keeps moving a card to a single save.

### Testing: Playwright via MCP

- **We chose:** Playwright driven by the QA sub-agent through the Playwright MCP.
- **Reason:** browser-driven tests catch the real user journey, including the signup, login and logout flow. MCP means the agent drives the browser without us wiring a test framework by hand.

### Build level: MVP

- **We chose:** MVP.
- **Reason:** the goal is to show the idea actually works: real accounts, real saved data, and one loop that holds up across logout and login. Polish such as error boundaries and loading states can wait.

## What we'd add next

1. **Edit and delete applications.** This fixes typos and removes duplicates. It is the most-asked-for gap and cheap to build.
2. **Notes and interview dates on an application.** This turns the board into the place where job seekers prepare for interviews.
3. **Drag and drop between columns.** It makes moving cards faster and more natural once the dropdown is proven.
4. **Simple stats.** For example "how many applications reached interview," to show job seekers where they drop off.
5. **Reminders to follow up.** This nudges users about applications stuck in a stage for too long.

### API queries run as the signed-in user, not with the secret key

- **We chose:** the API routes call Supabase with the publishable key plus the user's own access token, and they also filter every query by the verified user id. The secret key is used only by the seed script.
- **Reason:** row-level security then applies to every request as a second guard, and the secret key never sits in the request path.
