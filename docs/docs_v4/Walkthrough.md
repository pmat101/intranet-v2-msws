# Walkthrough.md, the teaching walk-through

| Control        | Value                                         |
| -------------- | --------------------------------------------- |
| Document       | PG/INT/IT-WLK-001                             |
| Revision       | v3.0, 20-Nov-26. Supersedes v2.1 of 04-Nov-26 |
| Owner          | IT                                            |
| Approver       | IT Head                                       |
| Classification | INTERNAL                                      |

**Changes from v2.1.** Rewritten for the plan of 20 November 2026 (Phases.md, ImplementationPlan.md v3.0). Lessons 1 to 3 are done. Teaching restarts at Lesson 4 with the clean start in one repository per app, then the exam on paper, BD's urgent fixes, the foundation, and the exam itself, which now goes live by publishing on push instead of signed releases. Assets, BD's work orders and Accounts follow in full; BD's further work and the later phases are outlines. Part A now begins with what to study before each of the first lessons, about 23 hours in all, including setting up the new MacBook. Quizzes come after every second lesson, with answers in Part D.

## 1. How to use this document

This is the teaching companion to ImplementationPlan.md. The plan says what to build and how to check it; this document teaches the idea behind each step first, in plain language, so that whoever maintains the apps later understands why they work the way they do and can debug them.

**The teaching loop, for every step:**

1. **Concept.** What we are doing, why, and the picture to hold in mind. Taught before any command is typed.
2. **Do.** You carry out the step yourself, on your own machine and accounts. The assistant explains and drafts code; you read it, run it and commit it. The assistant never touches the systems.
3. **Check.** We confirm the result against the step's Verify line in ImplementationPlan.md.
4. **Gotcha.** The one mistake that most often catches people on this step.
5. **Note to Memory.** Two or three lines in `Memory.md`, in your own words, under that day's entry. Writing it yourself is what shows it has been understood, and it is what a successor will read.

**Quizzes** come after every second lesson. Answer from memory, without looking. A shaky answer means we revisit before building on it. Answers are in Part D, for successors checking themselves later.

**Pace.** About one lesson every two working days. Lessons 4 to 27 (the foundation, BD's urgent fixes, the exam, the rest of BD's safety work, Assets, BD's work orders and Accounts) are written in full. Later lessons name their concepts and are taught in full when we reach them, once the decisions they wait on (README) are made.

**Where things live.** `Memory.md` and `README.md` are CONFIDENTIAL and are kept in IT's SharePoint library and the project workspace, never in any repository. This walk-through is INTERNAL and lives in `perfact-platform/docs/`.

## 2. Part A, what to study

You do not need everything before starting. Study a little ahead of the lesson that needs it.

**What to study first, about 23 hours for the foundation and the exam.**

| Before lesson | Study                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Hours | Where to learn                                                                                                                            |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 4             | **Git:** commits, branches, merges, remotes, `.gitignore`, what history keeps, `git archive`, `git revert`, hooks. **GitHub:** private repositories, collaborators, Actions (workflow, job, step, runner, trigger), repository secrets, `github.actor`. **The Mac:** Homebrew; `nvm` with Node.js 22 (your Mac has Node.js 26, but the apps run on 22 in Azure); Rosetta 2, which the Static Web Apps CLI's deploy tool needs on Apple silicon; Azure CLI; Static Web Apps CLI; Azure Functions Core Tools 4; VS Code | 6     | Pro Git, chapters 1 to 3 and 8.3 (hooks); GitHub Docs, "Understanding GitHub Actions" and "Using secrets in GitHub Actions"; nvm's README |
| 5             | Tier 1 entire; from Tier 3, JavaScript basics and the browser's developer tools                                                                                                                                                                                                                                                                                                                                                                                                                                       | 5     | MDN "Learn web development"; javascript.info, part 1; Chrome DevTools documentation                                                       |
| 7             | Tier 2; Tier 7; Tier 5, items 1 to 3                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | 6     | Microsoft Learn, "Microsoft identity platform", "Cost Management budgets", "Microsoft Graph overview"                                     |
| 10            | Tier 4; `fetch`; ETags (Tier 5, item 5); Node.js's built-in test runner (`node --test`)                                                                                                                                                                                                                                                                                                                                                                                                                               | 6     | Microsoft Learn, "Azure Functions" and "Azure Static Web Apps"; Node.js documentation, "Test runner"                                      |

**Setting up the Mac once** (before Lesson 4; we do it together if anything refuses):

1. Install nvm with the one-line command in its README, then `nvm install 22` and `nvm alias default 22`; `node -v` prints v22. `brew install azure-cli`.
2. `softwareupdate --install-rosetta --agree-to-license` (done on 20 November 2026 when `swa deploy` failed with error -86).
3. `npm install -g @azure/static-web-apps-cli`; `brew tap azure/functions` and `brew install azure-functions-core-tools@4`.
4. Git identity: `git config --global user.name "<your name>"`. Commits record an email that everyone with access to the repository can read, so in each company repository set `git config user.email "<your perfactgroup.in address>"`, and add that address to your GitHub account so commits link to you. Your personal Gmail stays off company commits.

Later tiers, studied alongside the build, about 20 more hours.

| Tier                         | Topics                                                                                                                                        | Before lesson | Hours | Where to learn                                                                                                                         |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------- | ----- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 1. The ground                | How the web works; HTTP methods and status codes; JSON; time in UTC; DNS and HTTPS; Git                                                       | 5             | 3     | MDN; Pro Git                                                                                                                           |
| 2. Identity and security     | Sign-in and tokens; app registrations; delegated and application permissions; secrets and their rotation; least privilege; the trust boundary | 7             | 3     | Microsoft Learn, "Microsoft identity platform"                                                                                         |
| 3. The browser               | JavaScript, `async` and `await`, `fetch`, modules; developer tools; HTML forms; CSS basics; accessibility basics                              | 5, then 14    | 6     | javascript.info; MDN                                                                                                                   |
| 4. The server                | Node.js; Azure Functions; Static Web Apps; logs and KQL                                                                                       | 10            | 3     | Microsoft Learn                                                                                                                        |
| 5. The data                  | SharePoint lists; Microsoft Graph; OData filters; data modelling; Selected permissions; ETags                                                 | 7, then 20    | 4     | Microsoft Learn, "Overview of Selected permissions in OneDrive and SharePoint"                                                         |
| 6. Many apps, one company    | Ownership of data; sharing by publishing; queues between systems; idempotency; isolation is not backup                                        | 19            | 3     | Architecture.md, sections 6 to 9 and 14, read slowly                                                                                   |
| 7. Publishing and operations | Subscriptions and budgets; GitHub Actions on push; scheduled workflows; DNS and custom domains; monitoring, backups and restores              | 7, then 19    | 3     | Microsoft Learn, "Cost Management budgets" and "Custom domains in Azure Static Web Apps"; GitHub Docs, "Events that trigger workflows" |
| 8. The business              | Work orders, invoices, receipts, GST and TDS for Accounts; the EIA process for Projects                                                       | 22            | 3     | The CSO's Accounts draft help pages; the COO's P13 Project Desk guide                                                                  |

### Tier 1, the ground

1. **Client and server.** The browser (client) asks; a computer elsewhere (server) answers. Every click that loads or saves data is a request and a response.
2. **HTTP.** GET reads, POST creates or acts, PUT replaces, PATCH changes part, DELETE removes. Status codes: 200 OK, 201 created, 400 your input is wrong, 401 who are you, 403 you may not, 404 not found, 409 conflicts with the current state, 412 someone changed it since you read it, 429 slow down, 500 the server broke.
3. **Headers and body.** Headers carry information about the request (who you are, what format); the body carries the data.
4. **JSON.** Objects `{ }`, arrays `[ ]`, strings, numbers, true or false, null. Every API in the apps speaks it.
5. **Time.** Servers keep time in UTC as ISO 8601 text (`2026-12-07T05:30:00Z` is 11:00 in India). A deadline is a fixed moment, not "40 minutes on whatever clock the device has".
6. **DNS and HTTPS.** DNS turns `bd.perfactgroup.in` into a server address; HTTPS encrypts the conversation.
7. **Git.** A commit is a saved snapshot; a branch is a line of work; a merge joins two lines; history is permanent unless deliberately rewritten. `git archive` exports the files of one commit without any history; `git revert` makes a new commit that undoes an old one; a hook is a script Git runs at a moment such as before each commit.

You know it when you can explain the difference between 401 and 403, and why deleting a file in Git does not remove it from history.

### Tier 2, identity and security

1. **Entra ID** is Microsoft's directory of people and apps. An **app registration** is an app's identity in it, with a client ID (public) and client secrets (private, like passwords).
2. **Two sign-in flows.** People sign in through the browser (the authorisation-code flow, run by MSAL). The Functions sign in as the app itself (client credentials, using a secret).
3. **Tokens.** After sign-in, Entra issues an access token: a signed JSON Web Token whose claims say who (email), for which app (audience), from whom (issuer) and until when (expiry). Anyone can read a token; only Entra can sign one.
4. **Permissions.** Delegated permissions act as the signed-in person; application permissions act as the app. `Sites.Selected` lets an app reach only the sites it is granted; `Lists.SelectedOperations.Selected` only the lists it is granted.
5. **Least privilege.** Give each identity the smallest power that does its job, so a leak opens as little as possible.
6. **The trust boundary.** Everything sent to a browser is in the user's hands. What must not be changed stays on the server.

### Tier 3, the browser

1. JavaScript: variables, functions, objects, arrays; `async` and `await`; `fetch`; `import` and `export`.
2. The DOM: how a script reads form fields and changes the page.
3. **The developer tools** (F12, or Option, Command and I on the Mac): Elements, Console, Sources, Network, Application. Lesson 5 uses all five.
4. HTML forms; CSS custom properties, flexbox and grid, media queries; accessibility: contrast, keyboard focus, labels, never colour alone.

### Tier 4, the server

1. Node.js runs JavaScript outside the browser; `process.env` holds settings.
2. Azure Functions: small pieces of code that run when a request arrives. The managed Functions inside Static Web Apps answer web requests only, and each request must finish within about 45 seconds.
3. Static Web Apps host an app's pages and run its Functions under `/api`.
4. Logs: `context.log` lines go to Application Insights, searched with KQL.

### Tier 5, the data

1. A SharePoint list is a table: typed columns, rows called items, indexes on the columns used for filtering.
2. Limits: single-line text holds 255 characters; filters on lists over 5,000 items need indexed columns; one Graph read returns at most 999 rows, and the rest come page by page.
3. Microsoft Graph is the doorway to Microsoft 365 data: `/sites/{id}/lists/{name}/items`, filtered with OData (`$filter=fields/PCode eq 'PE27...'`). A value inside a filter must have its quotes escaped.
4. Data modelling: one key per record, relationships by key, one to many, money as whole numbers of paise.
5. **ETags.** Every item carries a version tag. Writing with `If-Match: <etag>` succeeds only if nobody changed the item since you read it; otherwise 412.

### Tier 6, many apps, one company

1. **Ownership.** Every list has one app that writes it. Others may read what the owner shares, never write.
2. **Sharing by publishing.** The owner copies the columns others may see into a `Share` list on its own site, and readers get permission on that list only.
3. **Queues between apps.** Nothing is pushed into another app; the receiver reads what was published and shows what is waiting.
4. **Idempotency.** Running something twice has the same effect as running it once. Jobs and retries depend on it.
5. **Isolation is not backup.** Separate apps stop one app's fault spreading; each record still exists once, so backups are separate (Architecture.md, section 14).

### Tier 7, publishing and operations

1. Subscriptions and budgets: the Free plan allows ten web apps per subscription; nine are planned. A budget alerts; it does not stop spending.
2. GitHub Actions: a workflow file says when it runs (a push to `main`, a schedule) and what it does (check, test, publish). Secrets are stored per repository and given to the workflow at run time.
3. Custom domains: the sign-in address in Entra, then the DNS record, then attach the domain to the app.
4. Monitoring and backups: where errors show up; what SharePoint keeps by itself; what the nightly backup and the weekly export add; how a restore is done and practised.

### Tier 8, the business

1. **BD and Accounts:** a work order and its value; billing milestones; an invoice and a receipt; GST registration and GSTIN; TDS deducted by clients; ageing of what is owed; payables; maker, checker and approver as different people; Tally as the books.
2. **EIA delivery:** ToR, public hearing, EIA upload, EC; consents to establish and operate (CTE, CTO) and their renewal; PARIVESH and its proposal numbers; the Expert Appraisal Committee; ADS and EDS queries; the P13 Monday cycle.

## 3. The lessons

| Lesson   | Steps                        | Title                                                           | Quiz after |
| -------- | ---------------------------- | --------------------------------------------------------------- | ---------- |
| 1        | P0.1, P0.3                   | Lock the doors (done 04-Nov-26)                                 |            |
| 2        | P0.2                         | Cleaning the history (replaced by F4)                           |            |
| 3        | P0.4 to P0.6                 | Who can deploy, and what the site gives away (done 04-Nov-26)   | Quiz 1     |
| 4        | F1 to F4                     | One repository per app: a clean start                           |            |
| 5        | E1                           | The exam on paper: the trust boundary and the server's design   | Quiz 2     |
| 6        | P0.10 to P0.12, P0.14, P0.15 | One BD request, and the urgent fixes                            |            |
| 7        | F5                           | One subscription, nine apps                                     | Quiz 3     |
| 8        | F6                           | Identities, tokens and audiences                                |            |
| 9        | F7, F10                      | Sites, grants and the first export                              | Quiz 4     |
| 10       | F2, F8                       | Shared code at a pinned version; two new repositories           |            |
| 11       | F9                           | One staff directory for six apps                                | Quiz 5     |
| 12       | E6                           | Sign-in from end to end                                         |            |
| 13       | E7, E8                       | Lists by script; loading the bank                               | Quiz 6     |
| 14       | E9                           | The server's rules, tests first                                 |            |
| 15       | E10, E11                     | The pages and the result mail                                   | Quiz 7     |
| 16       | E12                          | Publishing on push, rollback, HR's trial                        |            |
| 17       | P0.7 to P0.9, P0.13          | Escaping, paging, honest partial saves, placeholder references  |            |
| 18       | P0.16 to P0.18, P0.21, P0.20 | Schema truth, runtime, script guards, one team list, closing P0 | Quiz 8     |
| 19       | P5.1                         | Scheduled jobs and nightly backups                              |            |
| 20       | P5.2, P5.3                   | List-level grants; the Assets lists                             | Quiz 9     |
| 21       | P5.4 to P5.6                 | Assets screens, reviewing a teammate's work, going live         |            |
| 22       | W1, W2                       | Several work orders under one P-Code                            |            |
| 23       | W3, W4                       | BD's share lists and publishing                                 | Quiz 10    |
| 24       | P4.1 to P4.4                 | Accounts: source, lists, numbers and the workflow on the server |            |
| 25       | P4.5 to P4.8                 | Notices, mapping, the bill request queue, publishing status     | Quiz 11    |
| 26       | P4.9 to P4.11                | Imports, tests and access                                       |            |
| 27       | P4.12 to P4.14               | Pilot, parallel run, go-live                                    | Quiz 12    |
| 28 to 31 | P2.1 to P2.9                 | BD's further work (outline)                                     | Quiz 13    |
| 32, 33   | P3.1 to P3.8                 | The rest of the Intranet (outline)                              | Quiz 14    |
| 34, 35   | P6.1 to P6.5                 | Forms (outline)                                                 | Quiz 15    |
| 36 to 39 | P7.1 to P7.10                | Projects (outline)                                              | Quiz 16    |
| 40, 41   | P8.1 to P8.6                 | MIS (outline)                                                   | Quiz 17    |

---

# Part B, the walk-through

## The urgent work: Lessons 1 to 3 (done 4 November 2026)

### Lesson 1, lock the doors (P0.1, P0.3), done

**Concept.** A secret is an app's password: once it has been seen anywhere it should not be, assume someone else knows it. Making a repository private closes the door from then on, but does not take back what was read while it was open. The only remedy for a leaked secret is to **rotate** it: make a new one, put it into production, check, and only then delete the old one, so the leaked value stops working without the live app breaking.

**What was done.** The repository was made private; a new secret was put into `swa-perfact-intranet` and every other secret on the registration deleted; BD was checked; the service principal sign-in log since 27 October 2026 looked clean; the expiry went into the credential calendar.

**Note to Memory.** Recorded on 4 November 2026.

### Lesson 2, cleaning the history (P0.2), replaced by F4

**Concept.** Git keeps every version of every file. Deleting a file in a later commit hides it from the current files, but anyone can still open the commit that added it. Rewriting history is possible but never certain, because forks, other people's clones and GitHub's cached views keep the old history. The IT Head deferred the purge on 4 November 2026. Lesson 4 makes it unnecessary: each app starts in a new repository with no history at all, and the old repository is kept as a bundle in IT's restricted library and deleted from GitHub.

### Lesson 3, who can deploy, and what the site gives away (P0.4 to P0.6), done

**Concept.** Everything inside the published folder (`app/` today, `web/` from Lesson 4) is served as a web page, whatever the repository's visibility. Pull-request previews ran untested code with production's settings at addresses anyone could open.

**What was done.** The old workflow and its secret were removed, previews turned off, the deploy token reset, and the Admin draft and staff photos taken off the live site. On 20 November 2026 the IT Head decided that every app publishes automatically on a push to `main` again (README, decision 26), since three people push and he reads their work; previews stay off. Lessons 4 and 16 build that workflow properly.

### Quiz 1

1. You rotated a secret but deleted the old one first. What did users see, and for how long?
2. The repository is private now. Why must a leaked secret still be rotated?
3. Why is a file inside the published folder public even when the repository is private?
4. Why were pull-request previews dangerous here?
5. Who can change the live BD site today, and who can from Lesson 4?

---

## The clean start and the foundation: Lessons 4 to 11 (F and P0a, 23 November to 11 December 2026)

### Lesson 4, one repository per app: a clean start (F1 to F4)

**Concept.** A repository is the code's home and its whole history. The old one mixes six things: BD, the legacy Apps Script, the Admin draft, the homepage drafts, staff photos and five copies of the documents, CONFIDENTIAL ones included. It has been public several times, most recently on 19 and 20 November 2026, and its history holds a rotated secret, a billing CSV and old logbooks. While it was public, `app/lib/team-data.js`, with the names and addresses of about 80 staff, was also served from the live BD address, because everything in `app/` is published.

Three ideas fix this.

1. **One repository per app, plus `perfact-platform`.** A push to `perfact-bd` can publish only BD. A teammate is given only the repository he works in. Each deploy token lives in only one repository. The cost is that code two apps need must be copied into each (Lesson 10).
2. **Fresh history.** `git clone`, a fork, GitHub's "Import repository" and splitting a folder out all carry the old history across. `git archive` exports the files of one commit and nothing else. A new, empty repository plus an archive of today's files is a clean start.
3. **An allow-list.** You write down what may go in (BD's `web/`, `api/`, schema files, two scripts) and read it before the first commit. Anything not on the list stays out, however it is named. `check-repo.sh` then refuses data files, photos, names containing "@" or "draft", CONFIDENTIAL documents, `Memory.md`, the exam bank or key, `.env`, `local.settings.json`, files over 1 MB and anything that looks like a secret. It runs before every commit on your Mac (a hook) and again as the first step of every workflow run.

**Do.** In this order, in the week of 23 November.

1. **F1, the old repository first.** If it is still public, make it private now. Move `app/lib/team-data.js`, `app/lib/team-slider.js` and `app/forms/draft-home.html` out of `app/` into a folder that is not published, such as `drafts/home/`. In `.github/workflows/deploy-bd.yml`, delete the one line `workflow_dispatch:` and add `production_branch: main` under the deploy step's `with:`. Delete `drafts/photos/` (the photos go back to HR), the five `docs/` folders and `admin-dashboard/` (a copy of the Admin draft goes to IT's restricted library for Lesson 21). Commit and push; the workflow publishes.
2. Signed out, in a private window, open `<BD address>/lib/team-data.js`. It must return 404.
3. GitHub, the old repository, Insights, Traffic: note the views, clones and referring sites for 19 and 20 November. Then Insights, Forks. GitHub keeps traffic for 14 days, so this must be done before 3 December 2026. Record what you see in `Memory.md`; if anything is unexplained, tell the COO (README, decision 43).
4. Count the rows of `ProjectRegister`, `GroupMaster` and `CustomerRegister` on `bd-pipeline-prod` (each list's settings page shows the count). Lesson 17 needs them.
5. **F2, first part.** GitHub, New repository: `perfact-platform`, Private, with no README, `.gitignore` or licence. On the Mac, `mkdir -p ~/work/perfact-platform && cd ~/work/perfact-platform && git init -b main`, then `git config user.email "<your perfactgroup.in address>"`. The assistant drafts `shared/tools/check-repo.sh`, `shared/tools/sync-shared.sh`, `.gitignore` and the `provisioning/` scripts; you read each before saving. Copy in the INTERNAL documents of v3.0 under `docs/`, never `README.md` or `Memory.md`. Turn on the hook: `git config core.hooksPath .githooks`, with `.githooks/pre-commit` calling the check. Commit, `git remote add origin <address>`, push.
6. **F3, BD.** New repository `perfact-bd`, private, empty. In your old clone, with `main` up to date: `mkdir -p ~/work/bd-import && git archive main app api provisioning | tar -x -C ~/work/bd-import`. Arrange the files by the allow-list in F3: `app/` becomes `web/`, the schema files go from `provisioning/` to `schema/`, BD's two scripts (`backfill-stages.js`, `list-billing-starts.js`) to `scripts/`, and a new `.nvmrc` holds 22. Read the allow-list and the folder side by side, then run `check-repo.sh`. Copy `check-repo.sh` and `sync-shared.sh` from `perfact-platform` into `scripts/`, and `deploy.yml` (drafted by the assistant from TRD.md, section 6.2) into `.github/workflows/`. BD has no `shared.lock` until it syncs the shared code in Lesson 17, and the workflow skips that check until then. Commit and push to `perfact-bd`.
7. Azure portal, `swa-perfact-intranet`, Manage deployment token, Reset. Put the new token in `perfact-bd`, Settings, Secrets and variables, Actions, as `AZURE_STATIC_WEB_APPS_API_TOKEN`, and in the password manager. The old repository can no longer publish. Delete its workflow file and its secret.
8. Push a harmless change to `perfact-bd` (a comment). Watch Actions: check, test, publish, health. Then try lead to closure on production with a test record you mark Lost afterwards.
9. **F4, retire the old repository.** Remove its collaborators. `git clone --mirror <old address> old.git`, `cd old.git`, then `git bundle create ../intranet-v2-msws.bundle --all` and `git bundle verify ../intranet-v2-msws.bundle`. Save the bundle to IT's restricted library. Keep the legacy Apps Script snapshot and the two homepage drafts aside for Lesson 10 (without `team-data.js`). Archive the repository on GitHub, then, once the bundle verifies, delete it and ask GitHub Support to remove cached views. The same for `pmat101/perfact-intranet-26-27`. Review `pmat101/pg_intranet_2.0`, which is public, and make it private or delete it. Ask Adarsh and Ayush to delete their old clones; delete yours, the MacBook Air's included.

**Check.** The Verify lines of F1 to F4: `/lib/team-data.js` returns 404; Actions offers no "Run workflow"; the traffic check is in `Memory.md`; `perfact-bd` publishes within minutes of a push and the old repository publishes nothing; each old address returns 404 signed out; the bundle verifies.

**Gotcha.** Anything that starts from the old repository (clone, fork, import, "use as template", subtree split) brings its history, and the secret and CSV with it. Only an archive or a plain copy of files starts clean. Also, `git archive` takes only committed files: work sitting uncommitted on your Mac is not in it, which is right for `local.settings.json` and wrong for anything you meant to keep.

**Note to Memory.** Why fresh history, in one line; where the bundle is; the traffic and fork result; the three row counts; the date the old repositories were retired.

### Lesson 5, the exam on paper: the trust boundary and the server's design (E1)

**Concept.** A web page is files the browser downloads and runs on the person's own device. Everything the page needs arrives on that device first, and the person can read all of it, change it while it runs, and send back whatever they like. The line between the person's device and a computer we control is the **trust boundary**. The COO's exam keeps everything on the device side: the questions with their answers, the marking, the start time and the "one attempt" rule in browser storage, and the result leaving as a mail draft the joiner can edit. The screens are good and we keep them; what moves is the trust.

The server version, designed before any code: three lists, `ExamQuestions`, `ExamPapers` and `ExamAttempts`, with one row per sitting holding that sitting's own order of questions and options and its answers. The routes are verbs on that row: assign, start, answer, submit, close, cancel, plus reads. The browser receives question text and four options in an order the server chose, and sends back "question 7, option C"; only the server knows whether C is right in this sitting. Time belongs to the server. Who is asking comes from the sign-in, never a typed field. And **reads never write**: opening HR's register marks nothing.

**Do.**

1. Make a folder outside every repository, such as `~/Desktop/exam-review`, and unzip the package there. Never inside a repository folder: the package holds every answer, and the check of Lesson 4 is a safety net, not the plan.
2. Open `index.html` in Edge or Chrome and start with a made-up name. Open the developer tools. Sources: find where the answers are. Network: reload and watch them arrive. Application, Local storage: find the start time, clear storage, reload, and watch the "one attempt" disappear. Finish, and see that the result mail can be edited before sending.
3. E1: in HR's SharePoint library, a folder open only to HR and you, holding the master `questions.js` and `Answer_Key_HR_ONLY.csv`. Delete the package from mail, chats and shared folders.
4. On paper, draw a sitting's life: Assigned, In progress, Completed, Cancelled. On each arrow write the route and who may call it. Write out the start response field by field and check that nothing shows which option is right. Read TRD.md section 3.3, BackendSchema.md section 4 and AppFlow.md section 4.1 against your drawing.
5. Take the decisions to the COO and HR (README, decisions 30 to 34): pass mark and retakes, who sees results, how results are classed, whether the papers were circulated, the first sitting date, who holds ExamAdmin, and printed papers until 18 January 2027.
6. Delete your review copy.

**Check.** For each of the five things the exam must protect (the key, the mark, the time, one attempt per person, who the person is), you can say where it lives today, how a joiner could change it, and where it lives in the new design. E1's Verify line: a staff account cannot open HR's folder.

**Gotcha.** Hiding is not protecting. A setting such as `enableHrView: false`, or code made hard to read, hides nothing: whatever the browser can use, the person can read. And a shuffle is safe only if the server does it.

**Note to Memory.** The trust boundary in one sentence; the four states and their routes as a small table; the dates the decisions went to the COO and HR.

### Quiz 2

1. Name the three things in the old repository that made a fresh start better than cleaning it.
2. Which ways of starting a new repository from the old one carry its history, and which does not?
3. In the COO's version, name three ways a joiner could pass without knowing the answers.
4. Why must the server, not the page, set the order of the options?
5. A joiner's laptop dies at minute 20. What happened in the old version, and what happens in the new?
6. What does "reads never write" mean for HR's register page?

### Lesson 6, one BD request, and the urgent fixes (P0.14, P0.10, P0.11, P0.12, P0.15)

Do P0.14 in the week of 23 November, even if the rest of this lesson waits: every day the legacy page stays open it can issue a P-Code production has already given.

**Concept, the map.** Think of each app as an office, and the six apps as six offices of one company.

1. The **browser** is the front counter: pages people see and fill in (`web/`).
2. **Entra ID** is the security desk: it checks who you are and hands you a pass, the token, made out for one office only.
3. The **Functions** are the back office (`api/`): every rule lives here, and nothing is saved without passing through it.
4. **Microsoft Graph** is the corridor from the back office to the record room.
5. **SharePoint** sites are the record rooms, one per app per environment. What other offices may see is posted on the office's own notice board, the `Share` lists.
6. **Exchange** sends the letters, from two shared mailboxes.
7. **Application Insights** is the logbook of everything every back office did, mistakes included.

**Concept, the life of one request: filing a handover.**

1. The handover page calls `api.post("handover", payload)` in `web/lib/api.js`.
2. `api.js` gets a token from MSAL and sends it in `X-Perfact-Auth`, because Static Web Apps replaces the usual `Authorization` header.
3. `api/src/functions/handover.js` runs; `verifyRequest` in `lib/auth.js` checks the token.
4. `resolveRole` in `lib/roles.js` finds the person in `UsersRoles`; the route's role list decides whether they may file.
5. The payload is validated, and every problem is returned at once.
6. Serial numbers come from `Sequences`.
7. Records are written through `lib/graph.js`: handover, people, milestones, ledger rows.
8. `refreshStage` updates the project's stage from the evidence.
9. `lib/mail-bd.js` builds and sends the mail, after the records are written.
10. The response goes back.

**Concept, the five fixes.** Each is a live harm. A team head's browser receives amounts in BD's responses, so anyone can read them in the Network tab, although the page hides them (P0.10). Two routes accept any role (P0.11). Links longer than 255 characters fail to save (P0.12). The legacy BD01A page can still issue a P-Code (P0.14). A personal address is written into the handover mail's copy list (P0.15).

**Do.**

1. Open `perfact-bd` in VS Code. Open each file of the handover request in order and find the line for each step.
2. Local running: copy `api/local.settings.json.example` to `api/local.settings.json` (Git ignores it) and fill it in for the development site, with `MAIL_REDIRECT_ALL` set to your address. In `api/`, `func start`; at the root, `swa start web --api-location api`. Sign in and create a test lead; its mail arrives in your inbox only.
3. Logs: Azure portal, `appi-perfact-intranet`, Logs: `traces | where timestamp > ago(7d) | where message has "UNHANDLED" | project timestamp, message | order by timestamp desc`. Find the billing start refused on 26 October 2026 and read why.
4. P0.14, P0.10, P0.11, P0.12 and P0.15 as the plan describes, each on its own branch: `git switch -c p0-10-money`, change, test locally, commit, `git switch main`, `git merge p0-10-money`, `git push`. Watch the run publish. For P0.12, change the 14 columns by hand in list settings ("Multiple lines of text", plain), development first, then production, before merging the code.
5. P0.10's test, `money-shaping.test.js`, runs in every publish from now on.

**Check.** Each Verify line on production. Signed in as a test team head, the Network tab shows no amount in any BD response. The legacy BD01A address shows the notice. A 474-character link saves.

**Gotcha.** "45.00 lakh at 22 per cent" inside a step description is money too. And `provision.js` never changes an existing column's type, so P0.12 changes both the list (by hand) and the schema file (in code).

**Note to Memory.** The seven parts and the ten steps, one line each; the two local commands; the log query; each fix with its date.

### Lesson 7, one subscription, nine apps (F5)

**Concept.** An Azure **subscription** is a billing container; **resource groups** are folders inside it; a **Static Web App** is one website with its Functions. The Free plan allows ten per subscription. Six production apps and three development apps (BD, the Intranet and Accounts, the apps where a mistake costs most) make nine, so no second subscription is needed; Assets, Projects and MIS are tested on your Mac against their development sites. A **budget** alerts; it does not stop spending. Each app is created with deployment source "Other", so Azure writes nothing into GitHub, and with previews off.

**Do.**

1. Resource group `rg-intranet-prod` (Central India) with `swa-pg-intranet` and `swa-pg-assets`: Free plan, deployment source Other.
2. Resource group `rg-intranet-dev` (Central India) with `swa-pg-intranet-dev` and `swa-pg-bd-dev`, the same way.
3. Previews off on all four: `az resource update --resource-group <group> --name <app> --resource-type "Microsoft.Web/staticSites" --set properties.stagingEnvironmentPolicy=Disabled`.
4. Connect each to `appi-perfact-intranet` as BD's app is connected; its settings show how.
5. Each app's deploy token goes into the matching repository's secrets when that repository exists (Lesson 10), and into the password manager; the development apps' tokens as a second secret in the same repository.

**Check.** F5's Verify line: five apps listed with previews Disabled (`az staticwebapp show --name <app> --query stagingEnvironmentPolicy`); the ₹500 budget unchanged.

**Gotcha.** Choosing GitHub as the deployment source makes Azure commit its own workflow into a repository, one that publishes on every push and builds previews: the very things we control ourselves.

**Note to Memory.** The two resource groups and what is in each; why nine apps fit one subscription.

### Quiz 3

1. A team head's BD page shows no amounts. Why was that not enough, and where is the amount removed now?
2. Why did the legacy BD01A page have to stop in the week of 23 November?
3. A handover saved, but no mail arrived. Which step of the request failed, and where would you see why?
4. What does `MAIL_REDIRECT_ALL` do, and where must it never be set?
5. How many Free Static Web Apps does the plan need, what is the limit, and which apps have no development app?
6. Why "Other" as the deployment source?

### Lesson 8, identities, tokens and audiences (F6)

**Concept.** An app registration plays three parts. The browser signs people in with it. Its API accepts only tokens made out to it, which is the token's **audience**, so a token for BD opens nothing on the Intranet. And its Functions reach SharePoint as the app, with a client secret. Our registrations are **single tenant**: Microsoft's sign-in page refuses any account outside perfactgroup.in. Four are made now: `Perfact Intranet` and `Perfact Assets` for production, `Perfact Dev` for every development app and your Mac (test data only), and `Perfact Provisioning`, used only from your Mac to create lists and grants, with no sign-in at all. BD's registration is renamed `Perfact BD`. Their Graph permissions, `Sites.Selected` and `Lists.SelectedOperations.Selected`, mean "nothing until granted". Mail is limited by Exchange RBAC for Applications: a **management scope** lists the mailboxes an app may send as.

**Do.** For `Perfact Intranet`:

1. Entra admin centre, App registrations, New registration: single tenant; sign-in address (single-page application) the default address of `swa-pg-intranet`.
2. Manifest: `requestedAccessTokenVersion` 2. Expose an API: `api://<client ID>` and the scope `access_as_user`.
3. API permissions, Microsoft Graph, Application: `Sites.Selected` and `Lists.SelectedOperations.Selected`; Grant admin consent.
4. Certificates and secrets: a new secret with a custom end date equal to BD's secret of 4 November 2026. Its value goes straight into the app's settings and the password manager.
5. Exchange Online PowerShell: `New-ServicePrincipal -AppId <client ID> -ObjectId <enterprise application's object ID> -DisplayName "Perfact Intranet"`, then `New-ManagementRoleAssignment -App <client ID> -Role "Application Mail.Send" -CustomResourceScope "IntranetSenders"`.

Then `Perfact Assets` the same way. Then `Perfact Dev`, with sign-in addresses `swa-pg-intranet-dev`, `swa-pg-bd-dev` and `http://localhost:4280`, and a new scope, `IntranetDevSenders`, over the test mailbox only (README, decision 39). Then `Perfact Provisioning`: no sign-in address, no API, `Sites.Selected` only. Rename the BD registration to `Perfact BD` and its Exchange service principal to match. Client IDs into ids.md; the expiry into the credential calendar.

**Check.** F6's Verify line: `Test-ServicePrincipalAuthorization` allows each production sender for its mailbox and refuses a staff mailbox; `Perfact Dev` is refused for support@ and admin@.

**Gotcha.** Exchange needs the enterprise application's object ID, not the registration's; both pages label it "Object ID", and the wrong one fails silently. Copy a secret's Value, never its Secret ID.

**Note to Memory.** The five identities and what each may do; why the audience check matters.

### Lesson 9, sites, grants and the first export (F7, F10)

**Concept.** Each app's database is a SharePoint site with no Microsoft 365 group, IT its only owner and no staff permissions, so nobody can open the lists and bypass the app's rules. Because the apps hold `Sites.Selected`, they reach nothing until someone grants them a site, as read, write, manage or fullcontrol. A site grant needs `Sites.FullControl.All`, which no app holds, so you make each one yourself in Graph Explorer, signed in as an administrator who is a member of the site. Separately, the first **weekly export**: separate apps keep one app's fault from spreading, but each record still exists once, so a copy is kept on a different site.

**Do.**

1. SharePoint admin centre: communication sites `intranet-dev`, `intranet-prod`, `assets-dev` and `assets-prod`, with you as owner and no group.
2. Graph Explorer, with delegated `Sites.FullControl.All`: `GET https://graph.microsoft.com/v1.0/sites/perfactgroup933.sharepoint.com:/sites/intranet-dev` and note the `id`.
3. `POST https://graph.microsoft.com/v1.0/sites/{id}/permissions` with `{"roles":["write"],"grantedToIdentities":[{"application":{"id":"<client ID>","displayName":"<name>"}}]}`, for each grant in F7: `Perfact Provisioning` fullcontrol on the four new sites and both BD sites; `Perfact Intranet` write on `intranet-prod`; `Perfact Assets` write on `assets-prod`; `Perfact Dev` write on `intranet-dev`, `assets-dev` and `bd-pipeline-dev`.
4. `GET .../sites/{id}/permissions` on each site. Record the grants in `Memory.md` and the site IDs in ids.md.
5. F10: with `Perfact Provisioning`, `node provisioning/export-lists.js --env prod --app bd`, then move the output to the IT-only backup library on a separate site and delete the local copy. In one BD list's settings, Versioning settings: item version history is on.

**Check.** F7 and F10's Verify lines: each site lists exactly its grants; a staff account is refused; the export is in the library; versioning is confirmed.

**Gotcha.** Graph Explorer refuses a grant on a site you are not a member of, even as global administrator. Address sites by path, since some operations mishandle the commas in a site ID. A grant takes about a minute to apply, so a refusal inside that minute may be stale.

**Note to Memory.** Who makes site grants and why; the grants on each site; where the export went.

### Quiz 4

1. A token issued for BD is sent to the Intranet's API. What happens, and why?
2. Why can a personal Microsoft account not sign in to our apps, when the Free plan's built-in sign-in would have let it?
3. What stops `Perfact Dev`'s secret sending mail as support@?
4. Why can `Perfact Provisioning` not make its own site grant?
5. Management chose separate apps "so that if one app is down or has a wrong entry we have backup". What do separate apps give, and what do they not?

### Lesson 10, shared code at a pinned version; two new repositories (F2, F8)

**Concept.** Several apps need the same code: token checks, Graph access with the site map, the filter-escaping helper `lit()`, paging, mail, errors, and in the browser MSAL and the API caller. It lives once, in `perfact-platform/shared/`, with its own tests. Each app carries a **copy** at a named version: `sync-shared.sh shared-v1.0` copies the tagged files into `web/shared/` and `api/src/shared/` and writes `shared.lock` with the version and a fingerprint of every file. The workflow recomputes the fingerprints and fails if anyone edited the copy by hand. A **tag** names one commit, so `shared-v1.0` means the same files forever; a fix becomes `shared-v1.1`, and each app takes it when ready and is tested before publishing. Every Static Web App also has a **side door**: its built-in sign-in at `/.auth/login/aad` and `/.auth/login/github`, which on the Free plan admits any Microsoft or GitHub account. Two routes answering 404 close it.

**Do.**

1. F2, second part, in `perfact-platform` on a branch: `shared/api` from BD's `lib/` as listed in F2 (the assistant drafts; you read each file), `shared/web`, and `shared/test`. `node --test shared/test` passes. Merge, then `git tag shared-v1.0` and `git push origin shared-v1.0`.
2. F8: `perfact-intranet` and `perfact-assets`, private and empty, each with the layout of Architecture.md section 3: `sync-shared.sh shared-v1.0`; a `health` Function; `staticwebapp.config.json` with `node:22`, the headers, the Content Security Policy and the two 404 routes; `deploy.yml`; a plain page at the root. Put the legacy Apps Script snapshot into `perfact-intranet/reference/apps-script/` after checking `config.js` for addresses and IDs, and the two homepage drafts into `reference/home-draft/`.
3. Each repository's deploy token as its secret (the Intranet's development token as a second one). Turn the commit hook on in each clone.
4. Push to `dev` in `perfact-intranet` and watch `swa-pg-intranet-dev` publish; then to `main`.
5. Edit one line inside `web/shared/` by hand, push to `dev`, and watch the workflow fail. Undo it.

**Check.** F8's Verify line: `/api/health` answers on each app; both built-in sign-in addresses return 404; the hand edit fails the workflow.

**Gotcha.** A shared fix reaches an app only when that app syncs the new tag. Note in `Memory.md` which app is on which version, so a fix is never assumed to be everywhere.

**Note to Memory.** What `sync-shared.sh` and `shared.lock` do; which tag each app is on; what the side door is.

### Lesson 11, one staff directory for six apps (F9)

**Concept.** Roles are kept once, on the Intranet site, so a leaver is deactivated once and loses every app within five minutes, the length of the role cache. `UsersRoles` holds each person's main role; `ModuleAccess` holds one row per person per app or capacity (ExamAdmin, InventoryEditor and the Accounts capacities); a person with no row is Staff. `Teams` holds each team with its full mail address, checked in Exchange, and becomes the one team list for every app. Lists and columns are defined in files and created by `provision.js`, so development and production are built from the same description. The script creates what is missing and never changes or deletes anything; a dry run shows what it would do.

**Do.**

1. In `perfact-intranet/schema/`, the directory lists of BackendSchema.md section 4 (the assistant drafts; you check each column's type and index).
2. `node provisioning/provision.js --app intranet --env dev --schema ../perfact-intranet/schema --dry-run`, then without `--dry-run`; the same for production.
3. `Teams`: the ten delivery teams with their mailboxes (each checked in Exchange admin centre) and the exam's 17 departments as Kind Function.
4. Copy `UsersRoles` from `bd-pipeline-prod` by script, dry run first; compare row by row. BD keeps reading its own copy until Lesson 28.

**Check.** F9's Verify line: counts equal; every email, role and active flag matches; a second dry run finds nothing to do.

**Gotcha.** A column's internal name is fixed when it is created, and `provision.js` never changes a type, so get each column right on development before production.

**Note to Memory.** Main role versus capacity; what `provision.js` will and will not do; the row counts.

### Quiz 5

1. Why is shared code copied into each app at a tagged version, instead of each app reading `perfact-platform` directly?
2. A teammate edits a file inside `web/shared/` to fix a bug. What happens on the next push, and what should he have done?
3. What do the two 404 routes close, and why do they matter on the Free plan?
4. A leaver is deactivated at 10:00. By when have they lost every app?
5. You ran `provision.js` and a column has the wrong type on production. Will running it again fix it?

---

## The New Joiner Exam: Lessons 12 to 16 (PE, 14 December 2026 to 15 January 2027)

The exam is a small app with every part a large one has: sign-in, a server with rules, lists, a script that loads data, mail and publishing. Building it teaches each idea once, at a size you can hold in your head. The Christmas and New Year weeks are for the development app only.

### Lesson 12, sign-in from end to end (E6)

**Concept.** The page loads and asks its own `/api/public-config` for its client ID and tenant, so one set of files serves development and production. MSAL sends the person to Microsoft (`loginRedirect`, since Safari and iPads block pop-ups); they sign in; Microsoft sends them back with a code; MSAL exchanges it for a token. The page calls `/api/whoami` with the token in `X-Perfact-Auth`. The Function makes five checks before believing anything in the token: the signature (with Microsoft's public keys), the issuer (our tenant), the audience (this app's client ID), the expiry, and an address ending `@perfactgroup.in`. Any failure is 401.

**Do.**

1. E6: `public-config`, `whoami` and the page's sign-in, using `shared/web/auth.js`.
2. Development settings on `swa-pg-intranet-dev`: `TENANT_ID`, and `CLIENT_ID` and `CLIENT_SECRET` of `Perfact Dev`, `SITE_ID` of `intranet-dev`.
3. Push to `dev`, sign in, and see your own email on the page.
4. In the Network tab, copy the development token from a `whoami` request and paste it into jwt.ms, Microsoft's decoder, which works inside your browser. Find `aud`, `iss`, `exp` and `preferred_username`. Never do this with a production token.
5. `auth.test.js` runs in the workflow.

**Check.** E6's Verify line: your account signs in; a personal Microsoft account cannot complete sign-in; no token, an expired token or a token for another app gets 401.

**Gotcha.** Anyone holding a token can read it, but only Microsoft can sign one, so the server checks the signature before reading any claim.

**Note to Memory.** The sign-in path in one line per step, and the five checks.

### Lesson 13, lists by script; loading the bank (E7, E8)

**Concept.** The exam's three lists are created by `provision.js` from `schema/`, as the directory was. Its settings (time allowed, pass mark, grace period, HR's mailbox) are rows in a list, so HR's values change without a code change. The bank is HR's: the master stays in HR's folder, and `exam-import.js` reads it from there and writes it to the Intranet site. `questions.js` is JavaScript, and `require` would run it with every power Node has, so the import runs it in an empty `vm` context; `vm` is not a full security boundary, so only HR's own file is ever read this way. Comparing the loaded papers with HR's answer key proves the load, because two sources made separately agree.

**Do.**

1. E7 on development: dry run, then for real; then production. Settings rows, and the `ModuleAccess` rows for ExamAdmin that HR names (made-up people on development).
2. E8 on development with the made-up bank in `api/test/sample-bank.js`; then on production with `--bank` from HR's folder (opened on your Mac, never copied into a repository) and `--check-key`, dry run first.

**Check.** E7 and E8's Verify lines: lists and indexes on both sites; 240 questions and ten papers of 3, 6, 6 and 3; all 180 rows of the key match; second dry runs find nothing to do.

**Gotcha.** The import refuses while any sitting is in progress, because changing a question mid-sitting changes what someone is answering.

**Note to Memory.** Where HR's bank lives, and the bank version loaded.

### Quiz 6

1. Name the five checks on a token, and the status code when one fails.
2. Why does the page read its client ID from `/api/public-config`?
3. Why is the bank loaded by script from HR's folder rather than kept with the code?
4. What does `--check-key` prove that a count of 240 questions does not?
5. Why does the import read `questions.js` in a `vm` context instead of with `require`?

### Lesson 14, the server's rules, tests first (E9)

**Concept.** Tests first: write down what must be true as code that fails, then write the code that makes it pass. The most important test is a negative one: no response to a joiner contains the correct option, or anything from which it follows. Tests run without a network, against a stub that pretends to be Graph, on the made-up bank. Three rules need care. **Concurrency:** a double click sends two submits; marking reads the sitting with its ETag and writes with `If-Match`, so the second write gets 412, reads again, finds the sitting completed, and returns the same result with no second mail. **Time:** each answer is stamped with the server's time and refused after the deadline plus a grace of 60 seconds. **Papers:** a new sitting never gets a paper the person has sat.

**Do.** E9. The assistant drafts `api/test/exam.test.js` and `api/src/lib/exam.js`; you read each test aloud and say what it proves, run `node --test api/test`, then break the code on purpose (put the correct option's position in the start response) and watch the right test fail.

**Check.** E9's Verify line, every case passing, and the deliberate break caught.

**Gotcha.** A test that has never failed proves nothing. Seeing it fail once is how you know it is looking at the right thing.

**Note to Memory.** What the ETag stops, and the three tests you would least want to lose.

### Lesson 15, the pages and the result mail (E10, E11)

**Concept.** The COO's screens stay; only where their data comes from changes. Instead of a local file, the page calls `start`; every choice calls `answer`; the result comes from the server. A device clock can be minutes wrong, so `start` returns the server's time and the page counts using the difference. The Content Security Policy is enforced from the first day: scripts and styles only from the app's own files. The result mail goes after the sitting is stored, and only once: the sitting records when it was mailed.

**Do.** E10, then E11. Sit a full paper on development as a made-up joiner; refresh halfway; open the same sitting on your phone. Then set your Mac's clock five minutes fast and sit again.

**Check.** E10 and E11's Verify lines: same sitting and time left on both devices, even with the clock wrong; no correct answer in the Network tab; no policy report in the console; one mail, to the redirect address only.

**Gotcha.** If the time left is wrong with the clock moved, the page is trusting the device's clock.

**Note to Memory.** How the page knows the time left, and why the mail follows the save.

### Quiz 7

1. Two submits arrive at the same moment. What stops two marks and two mails?
2. Why does the server allow a grace period after the deadline, and why is it short?
3. Which test would you break on purpose, and how?
4. A joiner's device clock is five minutes fast. What would the timer show without correction, and how does the page correct it?
5. Why does the result mail go after the sitting is stored, and why only once?

### Lesson 16, publishing on push, rollback, HR's trial (E12)

**Concept.** Every app publishes when its `main` branch changes. `deploy.yml` (TRD.md, section 6.2) runs on a push to `main` (and `dev` where there is a development app), only when the pusher is you, one run at a time, with read-only rights and every action pinned to an exact version. Before publishing it runs the repository check, the `shared.lock` check and every test; after publishing it asks `/api/health` for the new commit and, for the Intranet, checks that the side door returns 404 and that `/api/exam/start` without a token returns 401. If any check fails, the run fails and GitHub mails you. A bad change is undone with `git revert`, which makes a new commit that reverses it, and a push, which publishes the reversal. GitHub Free cannot protect `main` in a private repository, so the actor check stops accidents, not a determined collaborator, who could edit the workflow itself; your reading of every change is the control (README, decision 44). Finally a **trial** with HR proves the whole flow with real people before it counts for anyone.

**Do.**

1. E12: production settings on `swa-pg-intranet`: `Perfact Intranet`'s ID and secret, `intranet-prod`'s site ID, `MAIL_SENDER_SUPPORT`, `ExamResultTo`; never `MAIL_REDIRECT_ALL`.
2. Load the bank on production if not done in Lesson 13.
3. Merge `dev` into `main` and push. Watch the run to its end. Open `/api/health` and compare the commit with `git log -1`.
4. Practise a rollback on development: push a harmless change to `dev`, then `git revert HEAD` and push again; see the health check return to the earlier state.
5. HR's trial in the week of 11 January 2027: HR assigns a sitting to one of HR, who sits it; HR lets one run out and closes it, cancels one, and prints a paper.
6. The first joiners from 18 January 2027.

**Check.** E12's Verify line; HR confirms the trial results and mails; the Network tab on production shows no correct answer.

**Gotcha.** Never reset a deploy token without updating the repository secret the same minute: the next publish fails, and the site stays on the old version until you notice.

**Note to Memory.** The path of a change in one line; how to roll back; the trial's result.

---

## BD's remaining safety work: Lessons 17 and 18 (P0b, 18 to 29 January 2027)

### Lesson 17, escaping, paging, honest partial saves, placeholder references (P0.7, P0.8, P0.9, P0.13)

**P0.7 Escaping.** A filter such as `fields/PCode eq '${pcode}'` puts whatever arrived in the request inside quotes. A value containing a quote ends the string early, and what follows changes the question Graph is asked: injection. Every value passes through `lit()`, which doubles any quote, so the value can only ever be a value. BD now syncs the shared code and uses `lit()` at the 33 places in P0.7.
**Check.** `grep -rn "eq '\${" api/src` prints nothing; a P-Code containing a quote gets 404, not 500.
**Gotcha.** Fixing 32 of 33 leaves the door open. The `grep` is the check, not your memory.

**P0.8 Reading to the end.** Graph returns at most 999 rows at a time, with a link to the next page. Four libraries read one page and stop, so once a register passes 999 rows they silently miss the rest; client matching would then create duplicate clients without any error. The row counts from Lesson 4 show how close each list is. The shared paging helper is used at every place in P0.8.
**Check.** A stubbed read of three pages returns every row.

**P0.9 Honest partial saves.** A handover writes several records in turn. If the third write fails, the first two are stored. A repeat now completes what is missing, and the message says "Part of this was saved" once any write has succeeded.
**Check.** Tests failing each write in turn: the message is true and a repeat completes the record once.

**P0.13 Placeholder references.** "NA", "N/A", "-", "nil" and "0" typed as work order references satisfy the form and tell Accounts nothing. Billing start refuses them, naming the field.

**Note to Memory.** Injection in one sentence; why `$top` sets a page, not a result; why "Nothing was saved" must be true.

### Lesson 18, schema truth, runtime, script guards, one team list, closing P0 (P0.16, P0.17, P0.18, P0.21, P0.20)

**Concept.**

1. **The schema files are the truth.** Anything made by hand (the ledger's choices, the stage settings with their stall days) is written into `schema/` the same day, or a new site is built without it.
2. **Same runtime everywhere.** `apiRuntime` `node:22` and `.nvmrc` 22 make the cloud and your Mac agree; `/api/health` reports both the version and the commit. BD's side door is closed here too.
3. **Scripts that can reach production refuse an empty target,** and print the site they will work on as their first line, before `graph.js` is loaded.
4. **One team list.** Today the delivery teams are written in four places; Canal, Delta and Estuary had to be added to each on 19 November 2026. `api/src/lib/teams.js` holds them once until BD reads the Intranet's `Teams` in Lesson 28. The `DeliveryPool` column becomes plain text by hand, development first, so adding a team needs no column change, and the screen says "Delivery team".

**Do.** P0.16, P0.17, P0.18 and P0.21, then P0.20: merge and check every P0 Verify line on production.

**Check.** A production dry run of `provision.js` reports nothing to create; `/api/health` reports Node.js 22; `--env=` stops each script; a Delta handover saves and mails delta@; every P0 Verify line passes.

**Gotcha.** Changing a choice column to text keeps the stored values, but any code that compared against the old choice list must now check against the team list instead.

**Note to Memory.** What `provision.js` will and will not change; the date P0 was closed.

### Quiz 8

1. Who can publish a change to the live Intranet, how, and what stops a teammate's push from publishing?
2. A change broke the exam page. Give the two commands that undo it, and what you check afterwards.
3. What is injection, and what does `lit()` do about it?
4. Why did the 999-row limit not show up in testing?
5. A handover failed after writing its milestones. What should the user see, and what should a second attempt do?
6. You changed a column to `note` in a schema file and ran `provision.js`. Is the production column now multi-line?

---

## Assets: Lessons 19 to 21 (P5, 1 February to 5 March 2027)

### Lesson 19, scheduled jobs and nightly backups (P5.1)

**Concept.** Some work happens with nobody clicking: closing exam sittings whose time ran out, mailing items due, and backing up. Static Web Apps' Functions answer web requests only, so each job is a route, `/api/jobs/<name>`, and a GitHub workflow, `jobs.yml`, calls it on a schedule with the app's `JOBS_KEY`. The key is compared in constant time (`crypto.timingSafeEqual`), so a guesser learns nothing from how long a refusal takes, and it can trigger its job and read nothing. Schedules are in UTC: 02:00 IST is `30 20 * * *`, the evening before in UTC. Runs can be late or skipped, so every job is **idempotent** and catches up. A request ends at about 45 seconds, so a long job works in slices and the workflow calls again until it reports nothing left. A job that fails fails its run, and GitHub mails the person who last changed the schedule.

The **nightly backup** writes every list of the app's own site as JSON into its `Backups` library, keeping 35 daily and 12 month-end folders. `restore.js` reloads one list from a backup; records link by issued IDs, not SharePoint's item IDs, so links hold; `Sequences` is never restored below the highest number already issued, or P-Codes would repeat.

**Do.** P5.1: `shared/api/backup.js` in `perfact-platform`, tested, tagged `shared-v1.1`; each app syncs it; `jobs.yml` in `perfact-bd`, `perfact-intranet` and `perfact-assets`; each `JOBS_KEY` made with `openssl rand -base64 32`, put in the app's settings and the repository's secrets, never anywhere else. Then a restore drill on development: delete a test list, recreate it with `provision.js`, reload it with `restore.js`.

**Check.** P5.1's Verify line: a night's backups in each library; two runs give one result; the drill restores every row.

**Gotcha.** Rotating `JOBS_KEY` in the app but not in the repository (or the reverse) makes every job return 401 from that night.

**Note to Memory.** Each job, its schedule in IST and UTC; where backups live; the drill's result and date. Put the next drill in the calendar, three months on.

### Lesson 20, list-level grants; the Assets lists (P5.2, P5.3)

**Concept.** Assets must read the directory on the Intranet site, but must not read anything else there, such as exam results. A **list-level grant** (`Lists.SelectedOperations.Selected`) gives one app read on one list. `perfact-platform/provisioning/access.json` is the **sharing register**: for each shared list, its owner, readers, columns, whether it holds money, approval and review date. No grant exists outside it, and `grants.js` applies it. A list-level grant breaks the list's permission inheritance, so the owner is granted `write` on that list explicitly or it loses its own list. The development identity can write everywhere on development, so the reader test uses a temporary registration with no site grant, deleted afterwards.

**Do.**

1. P5.2: the directory lists in `access.json` with Assets and BD as readers; `grants.js --dry-run`, then for real; the temporary registration test.
2. P5.3: Assets' `schema/` from the draft's `seed.js`, without the "SSID Password" and "License Key" fields; device fields such as IP, MAC, SIM and IMEI only where the Admin head says they are needed, marked CONFIDENTIAL and never on labels. `provision.js` on `assets-dev`.

**Check.** P5.2 and P5.3's Verify lines: the owner still writes; the temporary reader reads its list only; Assets reads `UsersRoles` and `ModuleAccess` and nothing else on the Intranet site; categories match the draft with no password or key field.

**Gotcha.** A site-wide read grant would expose every list on that site, exam results included. Readers get list-level grants only.

**Note to Memory.** The three sharing rules, and the inheritance test result.

### Quiz 9

1. Write the GitHub schedule for 02:00 IST every night.
2. A job runs twice in one night. What must still be true?
3. A list is deleted by mistake. Give the two ways back, and when each applies.
4. Why is `Sequences` never restored below the highest number issued?
5. What is in the sharing register, and what is never granted outside it?
6. Why does the reader test need a temporary registration?

### Lesson 21, Assets screens, reviewing a teammate's work, going live (P5.4 to P5.6)

**Concept.** The Admin draft is an Express server with its own passwords, a SQLite file, a OneDrive sync and a default password. Its 34 routes become Functions that check the company sign-in; the screens move onto the shared sign-in and, from shared v1.2, the design tokens, so Assets needs no restyling later. A QR label is only a web address: the item page still checks sign-in and role, so the label says where to go, not who may see. Adarsh builds the screens and the Excel template on branches; you build the routes that decide who sees what, and you **review** his work before it is merged. Reviewing means reading every changed line and asking: does it do what was asked, does anything leave the server that should not, is any secret, personal data or draft in it, and do the tests pass?

**Do.**

1. P5.4: the tokens, fonts, logo and `app.css` into `perfact-platform` as `shared-v1.2`; the routes, with tests for who sees what.
2. Review a branch: `git fetch`, `git log --oneline main..origin/<branch>`, `git diff main...origin/<branch>`. Read it all. Check it out locally, run `node --test api/test` and `check-repo.sh`, try it against `assets-dev`. Write your comments to Adarsh; when it is right, `git switch main`, `git merge --no-ff origin/<branch>`, push.
3. P5.5: `assets-prod` provisioned, the domain attached (sign-in address in Entra, then the DNS record, then attach), the Admin workbook loaded keeping its codes.
4. P5.6: one office from 22 February, all offices by 5 March 2027; the draft's copy marked retired.

**Check.** P5.4 to P5.6's Verify lines: staff open their own laptop and no one else's cost; no route takes a password; labels print and scan on a phone; counts match the workbook; the Admin team works from the app.

**Gotcha.** A branch that "only changes screens" can still add a file under `web/` that should never be published. Read the list of files first (`git diff --stat`), then the lines.

**Note to Memory.** What you look for when reviewing; the go-live dates.

---

## BD's work orders and Accounts: Lessons 22 to 27 (P4, 8 March to 28 May 2027)

### Lesson 22, several work orders under one P-Code (W1, W2)

**Concept.** Today a project has one acceptance row and one set of milestones. In practice a client sends more than one order under the same project: an additional study, a later order, a renewal of recurring work (CTE, CTO, dust audit, compliance). Each has its own number, date, value and milestones, and starts its own billing. Accounts bills by order, so the model is built before Accounts. The new list `WorkOrders` (BackendSchema.md, section 5.3) holds one row per order; its ID is the P-Code and the order's number, `PE27nnnn-W01`, which needs no sequence because the P-Code is never re-issued. Milestones and ledger rows gain `WorkOrderID`. `AcceptanceRegister` stays one row per project for the client's tax details. A **migration** turns each existing project into its order `-W01`: export first, dry run first, development first, and a script that finds nothing to do when run again.

**Do.**

1. W1: the list and the new columns on development, then production (schema before code); `scripts/migrate-work-orders.js`, dry run on development, for real, then the same on production after a fresh export.
2. W2: billing start and handover write the order first, then its milestones, then ledger rows; a repeat completes what is missing.

**Check.** W1 and W2's Verify lines: orders equal acceptance rows; each order's milestones total 100 per cent and their amounts its value; a new project gets `-W01`; a repeat never duplicates.

**Gotcha.** `WorkOrderValidity` was free text. Only values that are real dates are converted; the rest are listed for BD to decide, never guessed.

**Note to Memory.** Why the order ID needs no sequence; the migration counts.

### Lesson 23, BD's share lists and publishing (W3, W4)

**Concept.** BD becomes the first app to share. After every write, `publish(pcode)` rebuilds that project's rows in BD's share lists, carrying only the columns in the register. Money goes only in `ShareCommercials` (one row per P-Code) and `ShareWorkOrders` (one row per order), which only Accounts and MIS may read; `ShareMilestones` carries each milestone's order but no amount. If a publish fails, the save still succeeds; the nightly job republishes changed projects, works through every project once a week, and writes a heartbeat in `ShareStatus`, which readers show as "as of". BD's own grant drops from `manage` to `write`, since only provisioning creates lists.

**Do.** W3: the lists in `access.json` and `schema/`, `provision.js`, `grants.js`; BD's permission changed by deleting it and creating it again with `write` (PATCH did not change the role when BD's grant was raised). W4: `publish`, the nightly republish, the heartbeat; the register test, which fails if `publish` writes a column `access.json` does not list.

**Check.** W3 and W4's Verify lines: `grants.js --dry-run` finds nothing; only Accounts and MIS can read the two money lists; BD saves and cannot create a list; no amount in `ShareProjects`, `ShareHandovers` or `ShareMilestones`; heartbeats under 26 hours.

**Gotcha.** A share list is derived, so its rows may be deleted and rebuilt; the source lists never are.

**Note to Memory.** What `publish` does; what the heartbeat is for; the date BD dropped to `write`.

### Quiz 10

1. A client sends a second order for an additional study. What new rows appear in BD, and what is the order's ID?
2. Why are work orders built before Accounts?
3. A publish fails after a save. What does the user see, and when is the share row right again?
4. Which share lists carry money, and who may read them?
5. Why did BD's grant drop from `manage` to `write`?

### Lesson 24, Accounts: source, lists, numbers and the workflow on the server (P4.1 to P4.4)

**Concept.** The CSO's draft is one built page. Only **source** is committed, the files a person edits, never a built bundle, so every change can be read. Its records go into one generic list with JSON data, plus columns lifted out for filtering. Numbers issued in the browser clash when two people save at once, so the server issues them from `Sequences` with an ETag. People act through **capacities** (Requester, Maker, Checker, Approver, Admin, ViewerMgmt, AccountOwner) in `ModuleAccess`, never through first names in code. The workflow is a **state machine**: a list of statuses and the moves allowed from each, enforced on the server, with four different people as requester, maker, checker and approver, and authority by amount.

**Do.** P4.1 to P4.4. No Accounts staff time is needed until May; questions to them were answered by 19 February.

**Check.** P4.1 to P4.4's Verify lines: no built bundle in the repository; two simultaneous saves never share a number; a team head confirming scope sees no amount; a forged approval is refused.

**Gotcha.** A rule that lives only in the page can be skipped by calling the API directly. Every rule of the draft is re-made on the server.

**Note to Memory.** The state machine for an invoice, as a small table.

### Lesson 25, notices, mapping, the bill request queue, publishing status (P4.5 to P4.8)

**Concept.** A notice recorded as queued is not a notice sent; the outbox records each and the daily job resends failures. The bill request queue, "Achieved, not yet billed", is computed from what Projects publishes, one request per milestone, with the planned amount and the client's order number from `ShareWorkOrders`; until Projects is live, makers raise requests by hand. Accounts then publishes one row per milestone per invoice: `ShareInvoiceStatus` without amounts for BD, Projects and MIS, and `ShareReceivables` with amounts for BD and MIS only.

**Do.** P4.5 to P4.8.

**Check.** Their Verify lines: a failed notice goes once on retry; one request per milestone, a second run none, a Cancelled P-Code none; a repeated approval adds nothing; `ShareInvoiceStatus` has no amount.

**Note to Memory.** Why one invoice can need two rows in the share lists.

### Quiz 11

1. What is a state machine, in one sentence?
2. Why must the approver differ from the maker and the checker?
3. What does idempotent mean, with an example from bill requests?
4. Why are numbers issued by the server rather than the page?
5. A notice shows Queued for a day. Where do you look?

### Lesson 26, imports, tests and access (P4.9 to P4.11)

**Concept.** Tally exports are loaded in batches of 20, inside the 45-second limit; a file's **hash** (a fingerprint of its bytes) refuses the same file twice. Differences from Tally become exceptions for a named owner, never silent overwrites. The draft's 31 checks become tests, with transitions, authority, numbering, scoping and money visibility, and run before every publish. "Assignment required" on `Perfact Accounts` means Microsoft's sign-in itself stops anyone not assigned, before the app's own checks.

**Do.** P4.9 to P4.11.

**Check.** Their Verify lines: a full company loads; the same file twice is refused; all tests pass in the workflow; an unassigned account is refused.

### Lesson 27, pilot, parallel run, go-live (P4.12 to P4.14)

**Concept.** A **pilot** proves the workflow with real people on one company. A **parallel run** proves the figures: two weeks of the old way and the new side by side, each difference explained. After go-live, BD stops writing invoice and payment columns, keeping them as history, and closure reads receivables from Accounts. Nothing is merged to `perfact-accounts` in the last three working days of a month or during the March close.

**Do.** P4.12 to P4.14, with the Accounts team and the CSO.

**Check.** The pilot signed off; differences explained; the first week's work done in the app; no BD route writes the old columns.

**Note to Memory.** The go-live date and the quiet periods in the calendar.

### Quiz 12

1. What does a pilot prove, and what does a parallel run prove?
2. Tally and the tracker disagree on an invoice. What does the import do?
3. Why is Accounts' production app set to "Assignment required"?
4. When may nothing be merged to `perfact-accounts`, and why?

---

## Later phases, outlines (taught in full when reached)

### P2, BD's further work: Lessons 28 to 31 (24 May to 30 July 2027)

| Lesson | Steps        | Concepts to learn first                                                                                                                                                                                                                                                                                                               |
| ------ | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 28     | P2.1, P2.2   | BD onto the shared code and the Intranet's directory, with a rehearsed rollback; its own address in the domain order; the policy report-only, then enforced. The project page as an allow-list: a field named nowhere is never sent; Admin edit with old value, new value, who and why; identity fields locked; Cancelled versus Lost |
| 29     | P2.3, P2.4   | The management dashboard and won-lost by team; follow-ups as a dated log with a next date and one daily digest per owner; stall flags computed from days in stage, with nothing stored                                                                                                                                                |
| 30     | P2.5 to P2.7 | Adding an order on screen; an agreed out-of-scope decision becoming an Additional order; renewal alerts that repeat weekly until answered and send once per week however often the job runs; billed and unbilled by team from Accounts' share lists, dates for team heads, amounts for those who may see money                        |
| 31     | P2.8, P2.9   | Historical migration: map, check old P-Codes against new and the legacy counter, dry run, load, republish; the freeze                                                                                                                                                                                                                 |

**Quiz 13.** (1) Why does a follow-up not clear a stall flag? (2) A renewal alert job runs three times in a night. How many mails go? (3) Why is the project page built from an allow-list, not a block-list? (4) What four facts does each `ChangeLog` row hold?

### P3, the rest of the Intranet: Lessons 32 and 33 (indicative, August to September 2027)

| Lesson | Steps        | Concepts to learn first                                                                                                                                     |
| ------ | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 32     | P3.1 to P3.4 | Design tokens as named values; the common header and launcher from the directory; the homepage at intranet.perfactgroup.in; directory admin held by IT only |
| 33     | P3.5 to P3.8 | A form described as data, read by browser and server; one engine for many forms; the nightly integrity report; the policy kept enforced                     |

**Quiz 14.** (1) Why do apps use token names instead of colour codes? (2) What does the integrity report look for? (3) What is the advantage of one form engine over ninety pages?

### P6, Forms: Lessons 34 and 35 (indicative, September to December 2027)

| Lesson | Steps        | Concepts to learn first                                                                                                             |
| ------ | ------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| 34     | P6.1, P6.2   | Mail to roles held in `Teams`, never to people in code; one form end to end first                                                   |
| 35     | P6.3 to P6.5 | Batches by use; owners sign off each form; TF07 and TF22 as interim forms; archiving the old sheet; Apps Script off in January 2028 |

**Quiz 15.** (1) Why does a form with no use in a year go to its owner rather than straight to retirement? (2) Why are TF07 and TF22 rebuilt as interim forms?

### P7, Projects: Lessons 36 to 39 (indicative, October 2027 to February 2028)

| Lesson | Steps         | Concepts to learn first                                                                                                              |
| ------ | ------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| 36     | P7.1 to P7.3  | Building only after the owner settles the rules; a test proving no money column exists; the intake queue, where reading never writes |
| 37     | P7.4, P7.5    | The working model's checks on import; the P-Code and the PARIVESH number never confused; a pilot with one team                       |
| 38     | P7.6, P7.7    | One update per project per week; a second person's check; working-day counts; milestones grouped by work order                       |
| 39     | P7.8 to P7.10 | Milestone achieved as the bridge to Accounts, with proof and no amount; four weeks of parallel running                               |

**Quiz 16.** (1) Why does opening the register page never create a record? (2) Why are the P-Code and the PARIVESH number kept apart? (3) Write the GitHub schedule for Mondays at 09:00 IST.

### P8, MIS: Lessons 40 and 41 (indicative, March to May 2028)

| Lesson | Steps        | Concepts to learn first                                                                                                                      |
| ------ | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| 40     | P8.1 to P8.3 | Reading ten share lists and writing only snapshots; assignment required; totals computed in the Functions; "as of" from the oldest time used |
| 41     | P8.4 to P8.6 | A frozen monthly copy for trends; a stored read model only if a view is slow; the handbook chapter                                           |

**Quiz 17.** (1) Why does MIS keep no live copy of other apps' data? (2) A view is slow. What are the two remedies, in order?

---

# Part C, running the system after the build

## Where to look when something breaks

| Symptom                                           | First place to look                                                                              | Usual cause                                                                                                                                                      |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A push did not publish                            | The repository's Actions tab, the run's log                                                      | A test failed; the repository check refused a file; `shared.lock` does not match; the push was not yours; the deploy token was reset without updating the secret |
| Published, but the site shows the old version     | `/api/health`'s commit                                                                           | The run failed after publishing at the health step; the browser's cache                                                                                          |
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

## Routine tasks

1. **Publish a change.** Read it; merge to `main`; push; watch the run; compare `/api/health`'s commit with `git log -1`.
2. **Undo a change.** `git revert <commit>`, push, check `/api/health`.
3. **Add a teammate to one repository.** Settings, Collaborators, for that repository only; remove him when the task ends.
4. **Add a person.** Directory admin on the Intranet (until P3, by script): main role, team, app and capacity rows; for Accounts and MIS, also assign in Entra.
5. **Remove a person.** Deactivate once in the directory; disabling the Microsoft account ends sign-in everywhere. If they could push, reset each repository's deploy token and `JOBS_KEY` the same day.
6. **Add a column.** Schema file first; `provision.js --dry-run` on development, then for real, then production; then merge the code. If another app should see it, the register first, then the share list, then `grants.js`.
7. **Take a shared fix.** Tag it in `perfact-platform`; in each app, `sync-shared.sh <tag>`, test, merge.
8. **Rotate the secrets.** All registrations end on one date in the credential calendar; rotate each in the Lesson 1 order; deploy tokens and job keys yearly, when a pusher leaves, and after any unexplained run.
9. **Restore.** One wrong entry: the app's own edit, from `ChangeLog`. One deleted item or list: the site recycle bin within 93 days. One damaged list: `provision.js`, then `restore.js` from last night's backup.
10. **Every Friday.** Read the week's Actions runs for anything unexplained; check the Actions minutes; check last night's backups exist.
11. **Every quarter.** A restore drill on development.
12. **Change the exam's time or pass mark.** On HR's request, edit the Intranet's `Settings`; every sitting keeps the values it was given.
13. **Change the question bank.** When no sitting is in progress, `exam-import.js --dry-run`, then for real, then `--check-key`; record the bank version in `Memory.md`.

## Handing over to a successor

1. Admin rights: Entra; the Azure subscription; the seven GitHub repositories; the SharePoint sites; Exchange; HR's exam folder, through HR.
2. Where secrets live: each app's settings and the password manager; each deploy token and job key also as a secret of its one repository; never anywhere else.
3. The documents in `perfact-platform/docs/`, read in this order: PRD, Architecture, this walk-through, then the rest. README and Memory from IT's SharePoint library.
4. The open decisions and items to verify in README.

---

# Part D, quiz answers

**Quiz 1.** (1) BD stopped working for everyone, from the deletion until the new secret was in production. (2) Anyone who cloned the repository while it was public still has the secret; only rotation makes their copy useless. (3) Static Web Apps publishes everything in that folder as the website, whatever the repository's visibility. (4) Every preview ran untested code with the production secret and site, at an address anyone could open. (5) Today anyone who pushes to `main` of the old repository; from Lesson 4, only a push by the IT Head to `perfact-bd`'s `main`, because the workflow runs only for his account.

**Quiz 2.** (1) It had been public several times; its history holds a rotated secret, a billing CSV and old logbooks; and its published folder held drafts and staff data. (2) Clone, fork, import, template and subtree split carry history; `git archive` (or copying files) does not. (3) Read the key with the developer tools; clear browser storage and sit again; edit the result mail; sit under someone else's typed name. (4) Whoever shuffles knows where the correct option went, and the page must never know. (5) Old: progress lived in that laptop's browser and was lost, while the timer kept running. New: answers are on the server, and the same sitting opens elsewhere with the time left. (6) Opening the register changes nothing; marking is an action, HR's Close or the job.

**Quiz 3.** (1) The API's response still carried the amount, visible in the Network tab; it is now removed where the response is built, by an allow-list per role. (2) Its counter stopped at 4095 and production issues from 4096, so one more legacy lead would duplicate a live P-Code. (3) The mail step, after the records; Application Insights shows "mail not sent" with the reason. (4) Sends every mail to one tester's address; never in production. (5) Nine; ten; Assets, Projects and MIS. (6) Choosing GitHub makes Azure commit its own workflow that publishes on every push and builds previews.

**Quiz 4.** (1) Refused with 401, because its audience is BD's client ID, not the Intranet's. (2) Our registrations are single tenant, so Microsoft's sign-in refuses outside accounts; the Free plan's built-in sign-in admits any Microsoft or GitHub account. (3) Its RBAC scope, `IntranetDevSenders`, covers only the test mailbox. (4) A site grant needs `Sites.FullControl.All`, which no app holds; the IT Head makes it in Graph Explorer. (5) They give isolation: one app's outage, bad publish, broken list or leaked secret stays in that app. They do not give a second copy of the data: a wrong entry reaches every reader by the next morning, so backups are separate.

**Quiz 5.** (1) A Static Web App publishes only its own repository's files, and a pinned copy means a change in `perfact-platform` reaches an app only when that app is tested with it. (2) The workflow finds the fingerprint changed and fails; he should fix it in `perfact-platform`, tag a new version and sync it. (3) The built-in sign-in for Microsoft and GitHub accounts, which on the Free plan admits anyone with such an account. (4) By about 10:05, when the five-minute role cache expires. (5) No; `provision.js` never changes an existing column. Fix it by hand on the site and in the schema file.

**Quiz 6.** (1) Signature, issuer, audience, expiry and the email's domain; 401. (2) So the same files serve development and production, with nothing environment-specific written in. (3) The bank holds every answer and is CONFIDENTIAL, so it never belongs in a repository, and HR stays its owner. (4) That each paper holds the right questions with the right correct option, because two separately made sources agree. (5) `require` would run HR's file with every power Node has; the empty context gives it nothing to reach.

**Quiz 7.** (1) The ETag: the second write gets 412, reads again, finds the sitting completed and returns the same result; only the write that completed it sends the mail. (2) A slow network can deliver an answer chosen in time a few seconds late; short, so the timer still means something. (3) The test that no joiner's response holds a correct option: add the correct option's position to the start response and watch it fail. (4) Five minutes less than the truth; the page measures the gap between the server's time from `start` and its own clock, and counts with it. (5) A mail sent first could report a result never stored; the sitting records when it was mailed, so a repeat sends nothing.

**Quiz 8.** (1) Only the IT Head, by pushing to `main` (or `dev` for development); the workflow runs only when the pusher is his account, so a teammate's push publishes nothing until he merges it. (2) `git revert <commit>` and `git push`; then `/api/health` shows the new commit and the page works. (3) A crafted value changing the query it is placed in; `lit()` doubles every quote so the value can only be a value. (4) Test data never passed 999 rows. (5) "Part of this was saved"; a second attempt completes the missing records once. (6) No; change it in list settings too.

**Quiz 9.** (1) `30 20 * * *`. (2) The second run changes nothing and sends nothing. (3) The site recycle bin within 93 days, if it was deleted; otherwise recreate it with `provision.js` and reload it with `restore.js` from last night's backup. (4) Numbers already issued would be issued again, so two projects would share a P-Code. (5) Each shared list's owner, readers, columns, money flag, approval and review date; no grant is ever made outside it. (6) The development identity can write to every development site, so it cannot show that a reader is refused.

**Quiz 10.** (1) A `WorkOrders` row `PE27nnnn-W02` of Kind Additional, its milestones totalling 100 per cent, and its ledger rows. (2) Accounts raises bills against orders and quotes the client's order number, so the model must exist first. (3) A successful save; the share row is right after the next nightly run, or at once on the project's next write. (4) `ShareCommercials`, `ShareWorkOrders` and, from Accounts, `ShareReceivables`; only BD, Accounts and MIS. (5) Only provisioning creates lists; `write` is the least BD needs.

**Quiz 11.** (1) A list of statuses with the moves allowed from each. (2) Different people must each agree, so no one raises and approves their own payment or invoice. (3) Running it twice has the effect of once: a second nightly run creates no second bill request for the same milestone. (4) Two browsers saving at once would take the same number; the server's ETag check stops that. (5) `AccountsOutbox` and the `outbox` job's run.

**Quiz 12.** (1) A pilot proves the workflow with real people; a parallel run proves the figures against the old way. (2) Tally's figure is stored and the difference becomes an exception for a named owner. (3) Microsoft's sign-in stops anyone not assigned before the app is reached. (4) In the last three working days of a month and during the March close, when the Accounts team cannot absorb a fault.

**Quiz 13.** (1) Talking to the client does not move the proposal; only a stage change does. (2) One, because the alert is stamped and moved on seven days. (3) A column added later stays private until someone decides who may see it. (4) Old value, new value, who and why, with when.

**Quiz 14.** (1) The look changes in one place and stays the same across six apps. (2) Projects awaiting an Admin Head, handovers not taken up, milestones not billed, records for unknown or Cancelled P-Codes, invoices for unknown milestones, stale heartbeats, access changes. (3) Rules, mail and storage are built and fixed once.

**Quiz 15.** (1) Zero use may mean the page was broken, not that the need has gone. (2) Projects comes after the forms, so milestone achieved is not live before Apps Script is switched off; the interim forms retire when it is.

**Quiz 16.** (1) Reads must be safe to repeat; creating records belongs to a deliberate action or the job. (2) They identify different things, and confusing them sends work to the wrong project. (3) `30 3 * * 1`.

**Quiz 17.** (1) A second store drifts from the owners' data and gives management two versions of the truth. (2) First a five-minute cache in the Function; then, only if still slow, a stored read model.
