# CareerQuest — PRD

_Built with Sprint Zero. Reference: Twenty. Level: MVP._

## 1. Problem statement

Students and freshers applying for their first jobs often send dozens of applications at once and lose track of them. They keep notes in spreadsheets, chat messages and memory, so they forget which companies have moved them to a screening or interview and which ones went quiet. They need one simple place to see every application and where each one stands.

This matters now because campus and off-campus hiring seasons are short and crowded. A fresher who misses an interview follow-up because the application got lost costs themselves a real opportunity.

## 2. Goals

1. Enable a job seeker to add a new application (company, role, optional link) in under 30 seconds.
2. Enable a job seeker to move an application to a different stage in one action, in under 5 seconds.
3. Enable a job seeker to see all of their applications grouped by stage on one board, on one screen, as soon as they sign in.
4. Make sure every saved change is still there after the user logs out and back in, with zero data shown to the wrong user.

## 3. Non-goals

This build will not include any of the following.

- CRM features from Twenty: companies, people, contacts, opportunities, custom objects and fields, workflows, email and calendar sync, imports, API keys, workspaces and members.
- XP, levels, streaks, badges or any other gamification. "Quest board" is the name only.
- Stage checklists.
- Notes, salary, dates or attachments on an application.
- Editing or deleting an application after it is created.
- Drag and drop. A stage dropdown on each card moves it.
- Search, filters, sorting or pagination.
- Stats, charts or dashboards.
- Reminders or notifications.
- Resumes.
- AI features.
- Password reset, email verification, social sign-in or two-factor authentication.
- Profile or settings pages.
- Teams or sharing.
- Dark mode or mobile layouts.
- Deployment. The app runs locally for the demo.

## 4. Users & use cases

Kiran is a final-year engineering student in the middle of placement season. Over two weeks she has applied to fifteen companies, including Razorpay, Swiggy, Zoho and Atlassian. When Freshworks emails her about a screening call, she opens CareerQuest, finds the Freshworks card in the Applied column, and moves it to Screening. At a glance she can see she has two interviews coming up and one offer in hand.

Arjun graduated last year and is applying off-campus. He finds a promising role on a company careers page, opens CareerQuest, and adds it with the company name, the role and the job link. It lands in Applied straight away. A week later he gets a rejection and moves the card to Rejected so his board reflects reality.

Both of them use their own accounts on a shared laptop at a college library. When Kiran logs out and Arjun logs in, Arjun sees only his five applications and none of Kiran's.

## 5. User stories

### Must-have

- **US-1** As a new user, I want to sign up with email and password so that I can access the product.
- **US-2** As a returning user, I want to log in so that I can see my own data.
- **US-3** As a signed-in user, I want my session to persist across reloads so that I don't have to log in every time.
- **US-4** As a signed-in user, I want to log out so that my session ends.
- **US-5** As a job seeker, I want to see my applications on a board with six stage columns (Wishlist, Applied, Screening, Interview, Offer, Rejected) so that I can see where everything stands.
- **US-6** As a job seeker, I want to add an application with a company, a role and an optional job link so that I can start tracking it, and I want it to land in Applied.
- **US-7** As a job seeker, I want to move an application to another stage so that my board reflects what has happened.
- **US-8** As a job seeker, I want to see only my own applications so that my job search stays private.

### Should-have

- **US-9** As a job seeker, I want to open the job link from a card so that I can go back to the posting.
- **US-10** As a job seeker, I want each column to show how many applications it holds so that I can see my pipeline at a glance.
- **US-11** As a new user with no applications, I want a friendly empty board with a clear way to add my first one so that I know what to do.

### Nice-to-have

- **US-12** As a job seeker, I want to drag cards between columns so that moving feels quicker. (Out of scope: the dropdown replaces this.)
- **US-13** As a job seeker, I want to add notes and dates to an application so that I remember interview details. (Out of scope.)
- **US-14** As a job seeker, I want to edit or delete an application so that I can fix mistakes. (Out of scope.)
- **US-15** As a job seeker, I want stats on how many applications reach each stage so that I can see my conversion. (Out of scope.)

## 6. Acceptance criteria

**US-1 Sign up**
- Given I am on the signup page, when I enter a new email and a password of at least 6 characters and submit, then my account is created, I am signed in immediately, and I land on my board.
- Given my board is new, then all six columns are shown and they are empty.

**US-2 Log in**
- Given I have an account, when I enter my correct email and password on the login page, then I land on my board and see my saved applications.
- Given I enter a wrong password, then I stay on the login page and see a message saying the email or password is incorrect.

**US-3 Session persists**
- Given I am signed in and on my board, when I reload the page, then I am still signed in and my board is shown again without a login prompt.

**US-4 Log out**
- Given I am signed in, when I click Log out, then I am returned to the login page.
- Given I have logged out, when I try to open the board address directly, then I am sent to the login page and see no application data.

**US-5 Board**
- Given I am signed in, when the board loads, then I see six columns in this order: Wishlist, Applied, Screening, Interview, Offer, Rejected.
- Given I have saved applications, then each one appears as a card in the column for its current stage, showing the company and the role.

**US-6 Add application**
- Given I am on my board, when I open the add form, enter a company and a role (the job link is optional), and submit, then a new card appears in the Applied column without a full page reload.
- Given I leave the company or the role blank, then the form does not submit.
- Given I have added an application, when I log out and log back in, then it is still in the Applied column.

**US-7 Move stage**
- Given a card is in any column, when I choose a different stage from its stage dropdown, then the card moves to that column straight away.
- Given I have moved a card, when I reload the page, or log out and back in, then the card is still in the new column.

**US-8 Privacy**
- Given two users each have their own applications, when either one is signed in, then the board shows only their own applications.
- Given a request reaches the server without a valid session, then the server refuses it and returns no application data.

## 7. Risks & assumptions

**Risks**
- The build depends on a live Supabase project. If the credentials in `.env` are wrong or the project is paused (free projects pause after inactivity), sign-in and data loading fail.
- If "Confirm email" is left on in Supabase Auth, new signups are not signed in automatically and the signup flow breaks. The seed script must create the demo users already confirmed.
- The Supabase free tier rate-limits auth requests. Repeated QA signup runs could hit the limit.
- Per-user privacy depends on the server always filtering by the signed-in user. A missed filter would leak data, so the build should also enable row-level security as a backstop.

**Assumptions**
- [ASSUMPTION] New applications always start in Applied. Users can still move them to Wishlist afterwards.
- [ASSUMPTION] The six stages are fixed and cannot be renamed, added or removed.
- [ASSUMPTION] The second demo user is `arjun@demo.app` with password `demo1234`.
- [ASSUMPTION] Within a column, cards are listed newest first. This is a fixed display order, not a sorting feature.

## 8. Open questions

- Should the job link be checked to make sure it looks like a web address, or stored exactly as typed? (For MVP: stored as typed, and shown as a link only when it starts with http.)

## 9. Success metrics

- **Leading:** a new user adds their first application within 2 minutes of signing up.
- **Leading:** the demo user can move a card and see it persist across a logout and login with no errors.
- **Lagging:** active users update the stage of at least one application per week during hiring season.
- **Lagging:** zero reports of one user seeing another user's applications.
