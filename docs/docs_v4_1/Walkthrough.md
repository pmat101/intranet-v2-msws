# Walkthrough.md, the teaching walk-through: index and study plan

| Control        | Value                                         |
| -------------- | --------------------------------------------- |
| Document       | PG/INT/IT-WLK-001                             |
| Revision       | v3.1, 21-Nov-26. Supersedes v3.0 of 20-Nov-26 |
| Owner          | IT                                            |
| Approver       | IT Head                                       |
| Classification | INTERNAL                                      |

**Changes from v3.0.** The walk-through is now nine files: this index, with the study plan and the list of lessons, and eight parts holding the lessons in bite-size numbered steps. Every lesson opens with what to know first. Reading lessons have been added before the work that depends on them: today's Azure, Entra, SharePoint, Graph and Exchange set-up and BD's code (Lessons 4 to 9), the exam draft (12), the Admin draft (26), the design module (29), the Accounts draft (34), the legacy Apps Script intranet (48) and the P13 package (56). Every phase is now written in full, 63 lessons in all, with a quiz after every second lesson and the answers at the end of each part.

## 1. How to use this walk-through

This is the teaching companion to ImplementationPlan.md. The plan says what to build and how to check it. The walk-through teaches the idea first, then has you do it in small steps, so that whoever looks after the apps later knows how each part works and where to look when something breaks.

**The files.**

| File                            | Lessons  | Phase                                | Dates                        |
| ------------------------------- | -------- | ------------------------------------ | ---------------------------- |
| `Walkthrough-1-Today.md`        | 1 to 9   | Done work; reading what exists today | Up to 27-Nov-26              |
| `Walkthrough-2-Foundation.md`   | 10 to 17 | F and P0a                            | 30-Nov-26 to 14-Dec-26       |
| `Walkthrough-3-Exam.md`         | 18 to 25 | PE and P0b                           | 15-Dec-26 to 29-Jan-27       |
| `Walkthrough-4-Assets.md`       | 26 to 31 | P5                                   | 01-Feb-27 to 05-Mar-27       |
| `Walkthrough-5-Accounts.md`     | 32 to 39 | P4, with BD's work orders            | 08-Mar-27 to 28-May-27       |
| `Walkthrough-6-BD.md`           | 40 to 47 | P2                                   | 24-May-27 to 30-Jul-27       |
| `Walkthrough-7-Intranet.md`     | 48 to 55 | P3 and P6                            | Aug-27 to Dec-27, indicative |
| `Walkthrough-8-Projects-MIS.md` | 56 to 63 | P7 and P8                            | Oct-27 to May-28, indicative |

**How each lesson is laid out.**

1. **Know first.** What you should already understand, pointing at a tier in section 2. Study it the day before.
2. **Why.** The idea behind the lesson, in plain words, with the picture to hold in mind. Taught before any command is typed.
3. **Steps.** Small numbered actions, each one thing to do or look at. Step 8.3 is the third step of Lesson 8. You do every step yourself, on your own machine and accounts. The assistant explains and drafts code; you read it, run it and commit it. The assistant never touches the systems.
4. **Check.** How we know the lesson worked, matching the Verify line in ImplementationPlan.md.
5. **Gotcha.** The one mistake that most often catches people here.
6. **Note to Memory.** Two or three lines you write in `Memory.md` under that day's date, in your own words. Writing it yourself shows it has been understood, and it is what a successor will read.

**Quizzes** come after every second lesson. Answer from memory first, then check the answers at the end of that part. A shaky answer means we go over it again before building on it.

**Pace.** About one lesson a working day for reading lessons and one every two working days for building lessons. If a lesson runs over, the next waits; the dates in Phases.md have a week of slack before each go-live.

**Where things live.** `Memory.md` and `README.md` are CONFIDENTIAL: IT's SharePoint library and the project workspace, never a repository. The walk-through is INTERNAL and lives in `perfact-platform/docs/`.

**Urgent this week, whatever lesson we are on** (step-by-step in Lessons 6 and 9):

1. Make `intranet-v2-msws` private if it is not.
2. Move `team-data.js`, `team-slider.js` and `draft-home.html` out of `app/`, and remove `workflow_dispatch:`.
3. Check Insights, Traffic and Forks for 19 and 20 November before 3 December 2026.
4. Stop the legacy BD01A page issuing P-Codes (P0.14).

## 2. What to study

You do not need everything before starting. Study each item a day or two before the lesson that needs it. Reading lessons are themselves study: they teach by looking at working code.

### 2.1 Set up the Mac once, before Lesson 5

1. Install nvm with the one-line command in its README, then `nvm install 22` and `nvm alias default 22`; `node -v` prints v22. Your Mac has Node.js 26, but the apps run on 22 in Azure, and the two should match.
2. `softwareupdate --install-rosetta --agree-to-license` (already done on 20 November 2026).
3. `brew install azure-cli`; `npm install -g @azure/static-web-apps-cli`; `brew tap azure/functions` and `brew install azure-functions-core-tools@4`.
4. VS Code, with the Azure Functions extension.
5. PowerShell for the Exchange lessons: `brew install --cask powershell`, then in `pwsh`, `Install-Module ExchangeOnlineManagement`.
6. Git identity: `git config --global user.name "<your name>"`. In each company repository, `git config user.email "<your perfactgroup.in address>"`, and add that address to your GitHub account so commits link to you.

### 2.2 What to know before each phase

| Before                                   | Know                                                                                      | Hours | Where to learn                                                                                                                                                                                                   |
| ---------------------------------------- | ----------------------------------------------------------------------------------------- | ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lessons 4 to 9: reading what exists      | Tier 1 entire; Tier 2 items 1 to 4; Tier 3 items 1 to 3; Tier 5 items 1 to 3              | 8     | MDN "Learn web development", the HTTP and JSON pages; javascript.info part 1, chapters 1 to 6 and "Promises, async/await"; Microsoft Learn "Microsoft identity platform overview" and "Microsoft Graph overview" |
| Lessons 10 and 11: clean start, BD fixes | Git beyond the basics (Tier 1 item 7); GitHub Actions and secrets (Tier 7 item 2)         | 5     | Pro Git chapters 1 to 3 and 8.3; GitHub Docs "Understanding GitHub Actions" and "Using secrets in GitHub Actions"                                                                                                |
| Lessons 12 to 17: the foundation         | Tier 2 entire; Tier 4; Tier 5 items 4 and 5; Tier 7 items 1 and 3                         | 7     | Microsoft Learn "Register an application", "Overview of Selected permissions in OneDrive and SharePoint", "Azure Static Web Apps overview", "Cost Management budgets"                                            |
| Lessons 18 to 25: the exam, BD safety    | Tier 3 item 4; Node's test runner; OData filters and paging (Tier 5 items 2 and 3, again) | 5     | Node.js documentation "Test runner"; Microsoft Learn "Paging Microsoft Graph data in your app" and "Use query parameters"                                                                                        |
| Lessons 26 to 31: Assets                 | Tier 6; Tier 7 item 4; Express and SQLite in outline (to read the draft)                  | 4     | Architecture.md sections 6 to 9 and 14; Express "Getting started" guide; GitHub Docs "Events that trigger workflows", the schedule section                                                                       |
| Lessons 32 to 39: work orders, Accounts  | Tier 8 item 1; state machines; idempotency (Tier 6 item 4, again)                         | 5     | The Accounts draft's help pages; an introduction to GST invoices and TDS from the CSO or Accounts team                                                                                                           |
| Lessons 40 to 47: BD's further work      | Content Security Policy; custom domains (Tier 7 item 3); data migration practice          | 3     | MDN "Content Security Policy"; Microsoft Learn "Custom domains in Azure Static Web Apps"                                                                                                                         |
| Lessons 48 to 55: Intranet, forms        | Google Apps Script basics (to read the legacy code); designing data as definitions        | 3     | Google "Apps Script overview" and "HTML service"; Design.md                                                                                                                                                      |
| Lessons 56 to 63: Projects, MIS          | Tier 8 item 2; working-day arithmetic; caching                                            | 4     | The COO's P13 Project Desk Guide and Technical Context; MoEFCC EIA Notification 2006 overview                                                                                                                    |

### 2.3 The eight tiers

**Tier 1, the ground.**

1. **Client and server.** The browser (client) asks; a computer elsewhere (server) answers. Every click that loads or saves data is a request and a response.
2. **HTTP.** GET reads, POST creates or acts, PATCH changes part, DELETE removes. Status codes: 200 OK, 201 created, 400 your input is wrong, 401 who are you, 403 you may not, 404 not found, 409 conflicts with the current state, 412 someone changed it since you read it, 429 slow down, 500 the server broke, 503 not available.
3. **Headers and body.** Headers carry information about the request (who you are, what format); the body carries the data.
4. **JSON.** Objects `{ }`, arrays `[ ]`, strings, numbers, true or false, null. Every API in the apps speaks it.
5. **Time.** Servers keep time in UTC as ISO 8601 text (`2026-12-07T05:30:00Z` is 11:00 in India). A deadline is a fixed moment, not "40 minutes on whatever clock the device has".
6. **DNS and HTTPS.** DNS turns `bd.perfactgroup.in` into a server address; HTTPS encrypts the conversation.
7. **Git.** A commit is a saved snapshot; a branch is a line of work; a merge joins two lines; history is permanent unless deliberately rewritten. `git archive` exports the files of one commit without history; `git revert` makes a new commit that undoes an old one; a hook is a script Git runs at a set moment, such as before each commit.

You know it when you can explain the difference between 401 and 403, and why deleting a file in Git does not remove it from history.

**Tier 2, identity and security.**

1. **Entra ID** is Microsoft's directory of people and apps. An **app registration** is an app's identity in it, with a client ID (public) and client secrets (private, like passwords).
2. **Two sign-in flows.** People sign in through the browser (the authorisation-code flow, run by MSAL). The Functions sign in as the app itself (client credentials, using the secret).
3. **Tokens.** After sign-in, Entra issues an access token: a signed JSON Web Token whose claims say who (email), for which app (audience), from whom (issuer) and until when (expiry). Anyone can read a token; only Entra can sign one.
4. **Permissions.** Delegated permissions act as the signed-in person; application permissions act as the app. `Sites.Selected` lets an app reach only the sites it is granted; `Lists.SelectedOperations.Selected` only the lists it is granted.
5. **Least privilege.** Give each identity the smallest power that does its job, so a leak opens as little as possible.
6. **The trust boundary.** Everything sent to a browser is in the user's hands. What must not be changed stays on the server.

**Tier 3, the browser.**

1. JavaScript: variables, functions, objects, arrays; `async` and `await`; `fetch`; `import` and `export`.
2. The DOM: how a script reads form fields and changes the page.
3. **The developer tools** (Option, Command and I on the Mac): Elements, Console, Sources, Network, Application.
4. HTML forms; CSS custom properties, flexbox and grid, media queries; accessibility: contrast, keyboard focus, labels, never colour alone.

**Tier 4, the server.**

1. Node.js runs JavaScript outside the browser; `process.env` holds settings.
2. Azure Functions: small pieces of code that run when a request arrives. The managed Functions inside Static Web Apps answer web requests only, and each request must finish within about 45 seconds.
3. Static Web Apps host an app's pages and run its Functions under `/api`.
4. Logs: `context.log` lines go to Application Insights, searched with KQL.

**Tier 5, the data.**

1. A SharePoint list is a table: typed columns, rows called items, indexes on the columns used for filtering.
2. Limits: single-line text holds 255 characters; filters on lists over 5,000 items need indexed columns; one Graph read returns at most 999 rows, and the rest come page by page through `@odata.nextLink`.
3. Microsoft Graph is the doorway to Microsoft 365 data: `/sites/{id}/lists/{name}/items`, filtered with OData (`$filter=fields/PCode eq 'PE27...'`). A value inside a filter must have its quotes escaped.
4. Data modelling: one key per record, relationships by key, one to many, money as whole numbers of paise.
5. **ETags.** Every item carries a version tag. Writing with `If-Match: <etag>` succeeds only if nobody changed the item since you read it; otherwise 412.

**Tier 6, many apps, one company.**

1. **Ownership.** Every list has one app that writes it. Others may read what the owner shares, never write.
2. **Sharing by publishing.** The owner copies the columns others may see into a `Share` list on its own site, and readers get permission on that list only.
3. **Queues between apps.** Nothing is pushed into another app; the receiver reads what was published and shows what is waiting.
4. **Idempotency.** Running something twice has the same effect as running it once. Jobs and retries depend on it.
5. **Isolation is not backup.** Separate apps stop one app's fault spreading; each record still exists once, so backups are separate.

**Tier 7, publishing and operations.**

1. Subscriptions and budgets: the Free plan allows ten web apps per subscription; nine are planned. A budget alerts; it does not stop spending.
2. GitHub Actions: a workflow file says when it runs (a push to `main`, a schedule) and what it does (check, test, publish). Secrets are stored per repository and handed to the workflow at run time.
3. Custom domains: the sign-in address in Entra, then the DNS record, then attach the domain to the app.
4. Monitoring and backups: where errors show up; what SharePoint keeps by itself; what the nightly backup and the weekly export add; how a restore is done and practised.

**Tier 8, the business.**

1. **BD and Accounts:** a work order and its value; billing milestones; an invoice and a receipt; GST registration and GSTIN; TDS deducted by clients; ageing of what is owed; payables; maker, checker and approver as different people; Tally as the books.
2. **EIA delivery:** ToR, public hearing, EIA upload, EC; consents to establish and operate (CTE, CTO) and their renewal; PARIVESH and its proposal numbers; the Expert Appraisal Committee; ADS and EDS queries; the P13 Monday cycle.

## 3. The lessons

| Lesson | Plan steps                   | Title                                                             | Target                 | Quiz after |
| ------ | ---------------------------- | ----------------------------------------------------------------- | ---------------------- | ---------- |
| 1      | P0.1, P0.3                   | Lock the doors (done)                                             | 04-Nov-26              |            |
| 2      | P0.2                         | Cleaning the history (replaced by Lesson 10)                      |                        |            |
| 3      | P0.4 to P0.6                 | Who can deploy, and what the site gives away (done)               | 04-Nov-26              | 1          |
| 4      | Reading                      | The map: what runs where today                                    | 23-Nov-26              |            |
| 5      | Reading                      | Identity, data and mail today: Entra, SharePoint, Graph, Exchange | 23 to 24-Nov-26        | 2          |
| 6      | F1                           | The old repository, how BD publishes, and this week's tidy-up     | 24-Nov-26              |            |
| 7      | Reading                      | BD's pages: what runs in the browser                              | 25-Nov-26              | 3          |
| 8      | Reading                      | BD's server: one request from click to mail                       | 26-Nov-26              |            |
| 9      | Reading, P0.14               | BD's data, numbers and stages; stopping the legacy counter        | 27-Nov-26              | 4          |
| 10     | F2 (first part), F3, F4      | One repository per app: a clean start                             | 30-Nov to 01-Dec-26    |            |
| 11     | P0.10 to P0.12, P0.15        | BD's urgent fixes                                                 | 02 to 04-Dec-26        | 5          |
| 12     | Reading, E1                  | The exam draft and the trust boundary                             | 07-Dec-26              |            |
| 13     | F5                           | One subscription, nine apps                                       | 08-Dec-26              | 6          |
| 14     | F6                           | Identities, tokens and audiences                                  | 09-Dec-26              |            |
| 15     | F7, F10                      | Sites, grants and the first export                                | 10-Dec-26              | 7          |
| 16     | F2 (second part), F8         | Shared code at a pinned version; two new repositories             | 11-Dec-26              |            |
| 17     | F9                           | One staff directory for six apps                                  | 14-Dec-26              | 8          |
| 18     | E6                           | Sign-in from end to end                                           | 15 to 17-Dec-26        |            |
| 19     | E7, E8                       | Lists by script; loading the bank                                 | 18 to 22-Dec-26        | 9          |
| 20     | E9                           | The server's rules, tests first                                   | 28-Dec-26 to 05-Jan-27 |            |
| 21     | E10, E11                     | The pages and the result mail                                     | 06 to 08-Jan-27        | 10         |
| 22     | E12                          | Publishing on push, rollback, HR's trial                          | 11 to 15-Jan-27        |            |
| 23     | P0.7, P0.8                   | Escaping and reading to the end                                   | 18 to 20-Jan-27        | 11         |
| 24     | P0.9, P0.13                  | Honest partial saves; placeholder references                      | 21 to 22-Jan-27        |            |
| 25     | P0.16 to P0.18, P0.21, P0.20 | Schema truth, runtime, script guards, one team list; closing P0   | 25 to 29-Jan-27        | 12         |
| 26     | Reading                      | The Admin draft                                                   | 01-Feb-27              |            |
| 27     | P5.1                         | Scheduled jobs and nightly backups                                | 02 to 05-Feb-27        | 13         |
| 28     | P5.2, P5.3                   | List-level grants; the Assets lists                               | 08 to 10-Feb-27        |            |
| 29     | Reading, P5.4 (first part)   | The design module; tokens into the shared code                    | 11 to 12-Feb-27        | 14         |
| 30     | P5.4                         | Assets routes and screens; reviewing a teammate's work            | 15 to 19-Feb-27        |            |
| 31     | P5.5, P5.6                   | Assets goes live                                                  | 22-Feb to 05-Mar-27    | 15         |
| 32     | W1, W2                       | Several work orders under one P-Code                              | 08 to 12-Mar-27        |            |
| 33     | W3, W4                       | BD's share lists and publishing                                   | 15 to 19-Mar-27        | 16         |
| 34     | Reading                      | The Accounts draft                                                | 22-Mar-27              |            |
| 35     | P4.1 to P4.3                 | Accounts foundations: source, lists, numbers, capacities          | 23-Mar to 02-Apr-27    | 17         |
| 36     | P4.4                         | The workflow on the server                                        | 05 to 09-Apr-27        |            |
| 37     | P4.5 to P4.8                 | Notices, mapping, the bill request queue, publishing status       | 12 to 16-Apr-27        | 18         |
| 38     | P4.9 to P4.11                | Imports, tests and access                                         | 19 to 23-Apr-27        |            |
| 39     | P4.12 to P4.14               | Pilot, parallel run, go-live                                      | 03 to 28-May-27        | 19         |
| 40     | P2.1                         | BD onto the shared code, the directory and its own address        | 24-May to 04-Jun-27    |            |
| 41     | P2.2                         | The project page, Admin edit and Cancelled                        | 07 to 11-Jun-27        | 20         |
| 42     | P2.3                         | The management dashboard and won-lost                             | 14 to 18-Jun-27        |            |
| 43     | P2.4                         | Follow-ups and stall alerts                                       | 21 to 25-Jun-27        | 21         |
| 44     | P2.5                         | Several work orders on screen; out-of-scope decisions             | 28-Jun to 02-Jul-27    |            |
| 45     | P2.6                         | Recurring work and renewal alerts                                 | 05 to 09-Jul-27        | 22         |
| 46     | P2.7                         | Billed and unbilled by team                                       | 12 to 16-Jul-27        |            |
| 47     | P2.8, P2.9                   | Historical migration and the freeze                               | 19 to 30-Jul-27        | 23         |
| 48     | Reading                      | The legacy Apps Script intranet                                   | Aug-27                 |            |
| 49     | P3.1, P3.2                   | Tokens, components and the common header                          | Aug-27                 | 24         |
| 50     | P3.3, P3.4                   | The homepage and directory admin                                  | Aug-27                 |            |
| 51     | P3.5, P3.6                   | The forms directory and the form engine                           | Sep-27                 | 25         |
| 52     | P3.7, P3.8                   | The integrity report and the policy                               | Sep-27                 |            |
| 53     | P6.1, P6.2                   | Mail to teams; the TF01 pilot                                     | Sep to Oct-27          | 26         |
| 54     | P6.3, P6.4                   | Batches and interim forms                                         | Oct to Dec-27          |            |
| 55     | P6.5                         | Switching Apps Script off                                         | Dec-27 to Jan-28       | 27         |
| 56     | Reading                      | The P13 package                                                   | Oct-27                 |            |
| 57     | P7.1 to P7.3                 | The owner's answers, the lists and the intake queue               | Oct to Nov-27          | 28         |
| 58     | P7.4, P7.5                   | Import and pilot                                                  | Nov-27                 |            |
| 59     | P7.6, P7.7                   | Monday update, verification, scope and out-of-scope flags         | Dec-27                 | 29         |
| 60     | P7.8, P7.9                   | Milestone achieved and the team pack                              | Jan-28                 |            |
| 61     | P7.10                        | Parallel running and retirement                                   | Feb-28                 | 30         |
| 62     | P8.1 to P8.3                 | MIS: lists, access and live views                                 | Mar to Apr-28          |            |
| 63     | P8.4 to P8.6                 | Snapshots, the read model and wrap-up                             | Apr to May-28          | 31         |

Lessons 48 to 63 follow decisions still open (README) and are re-planned in July 2027; their steps are written now so the whole path is visible, and are adjusted when we reach them.

## 4. Running the system after the build

### 4.1 Where to look when something breaks

| Symptom                                           | First place to look                                                                              | Usual cause                                                                                                                                                      |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A push did not publish                            | The repository's Actions tab, the run's log                                                      | A test failed; the repository check refused a file; `shared.lock` does not match; the push was not yours; the deploy token was reset without updating the secret |
| Published, but the site shows the old version     | `/api/health`'s commit                                                                           | The run failed at the health step; the browser's cache                                                                                                           |
| "Something went wrong" on a form                  | Application Insights, the `UNHANDLED` query, filtered to that app's role name                    | A value too long for its column; a missing import; a Graph refusal                                                                                               |
| 401 for everyone in one app                       | That app's registration and settings                                                             | Expired or rotated secret; `CLIENT_ID` not the app's own                                                                                                         |
| 403 for one person                                | `UsersRoles` and `ModuleAccess` on the Intranet site; for Accounts and MIS, the Entra assignment | No row, inactive, wrong app or capacity, not assigned                                                                                                            |
| A joiner sees "No exam is assigned to you"        | The exam register, searched by the joiner's address                                              | HR assigned another address, or the sitting was cancelled                                                                                                        |
| A sitting stays "Time up, not marked"             | The `exam-close` job's run                                                                       | The job did not run; HR's Close does the same by hand                                                                                                            |
| No exam result mail                               | The sitting's mailed time; logs for `mail not sent`                                              | `ExamResultTo` wrong; the Intranet registration's RBAC assignment                                                                                                |
| A panel says another app's data could not be read | The reading app's `/api/health`                                                                  | A missing or wrong list grant; the other site's ID                                                                                                               |
| "As of" is a day old                              | The owner's `ShareStatus` and its nightly job run                                                | The job did not run, or failed in a slice                                                                                                                        |
| A job returns 401                                 | The repository secret and the app's `JOBS_KEY`                                                   | The key rotated in one place only                                                                                                                                |
| No backup last night                              | The `backup` job's run and the `Backups` library                                                 | Actions minutes used up; the job failed in a slice                                                                                                               |
| A renewal alert or digest came twice              | The job's stamp columns (`LastAlertSentIso`, `ReminderSentIso`)                                  | A stamp not written after sending                                                                                                                                |
| A field missing from a mail                       | The Function's call to the mail builder, then the builder                                        | Saved but never passed, or passed but never shown                                                                                                                |
| Mail not arriving                                 | Logs for `mail not sent`; Exchange message trace                                                 | Alias wrong; mailbox outside the sender's RBAC scope                                                                                                             |
| Slow page                                         | Graph filters on unindexed columns                                                               | A list past 5,000 items                                                                                                                                          |

### 4.2 Routine tasks

1. **Publish a change.** Read it; merge to `main`; push; watch the run; compare `/api/health`'s commit with `git log -1`.
2. **Undo a change.** `git revert <commit>`, push, check `/api/health`.
3. **Add a teammate to one repository.** Settings, Collaborators, for that repository only; remove him when the task ends.
4. **Add a person.** Directory admin on the Intranet (until P3, by script): main role, team, app and capacity rows; for Accounts and MIS, also assign in Entra.
5. **Remove a person.** Deactivate once in the directory; disabling the Microsoft account ends sign-in everywhere. If they could push, reset each repository's deploy token and `JOBS_KEY` the same day.
6. **Add a column.** Schema file first; `provision.js --dry-run` on development, then for real, then production; then merge the code. If another app should see it: the register first, then the share list, then `grants.js`.
7. **Take a shared fix.** Tag it in `perfact-platform`; in each app, `sync-shared.sh <tag>`, test, merge.
8. **Rotate the secrets.** All registrations end on one date in the credential calendar; rotate each in the Lesson 1 order (new secret into production, check, then delete the old); deploy tokens and job keys yearly, when a pusher leaves, and after any unexplained run.
9. **Restore.** One wrong entry: the app's own edit, from `ChangeLog`. One deleted item or list: the site recycle bin within 93 days. One damaged list: `provision.js`, then `restore.js` from last night's backup.
10. **Every Friday.** Read the week's Actions runs for anything unexplained; check the Actions minutes; check last night's backups exist.
11. **Every quarter.** A restore drill on development.
12. **Change the exam's time or pass mark.** On HR's request, edit the Intranet's `Settings`; every sitting keeps the values it was given.
13. **Change the question bank.** When no sitting is in progress, `exam-import.js --dry-run`, then for real, then `--check-key`; record the bank version in `Memory.md`.

### 4.3 Handing over to a successor

1. Admin rights: Entra; the Azure subscription; the seven GitHub repositories; the SharePoint sites; Exchange; HR's exam folder, through HR.
2. Where secrets live: each app's settings and the password manager; each deploy token and job key also as a secret of its one repository; never anywhere else.
3. The documents in `perfact-platform/docs/`, read in this order: PRD, Architecture, this walk-through with Lessons 4 to 9 first, then the rest. README and Memory from IT's SharePoint library.
4. The open decisions and items to verify in README.
