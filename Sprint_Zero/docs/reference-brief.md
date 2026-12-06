# Reference brief — Twenty

**Company URL:** https://twenty.com
**Repo URL:** not provided
**Language(s):** n/a

> Scope note: CareerQuest borrows only Twenty's pipeline-board pattern (stage columns, records as cards, moving a record between stages). Everything else below is inventoried so the decisions document can cut it explicitly.

---

## What it does

Twenty is an open-source CRM, positioned as an alternative to Salesforce, that teams can self-host for free or use as a paid cloud service. It stores companies, people, opportunities (deals), tasks and notes, and lets teams reshape that data model with custom objects, fields and views. Sales and go-to-market teams use it to track relationships and move deals through a pipeline. Technical teams use it as a base for building their own CRM and internal apps in code.

## Core user flow

This is the pipeline flow that CareerQuest adapts.

1. The user signs in to their workspace and opens the Opportunities object.
2. They switch to the Kanban view, where each column is a stage (defaults: Prospecting, Qualification, Proposal, Negotiation, Closed) and each card is one opportunity.
3. They create a new record, which appears as a card in a stage column.
4. As the deal progresses, they move the card to the next stage, by drag and drop in Twenty. The stage is a select field on the record, so changing it moves the card.
5. The change is saved immediately and is visible the next time anyone opens the board.

## How it works (high level)

- Every record type is an "object" with fields. A board view is a kanban layout grouped by one select field, such as stage.
- The stage options are the values of that select field, so stages can be added, renamed or removed without code.
- It is a multi-user workspace with member roles. The paid tiers add field-level and row-level permissions.
- Data is reachable through REST and GraphQL APIs, webhooks and an MCP server, and changes update in real time.

## Feature inventory

| Feature | What it does |
|---------|--------------|
| Kanban / pipeline board | Records shown as cards in stage columns, one column per select-field value |
| Move record between stages | Drag a card to another column; this updates the stage field |
| Create record from board | Add a new card directly into a column |
| Table view | Spreadsheet-style list of records |
| Calendar view | Records laid out by a date field |
| Multiple views / pipelines | Save several filtered views of one object |
| Companies, People, Opportunities | Standard CRM objects with relations between them |
| Tasks and notes | Rich-text notes and tasks linked to records |
| Custom objects and fields | Extend the data model from Settings or in code |
| Filtering, sorting, search | Narrow and order records; a quick-search command menu (Cmd+K) |
| Bulk actions | Select many records to export, delete or email |
| CSV import / export | Bring data in and out in bulk |
| Email and calendar sync | Google/Microsoft mail and meetings logged against contacts automatically |
| Workflows and automation | No-code and agentic workflows triggered by record events |
| AI chat and agents | Built-in assistant, AI skills, and an MCP server for external AI tools |
| Dashboards | Charts and summaries over CRM data |
| Workspaces and members | Shared team workspace with invites and member management |
| Roles and permissions | Admin/member on Pro; custom roles, field and row permissions on higher tiers |
| Authentication | Email/password, Google/Microsoft sign-in, SSO (SAML/OIDC), 2FA |
| Audit and change logs | Record history and workspace audit logs |
| REST / GraphQL API, webhooks | Programmatic access and integrations |
| API keys | Tokens for programmatic access |
| Apps framework and marketplace | Build and install apps with custom objects, logic and UI |
| Real-time updates | Changes appear live for all members |
| Localisation and theming | 30+ languages, dark mode |
| Self-hosting | Docker-based self-hosted deployment |

## Data model (if repo provided)

Not provided. From the product docs: a workspace contains objects (Company, Person, Opportunity, Task, Note, plus custom objects). An Opportunity has a stage select field and belongs to a company and a point-of-contact person.

## Key files and folders (if repo provided)

Not provided.

## Who it's for

The person setting it up is a sales operations lead or a technical team that wants a customisable, self-hostable CRM. The end users are salespeople and go-to-market staff who track contacts and push deals through a pipeline every day.

## Things worth flagging

- The board is not a separate feature. It is a view over a single select field, which maps cleanly onto CareerQuest's one `stage` column with six fixed values.
- Twenty moves cards with drag and drop. CareerQuest replaces this with a stage dropdown on each card, which is simpler to build and simpler for QA to drive.
- Twenty is built for multi-user shared workspaces. CareerQuest is single-user per account and must make sure each user sees only their own rows; with Supabase this means filtering by the user's id (row-level security is a sensible backstop).
- Twenty includes heavy AI features (an assistant, agents, an MCP server). None of them are in CareerQuest's scope.
- The core of Twenty is licensed under AGPL. CareerQuest copies no code, only the board pattern, so the licence does not apply.
