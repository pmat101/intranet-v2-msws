# Walkthrough.md, the teaching walk-through

| Control        | Value                                                          |
| -------------- | -------------------------------------------------------------- |
| Document       | PG/INT/IT-WLK-001                                              |
| Revision       | v1.0, 29-Oct-26. Supersedes PG/BD/IT-WLK-001 v0.2 of 19-Jul-26 |
| Owner          | IT                                                             |
| Approver       | CSO                                                            |
| Classification | INTERNAL                                                       |

**Changes from v0.2.** Rewritten for the whole intranet and for phases P0 to P7 of ImplementationPlan.md. A new orientation phase (L0) explains how the live system works before anything is changed. Part C, running the system after the build, and Part D, the quiz answers, are new.

## How to use this document

This is the teaching companion to ImplementationPlan.md. The Implementation Plan says what to build and how to check it; this document teaches the idea behind each step first, in plain language, so that whoever maintains the intranet later understands why it works the way it does, and can debug it.

**The teaching loop, for every step:**

1. **Concept.** What we are doing, why, and the mental picture to hold. Taught before any command is typed.
2. **Do.** You carry out the step yourself, on your own machine and accounts. The assistant guides; it never touches the systems.
3. **Check.** We confirm the result against the step's "Verify" line in ImplementationPlan.md.
4. **Gotcha.** The one mistake that most often catches people on this step.
5. **Note to Memory.** Two or three lines in `Memory.md`, in your own words, under that day's entry. Your words, not the assistant's: writing it yourself is what shows it has been understood, and it is what a successor will read.

**Quizzes** come after every two or three steps. Answer from memory, without looking. If an answer is shaky, we revisit before building on it. Answers are in Part D, for successors checking themselves later; the student answers live first.

**Step numbers** match ImplementationPlan.md (P0.1, P1.2 and so on). Orientation steps are L0.1 to L0.5.

**Level of detail.** Orientation and P0 are written in full, since they come first. P1 and P2 are written in solid detail. P3 to P7 are outlines with their concepts named; each gets full detail when we reach it, once the decisions it waits on (README) are made. Writing minute detail now for work that depends on answers we do not have would be guessing.

**Order of the first sessions.** P0.1 (repository private) and P0.2 (secret rotation) are done first, before orientation, because every day they wait is a day of exposure. They need no background: follow the steps, and the concepts are taught straight afterwards.

---

# Part A, what to study

You do not need all of this before starting. Study each tier a little ahead of the phase that needs it. About 35 hours in all, at your own pace, alongside the build.

| Tier                     | Topics                                                                                          | Needed before | Hours | Where to learn                                                        |
| ------------------------ | ----------------------------------------------------------------------------------------------- | ------------- | ----- | --------------------------------------------------------------------- |
| 1. The ground            | How the web works; HTTP and status codes; JSON; Git and GitHub                                  | Orientation   | 6     | MDN Learn web development; Pro Git, chapters 1 to 3; GitHub Skills    |
| 2. Identity and security | Sign-in and tokens; app registrations; permissions; secrets                                     | P0            | 5     | Microsoft Learn: Microsoft identity platform                          |
| 3. The browser           | JavaScript essentials, async code, fetch, modules; HTML forms; CSS basics; accessibility basics | P1, P2        | 8     | javascript.info, part 1; MDN                                          |
| 4. The server            | Node.js; Azure Functions; Static Web Apps; logs and queries                                     | P1            | 5     | Microsoft Learn: Azure Functions, Static Web Apps                     |
| 5. The data              | SharePoint lists; Microsoft Graph; data modelling                                               | P1, P3        | 5     | Microsoft Learn: Microsoft Graph, SharePoint                          |
| 6. The business          | Accounts basics for the tracker; the EIA process for Projects                                   | P3, P6        | 4     | The CSO's Accounts draft help pages; the COO's P13 guide              |
| 7. Operations            | Deployments, DNS, monitoring, backups                                                           | P2 onwards    | 2     | Microsoft Learn: Static Web Apps custom domains; Application Insights |

## Tier 1, the ground

1. **Client and server.** The browser (client) asks; a computer elsewhere (server) answers. Every click that loads or saves data is a request and a response.
2. **HTTP.** Methods: GET reads, POST creates or acts, PATCH changes part of something, DELETE removes. Status codes: 200 OK, 201 created, 400 your input is wrong, 401 who are you, 403 you may not, 404 not found, 409 conflicts with the current state, 429 slow down, 500 the server broke.
3. **Headers and body.** Headers carry information about the request (who you are, what format); the body carries the data.
4. **JSON.** Objects `{ }`, arrays `[ ]`, strings, numbers, true or false, null. Every API in the intranet speaks it.
5. **DNS and HTTPS.** DNS turns `intranet.perfactgroup.in` into a server address; HTTPS encrypts the conversation.
6. **Git.** A commit is a saved snapshot; a branch is a line of work; a pull request asks for a branch to be reviewed and merged; history is permanent unless deliberately rewritten.

You know it when you can explain the difference between 401 and 403, and why deleting a file in Git does not remove it from history.

## Tier 2, identity and security

1. **Entra ID** is Microsoft's directory of people and apps. An **app registration** is the intranet's identity in it, with a client ID (public) and a client secret (private, like a password).
2. **Two sign-in flows.** People sign in through the browser (the authorisation-code flow with PKCE, run by MSAL). The Functions sign in as the app itself (client credentials, using the secret).
3. **Tokens.** After sign-in, Entra issues an access token, a signed JSON Web Token (JWT) with three parts: header, claims, signature. Claims say who (email), for what (audience), from whom (issuer), until when (expiry). Anyone can read a token; only Entra can sign one.
4. **Permissions.** Delegated permissions act as the signed-in person; application permissions act as the app. `Sites.Selected` lets the app reach only the sites it is granted, with a role of read, write, manage or full control.
5. **Least privilege.** Give each identity the smallest power that does its job, so a leak opens as little as possible.

You know it when you can say why the browser never holds the client secret, and what `Sites.Selected` with `write` cannot do.

## Tier 3, the browser

1. JavaScript: variables, functions, objects, arrays; `async` and `await`; `fetch` to call the API; `import` and `export` between files.
2. The DOM: how a script reads form fields and changes the page.
3. HTML forms: inputs, selects, labels, required fields.
4. CSS: custom properties (`--pf-color-text`), the box model, flexbox and grid, media queries for phones.
5. Accessibility: contrast, keyboard focus, labels, why colour alone never carries meaning.

## Tier 4, the server

1. Node.js runs JavaScript outside the browser; `require` loads a module; `process.env` holds settings.
2. Azure Functions: small pieces of code that run when a request arrives (HTTP trigger) or on a schedule (timer trigger).
3. Static Web Apps: hosts the pages and runs managed Functions under `/api`; deploys from GitHub.
4. Logs: `context.log` lines go to Application Insights; a query language (KQL) searches them.

## Tier 5, the data

1. A SharePoint list is a table: columns with types, rows called items, indexes on columns used for filtering.
2. Limits that matter: single-line text holds 255 characters; filters on lists over 5,000 items must use indexed columns.
3. Microsoft Graph is the single doorway to Microsoft 365 data: `/sites/{id}/lists/{name}/items`, filtered with OData (`$filter=fields/PCode eq 'PE27...'`).
4. Data modelling: one key per record, relationships by key (the P-Code), one-to-many (a project has many milestones), money as whole numbers of paise.

## Tier 6, the business

1. **Accounts:** an invoice and a receipt; GST registration and GSTIN; TDS deducted by clients; ageing of what is owed; payables; maker, checker and approver as three different people; Tally as the books.
2. **EIA delivery:** ToR, public hearing, EIA upload, EC; PARIVESH and its proposal numbers; the Expert Appraisal Committee and state committees; ADS and EDS queries; the P13 Monday cycle.

## Tier 7, operations

1. A deployment: GitHub Actions builds and publishes the site when `main` changes.
2. Custom domains: a DNS record proves you own the name.
3. Monitoring: where errors show up and how to search them.
4. Backups: what SharePoint keeps by itself, and what the export script adds.

---

# Part B, the walk-through

## Orientation, L0: how the live system works

### L0.1 The map

**Concept.** Think of the intranet as an office.

1. The **browser** is the front counter: pages people see and fill in (`app/`).
2. **Entra ID** is the security desk: it checks who you are and hands you a pass, the token.
3. The **Functions** are the back office (`api/`): every rule lives here, and nothing is saved without passing through it.
4. **Microsoft Graph** is the corridor from the back office to the record room.
5. **SharePoint lists** are the record room: one site for development, one for production.
6. **Exchange** sends the letters, from shared mailboxes.
7. **Application Insights** is the logbook of everything the back office did, including its mistakes.

**Do.** Open the repository in VS Code. Find `app/`, `api/src/functions/`, `api/src/lib/`, `provisioning/`. Open `provisioning/schema.js` and find the `ProjectRegister` list.
**Check.** Draw the map from memory on paper, with an arrow for each step of a save.
**Gotcha.** The pages hold no rules that matter for safety. A rule only in the page can be skipped by anyone who calls the API directly.
**Note to Memory.** The seven parts and what each does, in your words.

### L0.2 The life of one request: filing a handover

**Concept.** Follow one click all the way through.

1. The handover page collects the form and calls `api.post("handover", payload)` in `app/lib/api.js`.
2. `api.js` gets a token from MSAL and sends it in the `X-Perfact-Auth` header, because Static Web Apps replaces the normal `Authorization` header.
3. `api/src/functions/handover.js` runs. `verifyRequest` (in `lib/auth.js`) checks the token's signature, audience, issuer and expiry.
4. `resolveRole` (in `lib/roles.js`) looks the person up in `UsersRoles`; the route's `MAY_SUBMIT` list decides whether they may file.
5. The payload is validated; every problem is returned at once.
6. Serial numbers are taken from `Sequences`.
7. Records are written through `lib/graph.js`: the handover, the people, the milestones, the ledger rows.
8. `refreshStage` updates the project's stage from the evidence.
9. `sendHandoverFiled` in `lib/mail-bd.js` builds and sends the mail.
10. The response goes back without any money in it.

**Do.** Open each file in that order and find the line for each step.
**Check.** Explain why mail comes after the records are written.
**Gotcha.** The 28 October fix: the handover saved the terms and conditions but never passed them to the mail. When a field is missing from a mail, check both ends: what the Function passes, and what the mail builds.
**Note to Memory.** The ten steps, shortened to one line each.

### L0.3 Running it on your own machine

**Concept.** Local work runs the same code against the development site, never production. `api/local.settings.json` holds the settings and secrets for your machine only, and Git ignores it. `MAIL_REDIRECT_ALL` sends every test mail to you.
**Do.** Copy `local.settings.json.example` to `local.settings.json` and fill it in; run `func start` in `api/` and `swa start` at the root; sign in; create a test lead.
**Check.** The lead appears in the development site's `ProjectRegister`, and its mail arrives in your inbox with the intended recipients listed in a banner.
**Gotcha.** No row for you in the development site's `UsersRoles` means a 403, however good your token is.
**Note to Memory.** The two commands, and the three settings you must never get wrong.

### L0.4 Reading the logs

**Concept.** When something fails for a user, the Function has usually written why. Application Insights keeps those lines.
**Do.** In the Azure portal, open `appi-perfact-intranet`, then Logs, and run:

```kusto
traces
| where timestamp > ago(7d)
| where message has "UNHANDLED"
| project timestamp, message
| order by timestamp desc
```

Find the 26 October billing failure and read its cause.
**Check.** Say what the user saw, what really happened, and which column was too short.
**Gotcha.** Without `logLevel` set to Information in `api/host.json`, your own log lines never arrive.
**Note to Memory.** The query, and where to paste it.

### L0.5 How a change reaches production

**Concept.** A change travels: branch, commits, pull request, review, merge to `main`, GitHub Action, live site. Production changes only through `main`, and only after the CSO signs off.
**Do.** Create a branch, change a comment, open a pull request, ask for review, close it without merging.
**Check.** Point to the workflow file in `.github/workflows/` and the two folders it deploys.
**Gotcha.** Two people committing straight to `main` caused the September merge conflicts. Pull before you start; work on a branch.
**Note to Memory.** The path of a change, in one line.

### Quiz 1, orientation

1. A form saves for BD but returns 403 for a new joiner. Name two places to look.
2. Why does the token travel in `X-Perfact-Auth` and not `Authorization`?
3. A handover saved, but no mail arrived. Which step of L0.2 failed, and where would you see it?
4. What does `MAIL_REDIRECT_ALL` do, and where must it never be set?
5. You deleted a secret from a file and committed. Is it safe now?

---

## P0, hardening: closing the gaps (27 October to 7 November 2026)

### Lesson group A, the code and its keys

#### P0.1 Making the repository private and cleaning its history

**Concept.** Git keeps every version of every file. Deleting `billing-starts-for-accounts.csv` in a later commit hid it from the current files, but anyone can still open the commit that added it. Making the repository private stops new readers; rewriting history removes the file from every commit. Rewriting history changes every commit's identity, so everyone must clone again. Public forks made before the change stay public and must be checked separately.
**Do.** GitHub, Settings, General, Danger Zone, Change visibility, Private. Install `git-filter-repo`, run it with `--path billing-starts-for-accounts.csv --invert-paths` on a fresh clone, force-push, then tell the team to clone again.
**Check.** A signed-out browser cannot open the repository; searching the history for the file finds nothing.
**Gotcha.** A teammate who pushes from an old clone puts the file straight back. Everyone clones fresh.
**Note to Memory.** Why "deleted" is not "gone" in Git.

#### P0.2 Rotating the client secret

**Concept.** The secret is the app's password. Once it has been seen anywhere it should not be, assume it is known. Rotation order matters so the live site never breaks: create the new secret, put it in production, give it to every developer, and only then delete the old one.
**Do.** Entra admin centre, App registrations, the intranet's registration, Certificates and secrets, New client secret. Paste the value into the Static Web App's environment variables, then into each developer's local settings. Delete the old secret.
**Check.** The live site still saves; the old secret is refused.
**Gotcha.** The secret's value is shown once. Copy it straight into the setting, never into a chat or a file in the repository.
**Note to Memory.** The four rotation steps, in order.

#### P0.3 A development identity

**Concept.** Today every developer holds a secret that can write to production. A separate "Perfact Intranet Dev" registration, granted only the development site, means a leaked developer secret cannot touch live data.
**Do.** Create the registration; grant `Sites.Selected` with `manage` on the development site only; set up its mail through Exchange RBAC for Applications; move every developer's local settings to it.
**Check.** A developer's settings get 403 from the production site.
**Gotcha.** Granting a site role uses the Graph permissions endpoint on that site; changing a role means removing the grant and adding it again, not editing it.
**Note to Memory.** Which identity can reach which site.

#### P0.4 A provisioning identity, and least privilege for the live app

**Concept.** The live app only reads and writes items and files; it never needs to create lists. Giving it `manage` is more power than it uses. A separate provisioning registration, used only by the IT Team Lead's scripts, holds `manage`; the live app drops to `write`.
**Do.** Create "Perfact Intranet Provisioning" with `manage` on production; regrant the live registration with `write`.
**Check.** The live site still saves; the live registration cannot create a list; a provisioning dry run works with the new one.
**Gotcha.** Do this outside working hours: between removing and re-adding the grant, the live app cannot save.
**Note to Memory.** The four registrations and the power each holds.

#### P0.16 A development web app for reviews

**Concept.** The CSO must see a change before it goes live. A second Static Web App on the free plan, built from a `dev` branch and pointed at the development site, gives a fixed address for that review without touching production.
**Do.** Create the second Static Web App; connect it to the `dev` branch; set its environment variables to the development registration and site; add its address to the sign-in redirect addresses.
**Check.** The CSO signs in at the development address and sees test data, not live data.
**Gotcha.** Pull-request preview copies start with production's settings, so they are not used for review.
**Note to Memory.** The two addresses and what each is for.

#### Quiz 2

1. After P0.1, a teammate pushes and the CSV reappears. What happened?
2. Put the four secret-rotation steps in order. What breaks if you delete the old secret first?
3. What can an identity with `write` on a site do, and what can it not?
4. Why does the live app not need `manage`?

### Lesson group B, fixing what users hit

#### P0.5 Long links on every BD form

**Concept.** A single-line text column holds 255 characters. A SharePoint address copied from the browser bar can be 474. SharePoint refuses the save, the Function falls into its error handler, and the user sees a general error. The fix is to store links in multi-line columns, check lengths before saving, and make the error message truthful.
**Do.** In each list's settings, change the link columns to "Multiple lines of text" on development, then production. Change the same columns to `note` in the schema files. Add the length checks and the placeholder refusal to the forms and the Functions.
**Check.** Each BD form saves with a 474-character link on development.
**Gotcha.** `provision.js` never changes a column's type, so the schema file and the list must both be changed, by hand and in code.
**Note to Memory.** How to recognise a "too long" failure in the logs.

#### P0.13 Keeping money from team heads

**Concept.** Hiding a number on a page is not protection; anyone can read the API's response in the browser's developer tools. The rule "delivery never sees money" must be applied where the response is built. Today the project view sends ledger amounts and quote details to team heads.
**Do.** In `pipeline.js` and `work-list.js`, leave out amounts for the TeamHead role; write a test that fails if any amount reaches a TeamHead response.
**Check.** Sign in as a test team head; open the browser's network tab; no amount appears in any response.
**Gotcha.** Text such as "45.00 lakh at 22 per cent" inside a step description is money too.
**Note to Memory.** Where response shaping happens, and how to test it.

#### P0.15 No personal addresses in code

**Concept.** A person's address written into code keeps receiving mail after they change role or leave. Recipients belong in settings or a list.
**Do.** Replace the address on the handover copy list with an alias read from settings.
**Check.** The handover mail copies the alias.
**Note to Memory.** Where standing recipients are configured.

#### P0.12 Closing the legacy BD pages

**Concept.** Two systems issuing numbers from one sequence will eventually issue the same number twice. The legacy counter stopped at 4095 and production issues from 4096. One more lead in the legacy form would duplicate a live P-Code.
**Do.** Point the directory's BD cards at the BD section; replace the legacy BD pages with a notice.
**Check.** The legacy BD01A address shows the notice.
**Note to Memory.** Why one number series needs one issuer.

#### Quiz 3

1. A user reports "Something went wrong. Nothing was saved." How do you find what actually happened?
2. Why is hiding a field on the page not enough to keep money from team heads?
3. You changed a column to `note` in `schema-stage5.js` and ran `provision.js`. Is the production column now multi-line?
4. What goes wrong if the legacy BD01A form is used once more?

### Lesson group C, foundations for what comes next

#### P0.6 and P0.7 The schema as the source of truth

**Concept.** The provisioning files describe every list, so a new site can be built identically. A list made by hand (`PipelineStages`) or a choice changed by hand (`ExpenseLedger.Source`) breaks that promise unless the file is updated too.
**Do.** Add `AnswersEntryID` and provision it; set the ledger's source choices by hand on both sites; add `PipelineStages` to the schema.
**Check.** A dry run against production reports nothing missing.
**Note to Memory.** What `provision.js` will and will not change.

#### P0.8 The Staff role

**Concept.** Two ways to treat an unknown person: refuse everything, or allow a minimum. The portal needs every member of staff to reach Home and Forms, so an account with no row becomes Staff. Every other route must then name its roles explicitly, or Staff would slip through.
**Do.** Change `resolveRole`; add role lists to the document and group-search routes; return sections from `whoami`.
**Check.** A test account with no row reaches `whoami` and nothing in BD.
**Gotcha.** Any route that only checks "has a row" opens up to all staff once Staff exists.
**Note to Memory.** The difference between a main role and a capacity.

#### P0.9 A Content Security Policy, in report-only mode

**Concept.** If any page on the site ever runs a script someone else wrote (cross-site scripting), that script can read every sign-in on the site. A Content Security Policy tells the browser to run only scripts from our own site. Report-only mode shows what would be blocked without blocking it.
**Do.** Add the header to `staticwebapp.config.json`; list the pages with inline scripts.
**Check.** The browser console lists the reports.
**Note to Memory.** What the policy prevents.

#### P0.10, P0.14 and P0.11 Runtime, scripts and documents

**Concept.** Local code must run on the same Node.js version as the cloud, or something that works on your machine fails live. Scripts that can reach production must refuse to run with an empty target. Documents live with the code so they change together.
**Do.** Confirm the Node version; add the empty `--site` guard and move the billing CSV under `exports/`; commit `docs/`.
**Check.** `--site=` stops with a message; the CSV lands in `exports/`; `docs/` is in the repository.
**Gotcha.** Scripts read the site when `graph.js` is first loaded, so the `--site` override must be applied before that line.
**Note to Memory.** The load-order rule for scripts.

#### Quiz 4

1. Why must every route name its roles once Staff exists?
2. What does a Content Security Policy protect against, in one sentence?
3. A script ran against the wrong site. Which two lines would you check first?
4. Name the three places a schema change can live, and which one is the source of truth.

---

## P1, BD completion (2 to 28 November 2026)

| Step                               | Concept to learn first                                                                                                                                                     |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1.1 All forms on the project page | Assembling one view from many lists by P-Code; shaping each section by role                                                                                                |
| P1.2 Admin edit                    | An allow-list (only named fields may change) is safer than a deny-list; identity fields never change; every change writes old value, new value, who and why to `ChangeLog` |
| P1.3 Edit mode on the page         | The server is the guard; the page only offers what the server will accept                                                                                                  |
| P1.4 Management view               | One list, filtered and printed; days in stage computed from `StageEnteredAtIso`                                                                                            |
| P1.5 Historical migration          | Dry run first; map old fields to new; never re-issue a P-Code; check for clashes; load development, check, then production                                                 |
| P1.6 Draft proposal                | A spike: a short, time-boxed trial to choose between two approaches before building one                                                                                    |
| P1.7 Separate works                | Waits on BD's answer; modelling one contract with several works                                                                                                            |
| P1.8 Feature freeze                | Stability before Accounts: fixes only from 1 December                                                                                                                      |

**Quiz 5.** (1) Why an allow-list for editable fields? (2) What four facts does each `ChangeLog` row hold? (3) What is a dry run, and why run one before a migration? (4) A migrated project's P-Code matches a live one. What do you do?

## P2, the portal shell (9 November to 4 December 2026)

| Step                      | Concept to learn first                                                                                      |
| ------------------------- | ----------------------------------------------------------------------------------------------------------- |
| P2.1 Moving BD to `/bd/`  | Relative and absolute links; leaving forwarding pages so old mail links still work                          |
| P2.2 Design tokens        | A token is a named design value (`--pf-color-text-brand`); pages use names, so the look changes in one file |
| P2.3 Restyling BD         | Contrast ratios; the 16 px floor; focus rings                                                               |
| P2.4 Navigation and theme | Showing sections by role from `whoami`; `data-theme` for light and dark                                     |
| P2.5 Homepage at the root | The site's front door                                                                                       |
| P2.6 Enforcing the policy | Moving inline scripts into files, then switching report-only to enforced                                    |
| P2.7 Custom domain        | Order: sign-in redirect address, DNS record, then attach the domain                                         |

**Quiz 6.** (1) Why use token names instead of colour codes in pages? (2) Why do old addresses get forwarding pages? (3) What breaks if the domain is attached before its redirect address is added in Entra? (4) What contrast ratio must body text meet?

## P3, Accounts (16 November 2026 to 8 January 2027), outline

| Step                                                | Concept to learn first                                                                                            |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| P3.1 Draft as source                                | The difference between source code and a built file; why only source is committed                                 |
| P3.2 Lists                                          | One generic records list with JSON data, plus columns lifted out for filtering                                    |
| P3.3 Numbering on the server                        | Why two browsers issuing numbers will clash; ETags as a "someone changed it since you looked" check               |
| P3.4 Capacities                                     | Routing to a job, not a person; cover during absence as a dated row                                               |
| P3.5 Workflow on the server                         | A state machine: allowed moves from each status; maker, checker and approver as three people; authority by amount |
| P3.6 Scoping                                        | Send each person only the records they may see; paging large results                                              |
| P3.7 Notices                                        | Sending versus queuing; recording the outcome                                                                     |
| P3.8 Mapping fixes                                  | Reading BD's data correctly into Accounts                                                                         |
| P3.9 Ledger write                                   | Idempotency: running twice has the same effect as running once                                                    |
| P3.10 Imports                                       | Batches of 20; a file hash to refuse the same file twice; exceptions instead of silent changes                    |
| P3.11 Tests                                         | Rule tests that need no network                                                                                   |
| P3.12 to P3.15 People, pilot, parallel run, go-live | A pilot proves the workflow; a parallel run proves the figures                                                    |

**Quiz 7.** (1) What is a state machine, in one sentence? (2) Why must the approver be different from the maker and the checker? (3) What does idempotent mean, with an example from the ledger? (4) Tally and the tracker disagree on an invoice. What does the import do?

## P4, Inventory (16 November to 18 December 2026), outline

| Step                      | Concept to learn first                                                                         |
| ------------------------- | ---------------------------------------------------------------------------------------------- |
| P4.1 Lists and categories | Fixed columns for what is filtered; JSON for what varies by category                           |
| P4.2 Routes               | Staff see their own items; Admin sees everything; cost only for Admin, Accounts and management |
| P4.3 Screens and QR       | A QR code is only a web address; the item page still checks sign-in                            |
| P4.4 Excel in and out     | Templates with validation; importing in batches                                                |
| P4.5 Loading the workbook | Keeping existing codes; continuing the numbering after the highest                             |
| P4.6 Retiring the draft   | Why a standalone server with its own passwords is retired                                      |

**Quiz 8.** (1) What does a QR label contain? (2) Why are licence keys not stored in the register? (3) Why does the draft's two-way Excel sync go?

## P5, Forms (7 December 2026 to 30 April 2027), outline

| Step                               | Concept to learn first                                                               |
| ---------------------------------- | ------------------------------------------------------------------------------------ |
| P5.1 Definitions                   | A form described as data, read by both browser and server, so the two never disagree |
| P5.2 Aliases                       | Mail to roles held in the `Teams` list, not to people in code                        |
| P5.3 and P5.4 Engine and directory | One runner for every form; the directory as the single entry point                   |
| P5.5 Pilot                         | One form end to end before the rest                                                  |
| P5.6 Batches                       | Moving the most-used first; owners sign off each form                                |
| P5.7 Retirement                    | Owners decide; the old sheet archived; the old site switched off                     |

**Quiz 9.** (1) What is the advantage of one form engine over ninety pages? (2) Why do owners decide on retiring a form with no recent use? (3) Where do form recipients come from?

## P6, Projects (11 January to 24 April 2027), outline

| Step                                          | Concept to learn first                                                                           |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| P6.1 Decisions                                | Building only after the owner settles the rules                                                  |
| P6.2 and P6.3 Register from handover          | One record per P-Code, created once, by the step that knows the project exists                   |
| P6.4 and P6.5 Import and pilot                | Validation rules from the COO's working model; the P-Code and PARIVESH number never confused     |
| P6.6 Monday update                            | One update per project per week; the latest update drives the register                           |
| P6.7 Verification desk                        | A check by a second person, blocked while a correction is open                                   |
| P6.8 Scope, out-of-scope, liaison, regulatory | Working-day counts; turning red after a threshold                                                |
| P6.9 Milestone achieved                       | The bridge from delivery to Accounts; the ledger's billable row                                  |
| P6.10 Jobs app                                | Timer triggers and schedules written as CRON expressions, in UTC (Monday 09:00 IST is 03:30 UTC) |
| P6.11 and P6.12 Pack, migration, parallel run | Four weeks side by side before the Word files retire                                             |

**Quiz 10.** (1) Why does the handover, not the team, create the register row? (2) What is the CRON expression for Mondays at 03:30 UTC? (3) Why are the P-Code and the PARIVESH number kept apart? (4) What does a parallel run prove?

## P7, MIS (1 March to 1 May 2027), outline

| Step                | Concept to learn first                                          |
| ------------------- | --------------------------------------------------------------- |
| P7.1 Computed views | Totals calculated in the Functions, because Graph cannot sum    |
| P7.2 Views          | One portfolio per P-Code; money only for roles that may see it  |
| P7.3 Speed          | Caching for five minutes; a nightly summary list only if needed |
| P7.4 Wrap-up        | The handbook, and switching off what is replaced                |

**Quiz 11.** (1) Why does MIS keep no database of its own? (2) A view is slow. What are the two remedies, in order?

---

# Part C, running the system after the build

## Where to look when something breaks

| Symptom                          | First place to look                                       | Usual cause                                                        |
| -------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------------ |
| "Something went wrong" on a form | Application Insights, `UNHANDLED` query                   | A value too long for its column; a missing import; a Graph refusal |
| 401 for everyone                 | Entra registration; token settings                        | Expired or rotated secret; wrong audience or token version         |
| 403 for one person               | `UsersRoles` and `ModuleAccess` on that site              | No row, inactive, or role not on the route's list                  |
| A field missing from a mail      | The Function's call to the mail builder, then the builder | Saved but never passed, or passed but never shown                  |
| Mail not arriving                | Logs for `mail not sent`; Exchange message trace          | Alias wrong; mailbox outside the allowed scope                     |
| Wrong stage on a project         | `backfill-stages.js --dry-run`                            | A record written without the stage refresh                         |
| A deleted file still listed      | Documents list check against the folder                   | The folder check failing quietly                                   |
| Slow page                        | Graph filters on unindexed columns                        | A list past 5,000 items                                            |
| Site down after a deploy         | GitHub Actions run log                                    | A syntax error in a Function file                                  |

## Routine tasks

1. **Add a person.** A row in `UsersRoles` (and `ModuleAccess` for a capacity) on production; active within five minutes.
2. **Remove a person.** Set `Active` to No; disabling their Microsoft account ends sign-in everywhere.
3. **Add a column.** Add it to the schema file, run `provision.js --dry-run` on development, then for real, then production with `--site`.
4. **Rotate the secret.** Yearly, and at once after any exposure, in the P0.2 order.
5. **Take a backup.** `export-lists.js` to `exports/`; move the result to an access-controlled place.
6. **Deploy.** Merge a reviewed pull request into `main` after the CSO's sign-off; watch the GitHub Action finish; test one form.

## Handing over to a successor

1. Admin rights: Entra, Azure subscription, GitHub repository, SharePoint sites, Exchange.
2. Where secrets live: the Static Web App's settings and the password manager, never anywhere else.
3. The documents in `docs/`, read in this order: README, PRD, Architecture, this walk-through, Memory.
4. The open decisions and verification items in README.

---

# Part D, quiz answers

**Quiz 1.** (1) `UsersRoles` on that site, and the route's role list. (2) Static Web Apps replaces `Authorization` on requests to managed Functions. (3) Step 9, the mail; Application Insights shows "mail not sent" with the reason. (4) Sends every mail to one tester's address; never in production. (5) No: it remains in history and must be rotated.

**Quiz 2.** (1) They pushed from a clone made before the rewrite. (2) New secret, production, developers, delete old; deleting first breaks the live site until production has the new one. (3) Read and write items and files; it cannot create lists or columns. (4) It never creates lists or columns.

**Quiz 3.** (1) Run the `UNHANDLED` query for that time and read the message. (2) The API response still carries the figure, visible in the browser's network tab. (3) No: `provision.js` never changes an existing column's type; change it in list settings too. (4) It issues a P-Code that production has already given to another project.

**Quiz 4.** (1) Otherwise any signed-in member of staff passes a check that only asks "does this person have a row". (2) It stops the browser running scripts from anywhere but our own site. (3) The line that reads `--site`, and the line that loads `graph.js`, which must come after it. (4) The schema file, the live list, and BackendSchema.md; the schema file is the source of truth.

**Quiz 5.** (1) Only fields deliberately listed can change, so a new sensitive field is safe by default. (2) Old value, new value, who, why (with when). (3) A run that reports what it would do without writing; it catches mapping errors before data is changed. (4) Stop, keep the live project's code, and resolve the old record by hand with BD; never re-issue.

**Quiz 6.** (1) The look changes in one file and stays consistent. (2) Mails already sent link to the old addresses. (3) Sign-in fails at the new address. (4) 4.5 to 1.

**Quiz 7.** (1) A list of statuses with the moves allowed from each. (2) Three people must each agree, so no one person can raise and approve their own payment or invoice. (3) Running it twice has the same effect as once: approving an invoice twice adds only one ledger row. (4) Tally's figure is stored and the difference becomes an exception for a named owner.

**Quiz 8.** (1) The item page's web address. (2) A register many people can read is the wrong place for secrets; they belong in a password manager. (3) Deleting a row in Excel deleted the asset, with no record of who did it.

**Quiz 9.** (1) Rules, mail and storage are built and fixed once. (2) Zero use may mean the page was broken, not that the need has gone. (3) Aliases in the `Teams` list and the people named on the form.

**Quiz 10.** (1) The handover is the moment the project is known to exist, so it is created once, correctly. (2) `0 30 3 * * 1`. (3) They identify different things, and confusing them sends work to the wrong project. (4) That the new system gives the same figures as the old one before the old one is retired.

**Quiz 11.** (1) A second store would drift from the lists and give management two versions of the truth. (2) First cache in the Function; then, if still slow, a nightly summary list.
