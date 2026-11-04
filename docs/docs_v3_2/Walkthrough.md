# Walkthrough.md, the teaching walk-through

| Control        | Value                                         |
| -------------- | --------------------------------------------- |
| Document       | PG/INT/IT-WLK-001                             |
| Revision       | v2.1, 04-Nov-26. Supersedes v2.0 of 03-Nov-26 |
| Owner          | IT                                            |
| Approver       | IT Head                                       |
| Classification | INTERNAL                                      |

**Changes from v2.0.** The COO's New Joiner Exam is now the first thing built, as phase PE, so it is also the first thing taught: Lessons 4 to 14 build it from start to finish and teach, at small scale, every idea the larger apps need. BD orientation follows as Lessons 15 and 16, then the rest of P0, P1 and P2, and outlines for Assets, Accounts, the rest of the Intranet, Forms, Projects and MIS, in the order of 4 November 2026. Lessons and quizzes are renumbered; none had been carried out except the first step of Lesson 1. Part A is ordered to match.

## 1. How to use this document

This is the teaching companion to ImplementationPlan.md. The plan says what to build and how to check it; this document teaches the idea behind each step first, in plain language, so that whoever maintains the apps later understands why they work the way they do and can debug them.

**The teaching loop, for every step:**

1. **Concept.** What we are doing, why, and the picture to hold in mind. Taught before any command is typed.
2. **Do.** You carry out the step yourself, on your own machine and accounts. The assistant guides and drafts code; it never touches the systems.
3. **Check.** We confirm the result against the step's Verify line in ImplementationPlan.md.
4. **Gotcha.** The one mistake that most often catches people on this step.
5. **Note to Memory.** Two or three lines in `Memory.md`, in your own words, under that day's entry. Writing it yourself is what shows it has been understood, and it is what a successor will read.

**Quizzes** come after every two or three lessons. Answer from memory, without looking. A shaky answer means we revisit before building on it. Answers are in Part D, for successors checking themselves later.

**Level of detail.** Lessons 1 to 31 (the urgent work, the exam, BD orientation, the rest of P0, P1 and P2) are written in full. Later lessons name their concepts and are taught in full when we reach them, once the decisions they wait on (README) are made.

**Where things live.** `Memory.md` and `README.md` are CONFIDENTIAL and are kept in IT's SharePoint library and the project workspace, never in the repository. This walk-through is INTERNAL and lives in `docs/`.

## 2. Part A, what to study

You do not need all of this before starting. Study each tier a little ahead of the lessons that need it: about 40 hours in all, at your own pace, alongside the build.

**What to study first.** Before Lesson 4, about eight hours: Tier 1 entire, and from Tier 3 the JavaScript basics and the browser's developer tools. Before Lesson 7, Tier 2. Lessons 1 to 3 need nothing beforehand; each concept is explained as it comes.

| Tier                       | Topics                                                                                                                                        | Before lesson                     | Hours | Where to learn                                                                                                         |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- | ----- | ---------------------------------------------------------------------------------------------------------------------- |
| 1. The ground              | How the web works; HTTP methods and status codes; JSON; time in UTC; Git and GitHub                                                           | 4                                 | 6     | MDN "Learn web development"; Pro Git, chapters 1 to 3; GitHub Skills                                                   |
| 2. Identity and security   | Sign-in and tokens; app registrations; delegated and application permissions; secrets and their rotation; least privilege; the trust boundary | 7 (the idea of a secret before 1) | 5     | Microsoft Learn, "Microsoft identity platform"                                                                         |
| 3. The browser             | JavaScript essentials, `async` and `await`, `fetch`, modules; the developer tools; HTML forms; CSS basics; accessibility basics               | 4                                 | 8     | javascript.info, part 1; MDN; Chrome DevTools documentation                                                            |
| 4. The server              | Node.js; Azure Functions; Static Web Apps; logs and the KQL query language                                                                    | 6                                 | 5     | Microsoft Learn, "Azure Functions" and "Azure Static Web Apps"                                                         |
| 5. The data                | SharePoint lists; Microsoft Graph; OData filters; data modelling; Selected permissions; ETags                                                 | 8                                 | 6     | Microsoft Learn, "Microsoft Graph", "Overview of Selected permissions in OneDrive and SharePoint"                      |
| 6. Many apps, one company  | Ownership of data; sharing by publishing; queues between systems; idempotency; jobs that may run twice                                        | 25                                | 4     | Architecture.md, sections 6 to 9, read slowly                                                                          |
| 7. Releases and operations | Azure subscriptions and budgets; signed Git tags; GitHub Actions; DNS and custom domains; monitoring and backups                              | 6 (subscriptions), 14 (signing)   | 3     | Microsoft Learn, "Cost Management budgets" and "Custom domains in Azure Static Web Apps"; Pro Git, "Signing your work" |
| 8. The business            | Accounts basics for the tracker; the EIA process for Projects                                                                                 | 34                                | 3     | The CSO's Accounts draft help pages; the COO's P13 Project Desk guide                                                  |

### Tier 1, the ground

1. **Client and server.** The browser (client) asks; a computer elsewhere (server) answers. Every click that loads or saves data is a request and a response.
2. **HTTP.** GET reads, POST creates or acts, PUT replaces something, PATCH changes part of something, DELETE removes. Status codes: 200 OK, 201 created, 400 your input is wrong, 401 who are you, 403 you may not, 404 not found, 409 conflicts with the current state, 412 someone changed it since you read it, 429 slow down, 500 the server broke.
3. **Headers and body.** Headers carry information about the request (who you are, what format); the body carries the data.
4. **JSON.** Objects `{ }`, arrays `[ ]`, strings, numbers, true or false, null. Every API in the apps speaks it.
5. **Time.** Servers keep time in UTC and store it as ISO 8601 text (`2026-12-07T05:30:00Z` is 11:00 in India). A deadline is a fixed moment, not "40 minutes on whatever clock the device has".
6. **DNS and HTTPS.** DNS turns `bd.perfactgroup.in` into a server address; HTTPS encrypts the conversation.
7. **Git.** A commit is a saved snapshot; a branch is a line of work; a pull request asks for a branch to be reviewed and merged; a tag names one commit; history is permanent unless deliberately rewritten.

You know it when you can explain the difference between 401 and 403, and why deleting a file in Git does not remove it from history.

### Tier 2, identity and security

1. **Entra ID** is Microsoft's directory of people and apps. An **app registration** is an app's identity in it, with a client ID (public) and client secrets (private, like passwords).
2. **Two sign-in flows.** People sign in through the browser (the authorisation-code flow, run by MSAL). The Functions sign in as the app itself (client credentials, using a secret).
3. **Tokens.** After sign-in, Entra issues an access token: a signed JSON Web Token with three parts, header, claims and signature. Claims say who (email), for which app (audience), from whom (issuer) and until when (expiry). Anyone can read a token; only Entra can sign one.
4. **Permissions.** Delegated permissions act as the signed-in person; application permissions act as the app. `Sites.Selected` lets an app reach only the sites it is granted; `Lists.SelectedOperations.Selected` only the lists it is granted.
5. **Least privilege.** Give each identity the smallest power that does its job, so a leak opens as little as possible.
6. **The trust boundary.** Everything sent to a browser is in the user's hands: they can read it, change it while it runs and send back anything they like. What must not be changed stays on the server.

You know it when you can say why the browser never holds a client secret or an answer key, and why each app accepting only tokens for itself matters.

### Tier 3, the browser

1. JavaScript: variables, functions, objects, arrays; `async` and `await`; `fetch` to call an API; `import` and `export` between files.
2. The DOM: how a script reads form fields and changes the page.
3. **The developer tools** (F12): Elements (the page as built), Console (run JavaScript in the page), Sources (every file the page loaded), Network (every request and response, headers and body), Application (browser storage). Lesson 4 uses all five.
4. HTML forms: inputs, selects, labels, required fields.
5. CSS: custom properties (`--pf-color-text`), the box model, flexbox and grid, media queries for phones.
6. Accessibility: contrast, keyboard focus, labels, why colour alone never carries meaning.

### Tier 4, the server

1. Node.js runs JavaScript outside the browser; `require` loads a module; `process.env` holds settings.
2. Azure Functions: small pieces of code that run when a request arrives. The managed Functions inside Static Web Apps answer web requests only, and each request must finish within about 45 seconds.
3. Static Web Apps: hosts an app's pages and runs its Functions under `/api`.
4. Logs: `context.log` lines go to Application Insights, searched with KQL.

### Tier 5, the data

1. A SharePoint list is a table: columns with types, rows called items, indexes on the columns used for filtering.
2. Limits that matter: single-line text holds 255 characters; filters on lists over 5,000 items must use indexed columns; one Graph read returns at most 999 rows, and the rest come page by page.
3. Microsoft Graph is the single doorway to Microsoft 365 data: `/sites/{id}/lists/{name}/items`, filtered with OData (`$filter=fields/PCode eq 'PE27...'`). A value placed inside a filter must have its quotes escaped, or a crafted value changes the question asked.
4. Data modelling: one key per record, relationships by key (the P-Code), one to many (a project has many milestones), money as whole numbers of paise.
5. **ETags.** Every item carries a version tag. Writing with `If-Match: <etag>` succeeds only if nobody changed the item since you read it; otherwise 412. This is how two simultaneous saves are kept from overwriting each other.

### Tier 6, many apps, one company

1. **Ownership.** Every list has one app that writes it. Others may read what the owner shares, never write.
2. **Sharing by publishing.** The owner copies the columns others may see into a `Share` list on its own site. Readers get permission on that list only, so a mistake in a reader's code cannot reveal what was never shared.
3. **Queues between apps.** When BD hands over a project, nothing is pushed into Projects. Projects reads what BD published and shows what is waiting. "Sent, not yet taken up" is a real, visible state.
4. **Idempotency.** Running something twice has the same effect as running it once. Jobs and retries depend on it.

### Tier 7, releases and operations

1. Subscriptions and budgets: the free plan allows ten web apps per subscription, so development lives in a second one; a budget alerts before money is spent.
2. Development deploys from GitHub Actions; production is released by the IT Head from a signed tag, because the free GitHub plan cannot protect `main`.
3. Custom domains: add the address for sign-in, then the DNS record, then attach it to the app.
4. Monitoring and backups: where errors show up; what SharePoint keeps by itself; what the export script adds.

### Tier 8, the business

1. **Accounts:** an invoice and a receipt; GST registration and GSTIN; TDS deducted by clients; ageing of what is owed; payables; maker, checker and approver as different people; Tally as the books.
2. **EIA delivery:** ToR, public hearing, EIA upload, EC; PARIVESH and its proposal numbers; the Expert Appraisal Committee and state committees; ADS and EDS queries; the P13 Monday cycle.

## 3. The lessons

| Lesson   | Steps              | Title                                                           | Quiz after |
| -------- | ------------------ | --------------------------------------------------------------- | ---------- |
| 1        | P0.1, P0.3         | Lock the doors: repository private, leaked secrets rotated      |            |
| 2        | P0.2               | Cleaning the history                                            |            |
| 3        | P0.4, P0.5, P0.6   | Who can deploy, and what the site gives away                    | Quiz 1     |
| 4        | E1                 | The COO's exam: how a browser app works, and what it gives away |            |
| 5        | E1                 | Designing the server version on paper                           | Quiz 2     |
| 6        | E2                 | Subscriptions, budgets and two web apps                         |            |
| 7        | E3                 | Three identities, tokens and audiences                          |            |
| 8        | E4                 | Two sites, and who may grant access                             | Quiz 3     |
| 9        | E5                 | One repository, shared code, and a closed side door             |            |
| 10       | E6                 | Sign-in from end to end                                         | Quiz 4     |
| 11       | E7, E8             | Lists by script; loading the bank                               |            |
| 12       | E9                 | The server's rules, tests first                                 | Quiz 5     |
| 13       | E10, E11           | The pages and the result mail                                   |            |
| 14       | E12                | Signed releases, the first production release, HR's trial       | Quiz 6     |
| 15       | L0.1, L0.2         | BD orientation: the map, and the life of one request            |            |
| 16       | L0.3, L0.4, L0.5   | BD orientation: running it, reading logs, releasing a change    | Quiz 7     |
| 17       | P0.7, P0.8         | Escaping filter values; reading to the end                      |            |
| 18       | P0.9, P0.10, P0.11 | Honest partial saves; money kept from team heads; naming roles  | Quiz 8     |
| 19       | P0.12, P0.13       | Long links and placeholder references                           |            |
| 20       | P0.14, P0.15       | One issuer of P-Codes; no personal addresses in code            |            |
| 21       | P0.16 to P0.20     | Schema truth, runtime, script guards, documents, the release    | Quiz 9     |
| 22       | P1.2, P1.3, P1.4   | The other apps, identities and sites                            |            |
| 23       | P1.5, P1.6, P1.7   | BD into the shared layout                                       |            |
| 24       | P1.8, P1.11        | One staff directory for six apps                                | Quiz 10    |
| 25       | P1.9, P1.10        | The sharing register and list-level grants                      |            |
| 26       | P1.13              | The development and job workflows                               |            |
| 27       | P1.14 to P1.17     | Developers on development, BD's domain, the policy, the proof   | Quiz 11    |
| 28       | P2.1 to P2.4       | Publishing share lists                                          |            |
| 29       | P2.5, P2.6         | Cancelled projects; out-of-scope decisions                      |            |
| 30       | P2.7 to P2.9       | The all-forms project page, Admin edit, management view         | Quiz 12    |
| 31       | P2.10 to P2.12     | Migration, separate works, the freeze                           |            |
| 32, 33   | P5.1 to P5.6       | Assets                                                          | Quiz 13    |
| 34 to 37 | P4.1 to P4.14      | Accounts                                                        | Quiz 14    |
| 38 to 40 | P3.1 to P3.8       | The rest of the Intranet                                        | Quiz 15    |
| 41, 42   | P6.1 to P6.5       | Forms                                                           | Quiz 16    |
| 43 to 46 | P7.1 to P7.10      | Projects                                                        | Quiz 17    |
| 47, 48   | P8.1 to P8.6       | MIS                                                             | Quiz 18    |

---

# Part B, the walk-through

## The urgent work: Lessons 1 to 3 (P0.1 to P0.6, by 6 November 2026)

These come first because every day they wait is a day of exposure. They need no background: follow the steps, and each concept is explained alongside.

### Lesson 1, lock the doors (P0.1, P0.3)

**Concept.** Two doors were open. The repository could be read by anyone, and secrets that let a program act as the BD app have been seen outside Entra. A secret is the app's password: once it has been seen anywhere it should not be, assume someone else knows it. Making the repository private closes the door from now on, but it does not take back what was read while it was open: anyone who cloned the repository between 27 October and 4 November 2026 still has the secret in their copy. The only remedy for a leaked secret is to **rotate** it: make a new one, put it into production, check, and only then delete the old one, so the leaked value stops working. Deleting first breaks the live app until the new secret is in place.

**Do.**

1. GitHub, the repository, Settings, General, Danger Zone, Change visibility, Private. Done on 4 November 2026; no forks. Check the earlier repository of July 2026, `pmat101/perfact-intranet-26-27`, the same way: private or archived.
2. Entra admin centre, App registrations, the BD registration, Certificates and secrets. Note every secret listed by its description and expiry.
3. New client secret, 12 months. Copy its **Value** (not its Secret ID) straight into the Azure portal: `swa-perfact-intranet`, Settings, Environment variables, `CLIENT_SECRET`, Apply.
4. Open the BD dashboard and one project page. Both read from SharePoint with the app's own identity, so they load only if the new secret works.
5. Delete every other secret on the registration, including the developers' and the two exposed ones (README, items to verify, 3). Put the new secret's expiry date in the credential calendar (an Outlook event with reminders a month and a week before); every later secret is made to end on this date.
6. Entra, Sign-in logs, Service principal sign-ins, filtered to this application since 27 October 2026. Look for addresses that are not Azure's.

**Check.** Signed out, in a private browser window, the repository address returns 404. Entra lists one secret, created today. BD works. The sign-in log shows nothing unexplained.

**Gotcha.** The secret's value is shown once. Copy it straight into the setting, never into a chat, a note or a file in the repository. A developer's local copy stops working after step 5; that is intended until Lesson 27 gives them their own identity.

**Note to Memory.** Why private is not the same as safe, the four rotation steps in order, the new secret's expiry date, and what you found in the sign-in log.

### Lesson 2, cleaning the history (P0.2)

**Concept.** Git keeps every version of every file. Deleting a file in a later commit hides it from the current files, but anyone can still open the commit that added it. `git filter-repo` rewrites history so the file never existed. Rewriting changes every commit's identity, so everyone must clone again, and copies made before (forks, other people's clones, GitHub's own cached views) still hold the old history.

**Do.**

1. On your machine, install `git-filter-repo`.
2. `git clone --mirror` the repository into a new folder.
3. Run `git filter-repo --invert-paths` with one `--path` for each item in ImplementationPlan.md, P0.2.
4. `git push --force --mirror` back to GitHub.
5. Ask Adarsh and Ayush to delete their clones and clone again; nobody pushes from an old clone.
6. Ask GitHub Support to remove cached views of the old commits, since pull-request references and cached pages are outside your reach.

**Check.** On a fresh clone, `git log --all -- <each path>` prints nothing, and the old commit's GitHub address returns 404.

**Gotcha.** One push from an old clone puts everything straight back. Rotation (Lesson 1) comes first because history cleaning can never be certain: assume the secret was copied.

**Note to Memory.** Why "deleted" is not "gone" in Git, and the date the history was cleaned.

### Lesson 3, who can deploy, and what the site gives away (P0.4, P0.5, P0.6)

**Concept.** Today a GitHub workflow deploys BD on every push to `main`, and builds a preview, with production's settings, for every pull request. Anyone who can push can therefore change the live site, and every preview runs untested code with the production secret. From now on production changes only when the IT Head releases it by hand from a tag. Separately, the Admin draft sits inside `app/`, and everything in `app/` is published as a web page, so its code and default password can be downloaded from the live BD address.

**Do.**

1. Delete `.github/workflows/azure-static-web-apps-delightful-hill-04d74c200.yml` and its GitHub secret.
2. Azure portal, `swa-perfact-intranet`, Manage deployment token, Reset; keep the new token only in the password manager.
3. Turn previews off with the `az resource update` command in P0.5, and delete any preview listed under Environments.
4. Move `app/admin-dashboard` to `admin-dashboard/` at the root.
5. Release by hand: from a clean checkout of a tag on `main`, `swa deploy` with the token from the password manager.

**Check.** A push to `main` runs nothing; the old token is refused; previews show Disabled; the BD address no longer serves `/admin-dashboard/db.js`; BD works after the manual release.

**Gotcha.** The deploy token is as powerful as a secret: whoever holds it can put any code on the live site and read its settings. It never goes into GitHub again.

**Note to Memory.** How a change now reaches production, in one line.

### Quiz 1

1. You rotated the secret but deleted the old one first. What did users see, and for how long?
2. The repository is private now. Why must the secret still be rotated?
3. After the history clean-up, a teammate pushes and the old file reappears. What happened?
4. Why were pull-request previews dangerous here?
5. Why is a file inside `app/` public even when the repository is private?
6. Who can now change the live BD site, and how?

---

## The induction exam: Lessons 4 to 14 (PE, 9 November to 4 December 2026)

The exam is a small app with every part a large one has: sign-in, a server with rules, lists, a script that loads data, mail and a release. Building it teaches each idea once, at a size you can hold in your head, before BD's and the other apps' larger versions. Study Tiers 1 and 3 before Lesson 4.

### Lesson 4, the COO's exam: how a browser app works, and what it gives away (E1)

**Concept.** A web page is files that the browser downloads and runs on the person's own device: HTML for structure, CSS for the look, JavaScript for behaviour. Everything the page needs arrives on that device first, and the person can read all of it, change it while it runs, and send back whatever they like. The line between what runs on the person's device and what runs on a computer we control is the **trust boundary**. The COO's exam keeps everything on the device side: the 240 questions with their answers in `questions.js` (the correct option is always written first and shuffled only after download), the marking in `app.js`, the start time and the "one attempt" rule in browser storage, and the result leaving as a mail draft the joiner can edit. The screens are good, and we keep them. What moves is the trust.

**Do.**

1. Make a folder outside the repository, such as `Desktop/exam-review`, and unzip the package there. Never inside the repository folder: the package holds every answer.
2. Open `index.html` in Edge or Chrome. Start an exam with a made-up name and address.
3. Open the developer tools (F12). Sources: open `questions.js`, read the comment at the top, and find the correct option of the first question.
4. Network: reload the page and watch `questions.js` arrive. That is the moment the whole key reaches the device.
5. Console: type `PAPERS[0].questions[0].o[0]` and press Enter. It prints the correct answer to paper P01, question 1.
6. Application, Local storage: find `pg_exam_state_v2` and its `startedAt`. In the Console, type `localStorage.clear()` and reload: the "one attempt" is gone, and so is the timer's start.
7. Finish the exam and press "Email my result to HR". Notice that the draft can be edited before it is sent.
8. Then E1: create the folder in HR's SharePoint library, open only to HR and you, and keep the master `questions.js` and `Answer_Key_HR_ONLY.csv` there. Delete the package from wherever else it was shared. Keep your review copy until the end of Lesson 5.

**Check.** For each of the five things the exam must protect (the key, the mark, the time, one attempt per person, who the person is), you can say where it lives today and how a joiner could change it.

**Gotcha.** Hiding is not protecting. A setting such as `enableHrView: false`, or code made hard to read, hides nothing: whatever the browser can use, the person can read.

**Note to Memory.** The trust boundary in one sentence, and the five things that move to the server.

### Lesson 5, designing the server version on paper (E1)

**Concept.** Before code, a design: what the server keeps, what the browser receives, and which actions exist. Three lists hold everything: `ExamQuestions`, `ExamPapers` and `ExamAttempts`, with one row per sitting that holds that sitting's own order of questions and options and its answers. The routes are verbs on that row: assign, start, answer, submit, close and cancel, plus reads (mine, result, attempts, attempt, paper). The browser receives question text and four options in an order the server chose, and sends back "question 7, option C"; only the server knows whether C is right in this sitting. Time belongs to the server: it records the start and the deadline, and refuses answers saved after the deadline plus a short grace period. Who is asking comes from the sign-in token, never from a typed field. And **reads never write**: opening HR's register marks nothing; a sitting is marked only by the joiner's submit, HR's Close, or later the nightly job.

**Do.**

1. Read TRD.md section 3.3 (the exam routes), BackendSchema.md section 4 (the three exam lists) and AppFlow.md section 4.1.
2. On paper, draw a sitting's life: Assigned, In progress, Completed, or Cancelled. On each arrow write the route that causes it and who may call it.
3. Write out the start response field by field, and check that nothing in it shows which option is right.
4. Take the decisions to the COO and HR (README, decisions 30 to 34): pass mark and retakes, who sees results, how results are classed, the first sitting date and who holds ExamAdmin, and whether the papers have been circulated.
5. Delete your review copy from Lesson 4.

**Check.** Your drawing has four states; every arrow has a route and a caller; the joiner's browser can only start, answer and submit, and the server checks each.

**Gotcha.** A shuffle is safe only if the server does it. If the browser shuffled the options, it would have to know which one is right.

**Note to Memory.** The four states and the routes between them, as a small table.

### Quiz 2

1. In the COO's version, name three ways a joiner could pass without knowing the answers.
2. Why must the server, not the page, set the order of the options?
3. A joiner's laptop dies at minute 20. What happened in the old version, and what happens in the new?
4. What does "reads never write" mean for HR's register page?
5. Why is the joiner's name taken from the sign-in, not typed?

### Lesson 6, subscriptions, budgets and two web apps (E2)

**Concept.** An Azure **subscription** is a billing container; **resource groups** are folders inside it; a **Static Web App** is one website with its Functions. The Free plan allows ten apps per subscription, and six production apps with six development apps make twelve, so development gets its own subscription under the same billing account, costing nothing while it holds only Free apps. A **budget** does not stop spending; it alerts, so a mistake is caught in days, not at the month's end. Each app is created with deployment source "Other", so Azure writes nothing into GitHub, and with previews off. Study Tier 4 and Tier 7, item 1, first.

**Do.**

1. Azure portal, Subscriptions, Add, under the PERFACT GROUP billing account: `Perfact-Intranet-Dev`. Cost Management, Budgets: ₹100 a month, with an alert at 1 per cent so any spend alerts.
2. In it, resource group `rg-intranet-dev` (Central India), and `swa-pg-intranet-dev`: Free plan, deployment source Other.
3. In the production subscription, resource group `rg-intranet-prod` (Central India), and `swa-pg-intranet`: Free plan, deployment source Other.
4. Previews off on both, with the `az resource update` command of Lesson 3.
5. Connect both to `appi-perfact-intranet` the way BD's app is connected; its settings show how.

**Check.** Both apps listed; `az staticwebapp show` reports previews Disabled; the budget appears in Cost Management.

**Gotcha.** Choosing GitHub as the deployment source makes Azure commit a workflow that deploys on every push: the very thing removed in Lesson 3.

**Note to Memory.** The two subscriptions, their budgets, the new resource groups, and why there are two subscriptions.

### Lesson 7, three identities, tokens and audiences (E3)

**Concept.** An app registration plays three parts. The browser signs people in with it (its client ID and sign-in addresses). Its API accepts only tokens made out to it, which is the token's **audience**, so a token for BD opens nothing on the Intranet. And its Functions reach SharePoint as the app, with a client secret. Our registrations are **single tenant**: Microsoft's own sign-in page refuses any account outside perfactgroup.in, which is exactly what the built-in sign-in of the Free plan cannot do. Three are made now: `Perfact Intranet` for production, `Perfact Dev` for every development app with test data only, and `Perfact Provisioning`, used only from your machine to create lists and grants, with no sign-in at all. Their Graph permissions, `Sites.Selected` and `Lists.SelectedOperations.Selected`, mean "nothing until granted", the opposite of `Sites.ReadWrite.All`. Mail is limited by Exchange RBAC for Applications: a **management scope** lists the mailboxes an app may send as. Study Tier 2 first.

**Do.** For `Perfact Intranet`:

1. Entra admin centre, App registrations, New registration: single tenant; sign-in address (single-page application) the default address of `swa-pg-intranet`.
2. Manifest: `requestedAccessTokenVersion` 2.
3. Expose an API: accept the `api://<client ID>` address and add the scope `access_as_user`.
4. API permissions, Microsoft Graph, Application: `Sites.Selected` and `Lists.SelectedOperations.Selected`; Grant admin consent.
5. Certificates and secrets: a new secret with a custom end date equal to BD's secret from Lesson 1. Its value goes straight into the password manager.
6. Exchange Online PowerShell: `New-ServicePrincipal -AppId <client ID> -ObjectId <enterprise application's object ID> -DisplayName "Perfact Intranet"`, then `New-ManagementRoleAssignment -App <client ID> -Role "Application Mail.Send" -CustomResourceScope "IntranetSenders"`.

Then `Perfact Dev` the same way, with sign-in addresses `swa-pg-intranet-dev` and `http://localhost:4280`, and a new scope, `New-ManagementScope -Name "IntranetDevSenders" -RecipientRestrictionFilter "PrimarySmtpAddress -eq '<test mailbox>'"`, before its role assignment. Then `Perfact Provisioning`: no sign-in address, no API, `Sites.Selected` only. Client IDs into ids.md; the expiry date into the credential calendar.

**Check.** `Test-ServicePrincipalAuthorization -Identity <client ID> -Resource <mailbox>` allows `Perfact Intranet` for support@perfactgroup.in and refuses a staff mailbox; `Perfact Dev` is refused for support@ and admin@ and allowed for the test mailbox.

**Gotcha.** Exchange needs the enterprise application's object ID, not the registration's. Both pages label it "Object ID", and the wrong one fails silently. And copy a secret's Value, never its Secret ID.

**Note to Memory.** The three identities and what each may do, and why the audience check matters.

### Lesson 8, two sites, and who may grant access (E4)

**Concept.** Each app's database is a SharePoint site with no Microsoft 365 group, IT as its only owner and no staff permissions, so nobody can open the lists and bypass the app's rules. Because the apps hold `Sites.Selected`, they reach nothing until someone grants them a site, with one of four roles: read, write, manage or fullcontrol. Making a site grant needs `Sites.FullControl.All`, which no app holds, so you make each one yourself in Graph Explorer, signed in as an administrator who is a member of the site. Study Tier 5 first.

**Do.**

1. SharePoint admin centre: create communication sites `intranet-dev` and `intranet-prod`, with you as owner.
2. Graph Explorer: sign in and consent to `Sites.FullControl.All` (delegated).
3. `GET https://graph.microsoft.com/v1.0/sites/perfactgroup933.sharepoint.com:/sites/intranet-dev` and note the `id`.
4. `POST https://graph.microsoft.com/v1.0/sites/{id}/permissions` with the body `{"roles":["write"],"grantedToIdentities":[{"application":{"id":"<Perfact Dev client ID>","displayName":"Perfact Dev"}}]}`.
5. The same for `Perfact Provisioning` with `fullcontrol` on both sites, and `Perfact Intranet` with `write` on `intranet-prod`.
6. `GET .../sites/{id}/permissions` on each site to list what you granted. Record the grants in `Memory.md` and the site IDs in ids.md.

**Check.** Each site's listing shows exactly those grants; a staff account opening either site's address is refused.

**Gotcha.** Graph Explorer refuses a grant on a site you are not a member of, even as super admin. Address sites by path, as in step 3, since some operations mishandle the commas in a site ID. A grant takes about a minute to apply, so a refusal inside that minute may be stale.

**Note to Memory.** Who makes site grants and why, and the grants on each Intranet site.

### Quiz 3

1. Why does development live in a second subscription?
2. A token issued for BD is sent to the Intranet API. What happens, and why?
3. Why can a personal Microsoft account not sign in to the Intranet, when it could have signed in to the COO's version on the Free plan?
4. Why can `Perfact Provisioning` not make its own site grant?
5. What stops `Perfact Dev`'s secret sending mail as support@?

### Lesson 9, one repository, shared code, and a closed side door (E5)

**Concept.** One repository holds every app: `apps/<app>/web` for pages, `apps/<app>/api` for Functions, and `shared/` for code two apps need. A Static Web App deploys only one app's folders, so `scripts/build-app.js` copies `shared/` into the app before each deploy. The Intranet is the first app laid out this way; BD follows in Lesson 23. `shared/api` starts as copies of BD's tested libraries (token checks, Graph access with the site map, the filter-escaping helper `lit()` and paging), so the Intranet begins with what already works and with the fixes BD receives later in Lesson 17. Separately, every Static Web App has a **side door**: its built-in sign-in at `/.auth/login/aad` and `/.auth/login/github`, there whether we use it or not, and on the Free plan open to any Microsoft or GitHub account. Two routes answering 404 close it.

**Do.**

1. If there is no `dev` branch yet, create it from `main`. Then a branch `pe-layout` from `dev`.
2. Create `apps/intranet/web`, `apps/intranet/api`, `shared/api` and `shared/web`, and copy the BD libraries named in E5 into `shared/api`. The assistant drafts each file; you read it before saving.
3. `apps/intranet/staticwebapp.config.json`: `node:22`; the two 404 routes; the `nosniff` and `DENY` headers.
4. `scripts/build-app.js` and a `health` Function.
5. Build and deploy to development by hand: `node scripts/build-app.js intranet`, then `swa deploy` with the development app's token.

**Check.** On `swa-pg-intranet-dev`, `/api/health` shows the commit and Node.js 22, and both `/.auth/login/aad` and `/.auth/login/github` return 404.

**Gotcha.** Until BD moves into the layout in Lesson 23, two copies of the libraries exist. A fix to one must be made in the other the same day; note each such fix in `Memory.md`.

**Note to Memory.** What `build-app.js` does, what lives in `shared/`, and what the side door is.

### Lesson 10, sign-in from end to end (E6)

**Concept.** The whole path, once. The page loads and asks its own `/api/public-config` for its client ID and tenant, so one build serves development and production. MSAL sends the person to Microsoft (`loginRedirect`, not a pop-up, which Safari and iPads block); they sign in; Microsoft sends them back with a code; MSAL exchanges it for a token. The page calls `/api/whoami` with the token in `X-Perfact-Auth`, because Static Web Apps replaces the usual `Authorization` header. The Function makes five checks before believing anything in the token: the signature (with Microsoft's public keys), the issuer (our tenant), the audience (this app's client ID), the expiry, and an address ending `@perfactgroup.in`. Any failure is 401.

**Do.**

1. E6: `public-config`, `whoami` and `shared/web/auth.js`, from BD's code.
2. Development settings on `swa-pg-intranet-dev`: `TENANT_ID`, `CLIENT_ID` and `CLIENT_SECRET` of `Perfact Dev`, `SITE_ID` of `intranet-dev`.
3. Deploy, sign in, and see your own email on the page.
4. In the Network tab, copy the development token from a `whoami` request and paste it into jwt.ms, Microsoft's decoder, which works inside your browser. Find `aud`, `iss`, `exp` and `preferred_username`. Never do this with a production token.
5. Run `auth.test.js`.

**Check.** E6's Verify line: your account signs in; a personal Microsoft account cannot complete sign-in; no token, an expired token or a token for another app gets 401.

**Gotcha.** A token can be read by anyone who holds it, but only Microsoft can sign one, so the server checks the signature before reading any claim. A check that reads the email first and verifies later has already been fooled.

**Note to Memory.** The sign-in path in one line per step, and the five checks.

### Quiz 4

1. What does `build-app.js` do, and why is it needed?
2. Why does the page read its client ID from `/api/public-config`?
3. Name the five checks the server makes on a token, and the status code when one fails.
4. Why does the token travel in `X-Perfact-Auth`?
5. What do the two 404 routes close, and why do they matter on the Free plan?

### Lesson 11, lists by script; loading the bank (E7, E8)

**Concept.** Lists and columns are defined in files (`provisioning/schemas/intranet/`) and created by `provision.js`, so development and production are built from the same description and cannot drift. The script creates what is missing and never changes or deletes anything; a dry run shows what it would do. Columns used in filters are indexed when created. The exam's settings (time allowed, pass mark, grace period, HR's mailbox) are rows in a list, so HR's values change without a release. The bank is HR's: the master stays in HR's folder, and `exam-import.js` reads it from there and writes it to the Intranet site. `questions.js` is JavaScript, and `require` would run it with every power Node has, so the import runs it in an empty `vm` context, where it can reach nothing; Node's `vm` is not a full security boundary, so only HR's own file is ever read this way. Comparing the loaded papers with HR's answer key proves the load, because two sources made separately agree.

**Do.**

1. E7 on development: dry run, then for real; the same on production.
2. Add the exam settings rows, and the `ModuleAccess` rows HR names for ExamAdmin (made-up people on development).
3. E8 on development with the made-up bank; then on production with `--bank` from HR's folder and `--check-key`, dry run first.

**Check.** E7 and E8's Verify lines: lists and indexes on both sites; 240 questions and ten papers of 3, 6, 6 and 3; all 180 rows of the key match; second dry runs find nothing to do.

**Gotcha.** A column's internal name is fixed when it is created, and `provision.js` never changes a type, so get each column right on development before production. The import refuses while any sitting is in progress, because changing a question mid-sitting changes what someone is answering.

**Note to Memory.** What `provision.js` will and will not do, where HR's bank lives, and the bank version loaded.

### Lesson 12, the server's rules, tests first (E9)

**Concept.** Tests first: write down what must be true as code that fails, then write the code that makes it pass. The exam's most important test is a negative one: no response to a joiner contains the correct option, or anything from which it follows. Tests run without a network, against a stub that pretends to be Graph, on a made-up bank. Three rules need care. **Concurrency**: a double click sends two submits at once; marking reads the sitting with its ETag and writes with `If-Match`, so the second write gets 412, reads again, finds the sitting completed, and returns the same result with no second mail. **Time**: each answer is stamped with the server's time and refused after the deadline plus a grace of 60 seconds, which covers a slow network and nothing more. **Papers**: a new sitting never gets a paper the person has sat.

**Do.** E9. The assistant drafts `test/exam.test.js` and `src/lib/exam.js`; you read each test aloud and say what it proves, run them, then break the code on purpose (send the correct option's position in the start response) and watch the right test fail.

**Check.** E9's Verify line, every case passing, and the deliberate break caught.

**Gotcha.** A test that has never failed proves nothing. Seeing it fail once is how you know it is looking at the right thing.

**Note to Memory.** What the ETag stops, and the three tests you would least want to lose.

### Quiz 5

1. Why is the bank loaded by script from HR's folder rather than kept with the code?
2. What does `--check-key` prove that a count of 240 questions does not?
3. Two submits arrive at the same moment. What stops two marks and two mails?
4. Why does the server allow a grace period after the deadline, and why is it short?
5. Which test would you break on purpose, and how?

### Lesson 13, the pages and the result mail (E10, E11)

**Concept.** The COO's screens stay; only where their data comes from changes. Instead of `PAPERS` from a local file, the page calls `start`; instead of browser storage, every choice calls `answer`; the result comes from the server. The timer counts down to the server's deadline. A device clock can be minutes wrong, so `start` also returns the server's time, and the page counts using the difference between the two clocks. The Content Security Policy is enforced from the first day: scripts and styles only from the app's own files, so nothing injected into a page can run. The result mail goes after the sitting is stored, never before, and only once: the sitting records when it was mailed.

**Do.** E10, then E11. Sit a full paper on development as a made-up joiner; refresh halfway; open the same sitting on your phone.

**Check.** E10 and E11's Verify lines: same sitting and time left on both devices; no correct answer in the Network tab; no policy report in the console; one mail, to the redirect address only.

**Gotcha.** Set your laptop's clock five minutes fast and sit again: the time left should still be right. If it is not, the page is trusting the device's clock.

**Note to Memory.** How the page knows the time left, and why the mail follows the save.

### Lesson 14, signed releases, the first production release, HR's trial (E12)

**Concept.** Production changes only by a release you sign. A **signed tag** (`git tag -s exam-v1.0 -m "Induction exam"`) marks one commit and carries your signature, which `git tag -v` checks. `release.js` refuses unless the working tree is clean and the tag is on `main` and signed by you; it shows the changes since the app's last release for you to read, builds, deploys with the production token, and checks that `/api/health` reports the tag's commit. GitHub Free cannot stop anyone with access pushing to `main` or moving a tag, so your signature and your reading of the changes are the control. Finally a **trial** with HR proves the whole workflow with real people before it counts for anyone. Study Tier 7, item 2, first.

**Do.**

1. Set up signing once: `git config --global gpg.format ssh`, `git config --global user.signingkey <your public key file>`, and an allowed-signers file so `git tag -v` can check.
2. E12: build `release.js` with the assistant; production settings on `swa-pg-intranet` (`Perfact Intranet`, `intranet-prod`, `MAIL_SENDER_SUPPORT`); load the bank on production if not done in Lesson 11.
3. Merge into `main`, sign the tag, run `node scripts/release.js intranet`. Enter the token with `read -s` so it never appears on screen or in your shell history.
4. HR's trial: HR assigns a sitting to one of HR, who sits it; HR lets one run out and closes it, cancels one, and prints a paper.
5. Then the first joiners, from 7 December 2026.

**Check.** E12's Verify line, and HR confirms the trial results and mails.

**Gotcha.** A token typed directly into a command stays in your shell history. Enter it with `read -s`, use it for that one command, and close the terminal.

**Note to Memory.** How to sign and check a tag, the release path in one line, and the trial's result.

### Quiz 6

1. A joiner's device clock is five minutes fast. What would the timer show without correction, and how does the page correct it?
2. Why does the result mail go after the sitting is stored, and why only once?
3. Why must a production release be from a tag you signed?
4. Where does the production deploy token live while `release.js` runs, and where must it never be?
5. Why does HR sit a trial before the first joiner?

---

## BD orientation: Lessons 15 and 16 (from 7 December 2026)

You have built one app from end to end. BD is the same shape with many more steps.

### Lesson 15, the map and the life of one request (L0.1, L0.2)

**L0.1 The map.** Think of each app as an office, and the six apps as six offices of one company.

1. The **browser** is the front counter: pages people see and fill in (BD's `app/` today; `apps/bd/web` from Lesson 23).
2. **Entra ID** is the security desk: it checks who you are and hands you a pass, the token, made out for one office only.
3. The **Functions** are the back office (`api/`): every rule lives here, and nothing is saved without passing through it.
4. **Microsoft Graph** is the corridor from the back office to the record room.
5. **SharePoint** sites are the record rooms, one per app per environment. Each office keeps only its own records; what other offices may see, it posts on its own notice board, the `Share` lists.
6. **Exchange** sends the letters, from two shared mailboxes.
7. **Application Insights** is the logbook of everything every back office did, including its mistakes.

**Do.** Open the repository in VS Code. Find `app/`, `api/src/functions/`, `api/src/lib/`, `provisioning/`. Open `provisioning/schema.js` and find `ProjectRegister`.
**Check.** Draw the map of BD from memory, with an arrow for each step of a save, then add the other five offices and their notice boards.
**Gotcha.** Pages hold no rules that matter for safety, as the exam showed. A rule only in the page can be skipped by anyone who calls the API directly.

**L0.2 The life of one request: filing a handover.**

1. The handover page collects the form and calls `api.post("handover", payload)` in `app/lib/api.js`.
2. `api.js` gets a token from MSAL and sends it in `X-Perfact-Auth`, as the exam's pages do.
3. `api/src/functions/handover.js` runs. `verifyRequest` in `lib/auth.js` makes the checks of Lesson 10.
4. `resolveRole` in `lib/roles.js` finds the person in `UsersRoles`; the route's role list decides whether they may file.
5. The payload is validated, and every problem is returned at once.
6. Serial numbers come from `Sequences`.
7. Records are written through `lib/graph.js`: handover, people, milestones, ledger rows.
8. `refreshStage` updates the project's stage from the evidence.
9. `sendHandoverFiled` in `lib/mail-bd.js` builds and sends the mail.
10. The response goes back with no money in it.

After Lesson 28 an eleventh step is added: BD republishes the project's share rows, so Projects can see the handover.

**Do.** Open each file in that order and find the line for each step.
**Check.** Explain why mail comes after the records are written.
**Gotcha.** On 28 October 2026 the handover saved the terms and conditions but never passed them to the mail. When a field is missing from a mail, check both ends: what the Function passes, and what the mail builds.
**Note to Memory.** The seven parts in your words, and the ten steps in one line each.

### Lesson 16, running it, reading logs, releasing a change (L0.3, L0.4, L0.5)

**L0.3 Running it on your own machine.** Local work runs the same code against the development site, never production. `api/local.settings.json` holds the settings and secrets for your machine only, and Git ignores it. `MAIL_REDIRECT_ALL` sends every test mail to you.
**Do.** Copy `local.settings.json.example` to `local.settings.json` and fill it in; run `func start` in `api/` and `swa start` at the root; sign in; create a test lead.
**Check.** The lead appears in the development site's `ProjectRegister`, and its mail arrives in your inbox with the intended recipients listed in a banner.
**Gotcha.** Until Lesson 27, only the IT Head runs BD locally, because the developers' secrets were deleted in Lesson 1. No row in the development site's `UsersRoles` means 403, however good your token is.

**L0.4 Reading the logs.** When something fails for a user, the Function has usually written why.
**Do.** Azure portal, `appi-perfact-intranet`, Logs, and run:

```kusto
traces
| where timestamp > ago(7d)
| where message has "UNHANDLED"
| project timestamp, message
| order by timestamp desc
```

Find the 26 October 2026 billing failure and read its cause.
**Check.** Say what the user saw, what really happened, and which column was too short.
**Gotcha.** Without the log level set to Information in `api/host.json`, your own log lines never arrive.

**L0.5 How a change reaches production.** A change travels: branch, commits, pull request into `dev`, test on the development app, merge into `main`, a tag signed by the IT Head, `release.js` (Lesson 14), live app.
**Do.** Create a branch, change a comment, open a pull request, ask for review, close it without merging.
**Check.** Explain why nothing reached the live site.
**Note to Memory.** The two local commands, the three settings you must never get wrong, the log query, and the path of a change in one line.

### Quiz 7

1. A form saves for BD but returns 403 for a new joiner. Name two places to look.
2. Why does the token travel in `X-Perfact-Auth` and not `Authorization`?
3. A handover saved, but no mail arrived. Which step of L0.2 failed, and where would you see it?
4. What does `MAIL_REDIRECT_ALL` do, and where must it never be set?
5. Name the seven parts of an office, and the notice board.

---

## P0, the remaining safety fixes: Lessons 17 to 21 (7 to 18 December 2026)

### Lesson 17, escaping filter values; reading to the end (P0.7, P0.8)

**P0.7 Escaping.** A filter such as `fields/PCode eq '${pcode}'` puts whatever arrived in the request inside quotes. A value containing a quote ends the string early, and what follows changes the question Graph is asked. This is called injection. The fix is to pass every value through one helper, `lit()`, which doubles any quote inside it, so the value can only ever be a value. You met it in Lesson 9; now BD gets it everywhere.
**Do.** Move `lit` from `client-context.js` into `api/src/lib/odata.js` and use it at the 33 places listed in P0.7.
**Check.** `grep` finds no `eq '${` left; a P-Code containing a quote gets 404, not 500.
**Gotcha.** Fixing 32 of 33 leaves the door open. The `grep` is the check, not your memory.

**P0.8 Reading to the end.** Graph returns at most 999 rows at a time, with a link to the next page. Four libraries read one page and stop, so once a register passes 999 rows they silently miss the rest: client matching would then create duplicate clients without any error.
**Do.** One paging helper, taken from the loop already in `work-list.js`, used at every place in P0.8.
**Check.** A stubbed read of three pages returns every row.
**Gotcha.** Bugs that appear only past a size are invisible in testing with small data. Test with a stub that pretends to be large.
**Note to Memory.** What injection is in one sentence, and why `$top` sets a page, not a result.

### Lesson 18, honest partial saves; money from team heads; naming roles (P0.9, P0.10, P0.11)

**P0.9 Honest partial saves.** A handover writes several records in turn. If the third write fails, the first two are already stored. Today a repeat attempt is refused as "already exists", so the record stays half-written, and the message wrongly says nothing was saved. The fix: a repeat completes what is missing, and the message says "Part of this was saved" once any write has succeeded.
**Do.** The three handlers in P0.9, with tests that fail each write in turn.
**Check.** The message is true at every point of failure, and a repeat completes the record once.

**P0.10 Money from team heads.** Hiding a number on a page is not protection, as the exam's key showed: anyone can read the API's response in the developer tools. The rule "delivery never sees money" is applied where the response is built, by an allow-list of what each role may receive.
**Do.** Drop amounts for TeamHead at the lines in P0.10, and write `money-shaping.test.js`.
**Check.** Signed in as a test team head, the Network tab shows no amount in any BD response.
**Gotcha.** Text such as "45.00 lakh at 22 per cent" inside a step description is money too.

**P0.11 Naming roles.** Two routes accept anyone with any row. When Staff (people with no row) start reaching the apps, any route that only asks "does this person have a row?" opens to everyone.
**Do.** Name the allowed roles on the document list and group search.
**Check.** An unlisted role gets 403 from both.
**Note to Memory.** Why "Nothing was saved" must be true, and where response shaping happens.

### Quiz 8

1. What is injection, and what does `lit()` do about it?
2. Why did the 999-row limit not show up in testing?
3. A handover failed after writing its milestones. What should the user see, and what should a second attempt do?
4. Why is hiding a field on the page not enough to keep money from team heads?

### Lesson 19, long links and placeholder references (P0.12, P0.13)

**Concept.** A single-line text column holds 255 characters. A SharePoint address copied from the browser bar can be 474. SharePoint refuses the save, and the user sees a general error. Links belong in multi-line columns, and lengths are checked before saving with a message that says what to do. Separately, "NA" and "-" have been typed as work order references, which satisfies the form and tells Accounts nothing.
**Do.** Change the 14 link columns by hand in list settings ("Multiple lines of text", plain), development first, and to `note` in the schema files at the lines in P0.12. Add the length checks, and the placeholder refusal of P0.13.
**Check.** Each BD form saves with a 474-character link on development; the billing start refused on 26 October 2026 is completed.
**Gotcha.** `provision.js` never changes an existing column's type, so the list and the schema file are both changed, by hand and in code.
**Note to Memory.** How to recognise a "too long" failure in the logs.

### Lesson 20, one issuer of P-Codes; no personal addresses in code (P0.14, P0.15)

**P0.14 One issuer.** Two systems issuing numbers from one series will eventually issue the same number twice. The legacy counter stopped at 4095 and production issues from 4096, so one more lead in the legacy form would duplicate a live P-Code.
**Do.** Point the directory's BD cards at the BD app; in the live Apps Script, show a notice for BD00 to BD05 and make `getNextProjectSerial` refuse to run; deploy it as a new version of the same deployment.
**Check.** The legacy BD01A address shows the notice; the legacy counter is unchanged after a try.

**P0.15 No personal addresses.** An address written into code keeps receiving mail after the person changes role or leaves. Recipients belong in settings or a list.
**Do.** Remove the personal address at `mail-bd.js` line 522; any standing copy becomes a setting.
**Check.** The next handover mail copies no personal address.
**Note to Memory.** Why one number series needs one issuer.

### Lesson 21, schema truth, runtime, script guards, documents, the release (P0.16 to P0.20)

**Concept.** Four small rules, then the release that proves P0.

1. **The schema files are the truth.** `provision.js` only creates missing lists and columns; it never changes a type or a choice, and never deletes. Anything made by hand must be written into the schema files the same day, or a new site will be built without it.
2. **Same runtime everywhere.** Local code must run on the same Node.js version as the cloud. `apiRuntime` set to `node:22` and `.nvmrc` holding 22 make that explicit.
3. **Scripts that can reach production refuse an empty target.** `--site=` with nothing after it must stop the script before anything is loaded.
4. **Documents live with the code**, except the CONFIDENTIAL README and Memory.

**Do.** P0.16 to P0.19, then P0.20: sign a tag and release BD with `release.js`, which handles BD's present layout, and check every P0 item on production.
**Check.** A production dry run reports nothing to create; `/api/health` reports Node.js 22; `--site=` stops each script; `docs/` holds the INTERNAL documents only; every P0 Verify line passes.
**Gotcha.** Scripts read the site when `graph.js` is first loaded, so the `--site` override must be applied before that line.
**Note to Memory.** What `provision.js` will and will not change, and the date P0 was closed.

### Quiz 9

1. You changed a column to `note` in a schema file and ran `provision.js`. Is the production column now multi-line?
2. What goes wrong if the legacy BD01A form is used once more?
3. A script ran against the wrong site. Which two lines would you check first?
4. Why are README and Memory kept out of the repository?

---

## P1, the rest of the foundations: Lessons 22 to 27 (21 December 2026 to 15 January 2027)

The exam taught each of these ideas once. Here they are applied to BD and to the apps still to come. The Christmas and New Year weeks are light.

### Lesson 22, the other apps, identities and sites (P1.2, P1.3, P1.4)

**Concept.** Lessons 6 to 8 at full scale: five more development apps and four empty production apps; the BD registration renamed `Perfact BD` and four new registrations, all with the same expiry date; eight more sites, with `Perfact Provisioning` given `fullcontrol` on them and on both BD sites. They are made now, before their phases, so the sharing register's lists and grants can be made once, in Lesson 25.
**Do.** P1.2 to P1.4, following your notes from Lessons 6 to 8.
**Check.** Six apps in each subscription with previews disabled; eight registrations with one expiry date; every site refuses a staff account.
**Gotcha.** Renaming a registration changes only its display name: the client ID, secrets and grants stay. Rename the Exchange service principal to match, or later RBAC listings show the old name.
**Note to Memory.** The twelve apps, eight identities and twelve sites, as one table.

### Lesson 23, BD into the shared layout (P1.5, P1.6, P1.7)

**Concept.** BD moves into `apps/bd/` and uses `shared/` in place of its own copies, so the duplicates kept since Lesson 9 go. BD reads its client ID from `/api/public-config` as the Intranet does, and its writes pass through the site map, which refuses any write that is not to BD's own site before Graph is called.
**Do.** P1.5 to P1.7 on a branch; test on `swa-pg-bd-dev`.
**Check.** `swa-pg-bd-dev` passes lead to closure; production BD is unchanged for users after its release; a test write to another site is refused.
**Gotcha.** Moving files breaks relative imports silently until the line runs. Search for every import of a moved file, and run every BD test.
**Note to Memory.** What changed for BD, and that the duplicate libraries are gone.

### Lesson 24, one staff directory for six apps (P1.8, P1.11)

**Concept.** Roles are kept once, on the Intranet site, so a leaver is deactivated once and loses every app within five minutes, the length of the role cache. `UsersRoles` holds each person's main role; `ModuleAccess` holds one row per person per app or capacity, as ExamAdmin already does. A person with no row is Staff. Switching BD to the new directory is the first change to the live app in P1, so it has a rollback: point the setting back to BD's own list, kept read-only.
**Do.** P1.8 (copy by script into the list made in Lesson 11, dry run first) and P1.11 (roles from the directory; rollback rehearsed on development).
**Check.** Everyone keeps the same BD access; a test account made inactive loses BD within five minutes.
**Gotcha.** The copy must be compared row by row (email, role, active) before the switch; one missing row locks someone out of BD.
**Note to Memory.** Main role versus capacity, and the rollback for the directory switch.

### Quiz 10

1. What changes for BD's users when BD moves into `apps/bd` and uses `shared/`?
2. A leaver is deactivated at 10:00. By when have they lost every app?
3. What is the rollback if the directory switch locks people out of BD?
4. Why are the other four apps' sites and identities made now, before their phases?

### Lesson 25, the sharing register and list-level grants (P1.9, P1.10)

**Concept.** `provisioning/access.json` is the sharing register: for each shared list, its owner, readers, columns, whether it holds money, approval and review date. No grant exists outside it. The ten share lists are created now, empty, so grants never wait for later phases. A list-level grant changes that list's permission inheritance, so the owner is granted `write` on its own shared lists explicitly. The development identity can write everywhere on development, so the reader test uses a temporary registration with no site grant, deleted afterwards. Finally BD's own grant drops from `manage` to `write`, since only provisioning creates lists. Study Tier 6 first.
**Do.** P1.9 and P1.10.
**Check.** The owner writes; the temporary reader reads its list, cannot write, and cannot read an unlisted list; a second dry run finds nothing to do; BD saves and cannot create a list.
**Gotcha.** A site-wide grant would expose every list on that site, money and exam results included. Readers get list-level grants only, the directory included. To change an app's role on a site (P1.10), delete the permission and create it again; changing the role in place with PATCH did not work when BD's grant was raised to `manage`.
**Note to Memory.** The three sharing rules, and the inheritance test result.

### Lesson 26, the development and job workflows (P1.13)

**Concept.** Development now deploys by itself on every push to `dev`: a first job lists the changed files with `git diff` and works out which apps changed, because a workflow's path filter cannot choose matrix entries; a change under `shared/` redeploys all six. Scheduled jobs are routes on each app (`/api/jobs/<name>`), called by a GitHub schedule with a key compared in constant time. Runs can be late or skipped, so every job is safe to run twice. The Intranet's first job closes exam sittings whose time ran out, as HR's Close does by hand.
**Do.** P1.13, with BD's nightly job and the Intranet's `exam-close`.
**Check.** A BD change deploys only `swa-pg-bd-dev`; a `shared/` change deploys all six; a job call without the key gets 401; two runs give one result.
**Gotcha.** GitHub schedules are in UTC: Monday 09:00 IST is 03:30 UTC.
**Note to Memory.** Which change deploys which apps, and how to run a job by hand.

### Lesson 27, developers on development, BD's domain, the policy, the proof (P1.14 to P1.17)

**Concept.** Developers now get the development identity and sites, with mail redirected, so nothing they hold can touch production. BD gets its address, `bd.perfactgroup.in`, in a fixed order: the sign-in address in Entra, then the DNS record, then attaching it, because the app checks the record when the domain is attached and sign-in fails at an unregistered address. BD's Content Security Policy goes on in report-only mode, which lists what would be blocked without blocking it; the Intranet has enforced its policy since Lesson 13. Last, the Intranet's health check proves the whole foundation: the directory and a share list read, and a cross-site write refused.
**Do.** P1.14 to P1.17.
**Check.** A developer gets 403 from production; sign-in works at both BD addresses; BD's console lists inline scripts; the proof behaves as P1.17 says.
**Gotcha.** The old azurestaticapps.net address must keep working, because mails already sent link to it.
**Note to Memory.** The domain order, and what the proof showed.

### Quiz 11

1. What is in the sharing register, and what is never granted outside it?
2. Why does the reader test need a temporary registration?
3. A change under `shared/` reaches `dev`. Which apps redeploy, and why?
4. Put the three domain steps in order. What fails if the order is wrong?
5. What does a Content Security Policy protect against, in one sentence?

---

## P2, BD completion: Lessons 28 to 31 (18 January to 12 February 2027)

### Lesson 28, publishing share lists (P2.1 to P2.4)

**Concept.** BD becomes the first app to share. After every write, `publish(pcode)` rebuilds that project's rows in BD's five share lists, carrying only the columns in the register. If a publish fails, the save still succeeds; the nightly job republishes projects that changed and works through every project once a week, then records a heartbeat in `ShareStatus`, which readers show as "as of". Milestone amounts gain their own column, `PlannedAmount`, so the shared milestone list carries names and percentages, never amounts.
**Do.** P2.1 to P2.4.
**Check.** Every write updates the share rows in the same request; no amount appears in `ShareProjects`, `ShareHandovers` or `ShareMilestones`; heartbeats are under 26 hours old.
**Gotcha.** A share list is derived, so its rows may be deleted and rebuilt; the source lists never are.
**Note to Memory.** What `publish` does, and what the heartbeat is for.

### Lesson 29, Cancelled projects; out-of-scope decisions (P2.5, P2.6)

**Concept.** A won project can still be withdrawn by the client. "Lost" is refused after Won and Onboarded, so a separate status, Cancelled, with a reason, tells Projects and Accounts to stop work on it. Out-of-scope studies are flagged in Projects but decided in BD, because the fee is money and money stays in BD. An agreed decision adds an Additional milestone, which then flows like any other.
**Do.** P2.5 and P2.6, with made-up flags until Projects exists.
**Check.** Cancel before Won is refused; Agreed without a fee is refused; one decision adds one milestone, a repeat none; no fee in the share list.
**Note to Memory.** Lost versus Cancelled; where an out-of-scope fee lives.

### Lesson 30, the all-forms project page, Admin edit, management view (P2.7 to P2.9)

**Concept.** The project page assembles every record of a P-Code from many lists, shaped by role with an allow-list: a field named nowhere is never sent, so a column added later stays private until someone decides who may see it. Money includes what reveals money: percentages of a fee, payment terms, remarks about price, links to priced files. Admin edit changes only listed fields, never identity fields, re-runs the gates when money changes, and writes old value, new value, who and why to `ChangeLog`.
**Do.** P2.7 to P2.9.
**Check.** A team head sees milestones without amounts, in the response itself, not just on screen; an identity field edit is refused; the management view matches the CSO's and COO's own list.
**Gotcha.** A link is easy to forget: hiding the amount while sending the link to the PDF that contains it still leaks it.
**Note to Memory.** Allow-list versus block-list in one line each.

### Quiz 12

1. A publish fails after a save. What does the user see, and when is the share row right again?
2. Why is an out-of-scope fee recorded in BD, not Projects?
3. Why does the test add a made-up column and expect it to reach nobody?
4. What four facts does each `ChangeLog` row hold?

### Lesson 31, migration, separate works, the freeze (P2.10 to P2.12)

| Step                       | Concept to learn first                                                                                                                         |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| P2.10 Historical migration | Dry run first; map old fields to new; never re-issue a P-Code; check clashes against the register and the legacy counter; load, then republish |
| P2.11 Separate works       | Waits on BD's answer (README); one contract with several works, each with milestones totalling 100 per cent                                    |
| P2.12 Freeze               | Stability before Assets and Accounts: BD fixes only from 15 February 2027                                                                      |

---

## Later phases, outlines (taught in full when reached)

### P5, Assets: Lessons 32 and 33 (15 February to 26 March 2027)

| Step                                  | Concept to learn first                                                                                                                      |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| P5.1 and P5.2 Lists and routes        | Fixed columns for what is filtered, JSON for what varies by category; rewriting an Express server as Functions; no passwords or keys stored |
| P5.3 and P5.4 Screens, labels, Excel  | A QR label is only a web address; the item page still checks sign-in; templates with validation                                             |
| P5.5 and P5.6 Workbook and retirement | Keeping existing codes; why a standalone server with its own passwords is retired                                                           |

**Quiz 13.** (1) Why are the "SSID Password" and "License Key" fields dropped? (2) A QR label is only a web address. What keeps the item page private?

### P4, Accounts: Lessons 34 to 37 (29 March to 4 June 2027)

| Step                                             | Concept to learn first                                                                                                                                                               |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| P4.1 Draft as source                             | Source code versus a built file; only source is committed                                                                                                                            |
| P4.2 Lists and reads                             | One generic records list with JSON data, plus columns lifted out for filtering; reading BD only through share lists                                                                  |
| P4.3 Numbers and capacities                      | Why browsers issuing numbers will clash; ETags as "someone changed it since you looked"; routing to a job, not a person; the account owner who confirms scope without seeing amounts |
| P4.4 Workflow on the server                      | A state machine: allowed moves from each status; four different people; authority by amount                                                                                          |
| P4.5 Notices                                     | Sending versus queuing; retrying failed notices                                                                                                                                      |
| P4.6 and P4.7 Mapping and the bill request queue | "Achieved, not yet billed" computed from what Projects published; one request per milestone; raised by hand until Projects is live                                                   |
| P4.8 Publishing status                           | Accounts shares invoice status without amounts, and receivables with amounts for BD and MIS only                                                                                     |
| P4.9 to P4.11 Imports, tests, access             | Batches of 20; a file hash refuses the same file twice; assignment required in Entra                                                                                                 |
| P4.12 to P4.14 Pilot, parallel run, go-live      | A pilot proves the workflow; a parallel run proves the figures                                                                                                                       |

**Quiz 14.** (1) What is a state machine, in one sentence? (2) Why must the approver differ from the maker and the checker? (3) What does idempotent mean, with an example from bill requests? (4) Tally and the tracker disagree on an invoice. What does the import do?

### P3, the rest of the Intranet: Lessons 38 to 40 (24 May to 2 July 2027)

| Step                                          | Concept to learn first                                                                                                                           |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| P3.1 Design in `shared/web`                   | A token is a named design value (`--pf-color-text-brand`); every app uses names, so the look changes in one place; the exam pages move onto them |
| P3.2 Common header and launcher               | Showing only the apps a person may open, from the directory; the server refuses the rest anyway                                                  |
| P3.3 Homepage                                 | The front door at `intranet.perfactgroup.in`, replacing the plain page of Lesson 13; the domain order of Lesson 27                               |
| P3.4 Directory admin                          | DirectoryAdmin held by IT only; every change logged; access changes reported nightly                                                             |
| P3.5 and P3.6 Forms directory and form engine | A form described as data, read by browser and server, so the two never disagree; one engine for many forms                                       |
| P3.7 Integrity report                         | Checking the hand-offs between apps every night: what is stuck, what is inconsistent, what is stale                                              |
| P3.8 The policy                               | New pages kept within the policy the Intranet has enforced since Lesson 13; BD's inline scripts moved and its policy enforced                    |

**Quiz 15.** (1) Why do apps use token names instead of colour codes? (2) What does the integrity report look for? (3) What is the advantage of one form engine over ninety pages?

### P6, Forms: Lessons 41 and 42 (5 July to 29 October 2027)

| Step                            | Concept to learn first                                                                   |
| ------------------------------- | ---------------------------------------------------------------------------------------- |
| P6.1 Aliases                    | Mail to roles held in `Teams`, never to people in code                                   |
| P6.2 and P6.3 Pilot and batches | One form end to end first; the most-used next; owners sign off each form                 |
| P6.4 Interim forms              | TF07 and TF22 rebuilt for a limited time, because the app that replaces them comes later |
| P6.5 Switch-off                 | Archiving the old sheet; switching Apps Script off on 1 November 2027                    |

**Quiz 16.** (1) Why does a form with no use in a year go to its owner rather than straight to retirement? (2) Why are TF07 and TF22 rebuilt as interim forms?

### P7, Projects: Lessons 43 to 46 (2 August to 26 November 2027)

| Step                                                      | Concept to learn first                                                                                                            |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| P7.1 and P7.2 Decisions and lists                         | Building only after the owner settles the rules; a test that proves no money column exists                                        |
| P7.3 The intake queue                                     | Reading never writes: the page lists what is waiting, and the Admin Head's action or the nightly job takes it up, once            |
| P7.4 and P7.5 Import and pilot                            | The working model's checks; the P-Code and PARIVESH number never confused; projects BD does not yet hold are loaded into BD first |
| P7.6 and P7.7 Monday update, verification, scope, liaison | One update per project per week; a second person's check, blocked while a correction is open; working-day counts                  |
| P7.8 Milestone achieved                                   | The bridge from delivery to Accounts, carrying proof but no amount                                                                |
| P7.9 and P7.10 Team pack, parallel run                    | Four weeks side by side before the Word files and the interim TF07 and TF22 retire                                                |

**Quiz 17.** (1) Why does opening the register page never create a record? (2) Why are the P-Code and the PARIVESH number kept apart? (3) What does a parallel run prove? (4) Write the GitHub schedule for Mondays at 03:30 UTC.

### P8, MIS: Lessons 47 and 48 (1 November 2027 to 28 January 2028)

| Step                              | Concept to learn first                                                                             |
| --------------------------------- | -------------------------------------------------------------------------------------------------- |
| P8.1 and P8.2 Grants and access   | MIS reads nine share lists and writes only its snapshots; assignment required; top management only |
| P8.3 Live views                   | Totals computed in the Functions, because Graph cannot sum; "as of" from the oldest heartbeat used |
| P8.4 and P8.5 Snapshots and speed | A frozen monthly copy for trends only; a stored read model only if a view takes over 10 seconds    |
| P8.6 Wrap-up                      | The handbook chapter, and README brought up to date                                                |

**Quiz 18.** (1) Why does MIS keep no live copy of other apps' data? (2) A view is slow. What are the two remedies, in order?

---

# Part C, running the system after the build

## Where to look when something breaks

| Symptom                                           | First place to look                                                                              | Usual cause                                                             |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| "Something went wrong" on a form                  | Application Insights, the `UNHANDLED` query, filtered to that app's role name                    | A value too long for its column; a missing import; a Graph refusal      |
| 401 for everyone in one app                       | That app's registration and settings                                                             | Expired or rotated secret; `CLIENT_ID` not the app's own; token version |
| 403 for one person                                | `UsersRoles` and `ModuleAccess` on the Intranet site; for Accounts and MIS, the Entra assignment | No row, inactive, wrong app or capacity, not assigned                   |
| A joiner sees "No exam is assigned to you"        | The exam register, searched by the joiner's address                                              | HR assigned another address, or the sitting was cancelled               |
| A joiner's answers show "Not saved"               | Application Insights for the `answer` route; the sitting's deadline                              | Network loss, or the deadline and grace period had passed               |
| A sitting stays "Time up, not marked"             | The `exam-close` job's log                                                                       | The job did not run; HR's Close does the same by hand                   |
| No exam result mail                               | The sitting's `ResultMailedAtIso`; logs for `mail not sent`                                      | `ExamResultTo` wrong; the Intranet registration's RBAC assignment       |
| A panel says another app's data could not be read | The reading app's `/api/health`                                                                  | A missing or wrong list grant; the other site's ID in `SITES`           |
| "As of" is a day old                              | The owner's `ShareStatus` and its nightly job log                                                | The job did not run, or failed in a slice                               |
| A handover not in Projects' register              | The integrity report; `ShareHandovers`                                                           | Not yet published, or Projects' nightly job failed                      |
| An achieved milestone not in the Accounts queue   | `ShareMilestonesAchieved`; the Accounts nightly job                                              | Not published; the TermID unknown to BD                                 |
| A field missing from a mail                       | The Function's call to the mail builder, then the builder                                        | Saved but never passed, or passed but never shown                       |
| Mail not arriving                                 | Logs for `mail not sent`; Exchange message trace                                                 | Alias wrong; mailbox outside the sender's RBAC scope                    |
| Wrong stage on a BD project                       | `backfill-stages.js --dry-run`                                                                   | A record written without the stage refresh                              |
| Release refused                                   | `release.js` output                                                                              | Uncommitted changes; tag unsigned or not on `main`                      |
| A job returns 401                                 | The workflow's secret and the app's `JOBS_KEY`                                                   | The key rotated in one place only                                       |
| Slow page                                         | Graph filters on unindexed columns                                                               | A list past 5,000 items                                                 |

## Routine tasks

1. **Add a person.** Directory admin on the Intranet: main role, team, app and capacity rows; for Accounts and MIS, also assign them in Entra. Active within five minutes.
2. **Remove a person.** Deactivate once in the directory; disabling their Microsoft account ends sign-in everywhere.
3. **Add a column.** Schema file first; `provision.js --dry-run` on development, then for real, then production. If another app should see it, the register first, then the share list, then `grants.js`.
4. **Rotate the secrets.** All eight expire on one date in the credential calendar; rotate each in the Lesson 1 order, and at once after any exposure.
5. **Release.** Merge `dev` into `main`, sign a tag, `node scripts/release.js <app>`, read the changes, confirm `/api/health`.
6. **Change the exam's time or pass mark.** On HR's request, edit the rows in the Intranet's `Settings`; new sittings use them, and every sitting keeps the values it was given.
7. **Change the question bank.** HR edits its master; when no sitting is in progress, `exam-import.js --dry-run`, then for real, then `--check-key`; record the bank version in `Memory.md`.
8. **Take a backup.** `export-lists.js` per site to `exports/`; move the result to an access-controlled place.
9. **Read the integrity report** every morning, and act on anything stuck.

## Handing over to a successor

1. Admin rights: Entra; both Azure subscriptions; the GitHub repository; the twelve SharePoint sites; Exchange; HR's exam folder, through HR.
2. Where secrets live: each app's settings and the password manager; development tokens and job keys in GitHub secrets; never anywhere else. The tag-signing key, and the deputy's sealed credentials once a deputy is named.
3. The documents in `docs/`, read in this order: PRD, Architecture, this walk-through, then the rest. README and Memory from IT's SharePoint library.
4. The open decisions and verification items in README.

---

# Part D, quiz answers

**Quiz 1.** (1) BD stopped working for everyone, from the deletion until the new secret was in production. (2) Anyone who cloned the repository while it was public still has the secret; only rotation makes their copy useless. (3) They pushed from a clone made before the rewrite. (4) Every preview ran untested code with the production secret and site, at an address anyone could open. (5) Static Web Apps publishes everything in `app/` as the website, whatever the repository's visibility. (6) Only the IT Head, by releasing a tag by hand with the deploy token from the password manager.

**Quiz 2.** (1) Read the key in `questions.js` with the developer tools; clear browser storage and sit again until passing; edit the result mail before sending; or sit under someone else's typed name. (2) Whoever shuffles knows where the correct option went, and the page must never know. (3) Old: progress lived in that laptop's browser storage and was lost with it, while the timer kept running. New: answers are saved on the server, and the same sitting opens on another device with the time left. (4) Opening the register lists sittings, including those whose time ran out, and changes nothing; marking is an action, HR's Close or the job. (5) A typed name can be anyone's; the token is signed by Microsoft and names the account that signed in.

**Quiz 3.** (1) The Free plan allows ten apps per subscription, and twelve are needed. (2) It is refused with 401, because its audience is BD's client ID, not the Intranet's. (3) Our registrations are single tenant, so Microsoft's sign-in page refuses accounts outside perfactgroup.in; the built-in sign-in on the Free plan admits any Microsoft account. (4) A site grant needs `Sites.FullControl.All`, which no app holds; the IT Head makes it in Graph Explorer. (5) Its RBAC scope, `IntranetDevSenders`, covers only the test mailbox.

**Quiz 4.** (1) It copies `shared/` into the app before deploying, because a Static Web App deploys only its own folders. (2) So one build serves development and production, with nothing environment-specific written in. (3) Signature, issuer, audience, expiry and the email's domain; 401. (4) Static Web Apps replaces `Authorization` on requests to managed Functions. (5) The built-in sign-in for Microsoft and GitHub accounts, which on the Free plan admits anyone with such an account and cannot be limited to our tenant.

**Quiz 5.** (1) The bank holds every answer and is CONFIDENTIAL, so it never belongs in the repository, and HR stays the owner of its content. (2) That each paper holds the right questions with the right correct option, because two separately made sources agree. (3) The ETag: the second write is refused with 412, reads the sitting again, finds it completed and returns the same result; only the write that completed it sends the mail. (4) A slow network can deliver an answer chosen in time a few seconds late; short, so that the timer still means something. (5) The test that no joiner's response holds a correct option: add the correct option's position to the start response and watch it fail.

**Quiz 6.** (1) Five minutes less than the truth; the page measures the gap between the server's time, returned by `start`, and its own clock, and counts to the deadline using it. (2) A mail sent before the save could report a result that was never stored; the sitting records when it was mailed, so a repeat sends nothing. (3) GitHub Free cannot stop a push to `main` or a moved tag; your signature proves you chose that commit. (4) In the shell's environment for that one command, entered from the password manager; never in a file, the repository, GitHub, a chat or shell history. (5) A trial with real people proves the whole flow (assign, sit, close, cancel, print, mail) before it counts for anyone.

**Quiz 7.** (1) `UsersRoles` on the site the app reads (the Intranet site from Lesson 24), and the route's role list. (2) Static Web Apps replaces `Authorization` on requests to managed Functions. (3) Step 9, the mail; Application Insights shows "mail not sent" with the reason. (4) Sends every mail to one tester's address; never in production. (5) Front counter (browser), security desk (Entra), back office (Functions), corridor (Graph), record room (SharePoint site), letters (Exchange), logbook (Application Insights); the notice board is the app's `Share` lists.

**Quiz 8.** (1) A crafted value changing the query it is placed in; `lit()` doubles every quote so the value can only be a value. (2) Test data never passed 999 rows. (3) "Part of this was saved"; a second attempt completes the missing records once. (4) The API response still carries the figure, visible in the browser's Network tab.

**Quiz 9.** (1) No: `provision.js` never changes an existing column's type; change it in list settings too. (2) It issues a P-Code that production has already given to another project. (3) The line that reads `--site`, and the line that loads `graph.js`, which must come after it. (4) They are CONFIDENTIAL: README records live security items and Memory records project and client details.

**Quiz 10.** (1) Nothing; BD now uses the one copy of the shared libraries, so the duplicates kept since Lesson 9 are gone. (2) By about 10:05, when the five-minute role cache expires. (3) Point the directory setting back to BD's own `UsersRoles`, kept read-only for this purpose. (4) So the share lists and the grants in the register can be made once, and no grant waits for a later phase.

**Quiz 11.** (1) Each shared list's owner, readers, columns, money flag, approval and review date; no grant is ever made outside it. (2) The development identity can write to every development site, so it cannot show that a reader is refused. (3) All six, because each app carries a copy of `shared/` made when it is built. (4) Sign-in address in Entra, DNS record, attach the domain; attaching fails without the record, and sign-in fails without the address. (5) It stops the browser running scripts from anywhere but the app itself.

**Quiz 12.** (1) A successful save; the share row is right after the next nightly run, or at once on the project's next write. (2) The fee is money, and money stays in BD and Accounts. (3) To prove the allow-list: a column named nowhere is never sent. (4) Old value, new value, who, and why, with when.

**Quiz 13.** (1) Passwords and licence keys are never stored in the apps. (2) Sign-in and the role check on the item's route: the label only says where to go.

**Quiz 14.** (1) A list of statuses with the moves allowed from each. (2) Different people must each agree, so no one can raise and approve their own payment or invoice. (3) Running it twice has the same effect as once: a second nightly run creates no second bill request for the same milestone. (4) Tally's figure is stored and the difference becomes an exception for a named owner.

**Quiz 15.** (1) The look changes in one place and stays the same across six apps. (2) Projects still awaiting an Admin Head, handovers with no register entry, milestones not billed, records for unknown or Cancelled P-Codes, invoices for unknown milestones, stale heartbeats, and access changes. (3) Rules, mail and storage are built and fixed once.

**Quiz 16.** (1) Zero use may mean the page was broken, not that the need has gone. (2) Projects comes after the forms, so milestone achieved cannot be live before Apps Script is switched off on 1 November 2027; the interim forms retire when it is.

**Quiz 17.** (1) Reads must be safe to repeat; creating records belongs to a deliberate action or the job, so a page refresh never duplicates or races. (2) They identify different things, and confusing them sends work to the wrong project. (3) That the new system gives the same figures as the old before the old one retires. (4) `30 3 * * 1`.

**Quiz 18.** (1) A second store drifts from the owners' data and gives management two versions of the truth; MIS reads the share lists live and keeps only monthly snapshots for trends. (2) First a five-minute cache in the Function; then, only if still slow, a stored read model.
