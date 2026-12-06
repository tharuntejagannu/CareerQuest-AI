# User stories

_Level: MVP. Expanded from `docs/prd.md`._

UI anchors used below, so the frontend builds them and QA can find them:

- Pages: `/signup`, `/login`, and the board at `/`.
- Form fields are labelled **Email**, **Password**, **Company**, **Role** and **Job link**.
- Buttons are labelled **Sign up**, **Log in**, **Log out** and **Add application**. The add form's submit button is labelled **Save**.
- Each board column is a section with `data-testid="column-<stage>"`, where `<stage>` is lowercase (`wishlist`, `applied`, `screening`, `interview`, `offer`, `rejected`). Its heading shows the stage name and a count, for example "Applied (4)".
- Each card has `data-testid="card"` and contains the company, the role, and a dropdown labelled **Stage**.

## Must-have

### Story 1 — Sign up

**Story:** As a new user, I want to sign up with email and password so that I can access the product.

**Acceptance criteria:**

- Given I am on `/signup`, when I fill **Email** with a new address and **Password** with at least 6 characters and click **Sign up**, then I am redirected to `/` and the six board columns are visible.
- Given I have just signed up, then every column heading shows a count of 0.
- Given I am on `/signup`, when I use an email that is already registered, then I stay on `/signup` and an error message is visible.
- Given I am on `/signup`, then a link to `/login` is visible.

**Priority:** Must-have
**Effort:** Small

### Story 2 — Log in

**Story:** As a returning user, I want to log in so that I can see my own data.

**Acceptance criteria:**

- Given I am on `/login`, when I enter `kiran@demo.app` and `demo1234` and click **Log in**, then I am redirected to `/` and cards appear on the board.
- Given I am on `/login`, when I enter a wrong password and click **Log in**, then I stay on `/login` and the text "Invalid email or password" is visible.
- Given I am on `/login`, then a link to `/signup` is visible.

**Priority:** Must-have
**Effort:** Small

### Story 3 — Session persists across reload

**Story:** As a signed-in user, I want my session to persist across reloads so that I don't have to log in every time.

**Acceptance criteria:**

- Given I am signed in and on `/`, when I reload the page, then I am still on `/` and the board shows my cards without a login form.
- Given I am signed in, when I open `/login` directly, then I am redirected to `/`.

**Priority:** Must-have
**Effort:** Small

### Story 4 — Log out

**Story:** As a signed-in user, I want to log out so that my session ends.

**Acceptance criteria:**

- Given I am signed in, when I click **Log out**, then I am redirected to `/login`.
- Given I have logged out, when I open `/` directly, then I am redirected to `/login` and no cards are visible.
- Given I have logged out, when the applications API is called without a session, then it responds with 401.

**Priority:** Must-have
**Effort:** Small

### Story 5 — See my board

**Story:** As a job seeker, I want to see my applications on a board with six stage columns so that I can see where everything stands.

**Acceptance criteria:**

- Given I am signed in, when `/` loads, then six columns are visible in this order: Wishlist, Applied, Screening, Interview, Offer, Rejected.
- Given I am signed in as `kiran@demo.app`, then 15 cards are shown in total, with every column holding at least one card, the Rejected column holding exactly 2, and the Offer column holding exactly 1.
- Given a card is shown, then it displays the company name and the role.
- Given a column holds several cards, then the most recently added card is at the top.

**Priority:** Must-have
**Effort:** Medium

### Story 6 — Add an application

**Story:** As a job seeker, I want to add an application with a company, a role and an optional job link so that I can start tracking it, and I want it to land in Applied.

**Acceptance criteria:**

- Given I am on `/`, when I click **Add application**, then a form with **Company**, **Role** and **Job link** fields and a **Save** button is visible.
- Given the form is open, when I fill **Company** with "Razorpay" and **Role** with "Backend Intern" and click **Save**, then the form closes and a card showing "Razorpay" and "Backend Intern" appears at the top of `column-applied`, and the Applied count goes up by 1, without a full page reload.
- Given the form is open, when **Company** or **Role** is empty and I click **Save**, then no card is created and the form stays open.
- Given I have added an application, when I click **Log out** and log back in, then the card is still in `column-applied`.

**Priority:** Must-have
**Effort:** Medium

### Story 7 — Move an application to another stage

**Story:** As a job seeker, I want to move an application to another stage so that my board reflects what has happened.

**Acceptance criteria:**

- Given a card is in `column-applied`, when I choose "Interview" in its **Stage** dropdown, then the card disappears from `column-applied` and appears in `column-interview`, and both column counts update.
- Given I have moved a card, when I reload the page, then the card is still in `column-interview`.
- Given I have moved a card, when I log out and log back in, then the card is still in `column-interview`.
- Given a card's **Stage** dropdown, then it lists exactly the six stages, with the card's current stage selected.

**Priority:** Must-have
**Effort:** Small

### Story 8 — Only my own applications

**Story:** As a job seeker, I want to see only my own applications so that my job search stays private.

**Acceptance criteria:**

- Given I am signed in as `arjun@demo.app`, when `/` loads, then exactly 5 cards are shown and none of Kiran's companies appear.
- Given I am signed in as a brand-new user, then 0 cards are shown.
- Given I am signed in as Arjun, when I try to change the stage of an application that belongs to Kiran by calling the API with its id, then the API responds with 404 and Kiran's application is unchanged.

**Priority:** Must-have
**Effort:** Small

## Should-have

### Story 9 — Open the job link

**Story:** As a job seeker, I want to open the job link from a card so that I can go back to the posting.

**Acceptance criteria:**

- Given a card has a job link starting with `http`, then a link labelled "View job" is visible on the card and opens the address in a new tab.
- Given a card has no job link, then no "View job" link is shown.

**Priority:** Should-have
**Effort:** Small

### Story 10 — Column counts

**Story:** As a job seeker, I want each column to show how many applications it holds so that I can see my pipeline at a glance.

**Acceptance criteria:**

- Given the board is loaded, then each column heading shows the stage name followed by its card count in brackets, for example "Offer (1)".
- Given I add or move a card, then the affected counts update straight away.

**Priority:** Should-have
**Effort:** Small

### Story 11 — Empty board

**Story:** As a new user with no applications, I want a friendly empty board with a clear way to add my first one so that I know what to do.

**Acceptance criteria:**

- Given I have no applications, when `/` loads, then the text "No applications yet" is visible along with the **Add application** button.
- Given I add my first application, then the empty-state text disappears.

**Priority:** Should-have
**Effort:** Small

## Nice-to-have

- As a job seeker, I want to drag cards between columns so that moving feels quicker.
- As a job seeker, I want to add notes and interview dates to an application so that I remember the details.
- As a job seeker, I want to edit or delete an application so that I can fix mistakes.
- As a job seeker, I want simple stats on how far my applications get so that I can see where I drop off.

## Edge cases to discuss

- A user adds the same company and role twice. For MVP both are saved; there is no duplicate check.
- Very long company or role names. The card should wrap the text rather than break the layout. The API caps each field at 200 characters.
- A job link that is not a web address, such as "careers page". It is saved as typed but shown without a "View job" link.
- The session expires while the board is open. The next action gets a 401, and the app should send the user to `/login`.
- Two browser tabs for the same user. A change made in one tab appears in the other only after a reload, which is acceptable at MVP.

## Questions for the team

1. Should new applications ever start somewhere other than Applied (for example, adding straight to Wishlist)? For MVP they always start in Applied and can be moved afterwards.
2. Is "Confirm email" turned off in the Supabase project? If not, signup will not sign users in automatically.
