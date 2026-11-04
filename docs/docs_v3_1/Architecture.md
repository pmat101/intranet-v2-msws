# Architecture.md, Perfact Intranet

| Control        | Value                                         |
| -------------- | --------------------------------------------- |
| Document       | PG/INT/IT-ARC-001                             |
| Revision       | v2.1, 04-Nov-26. Supersedes v2.0 of 03-Nov-26 |
| Owner          | IT                                            |
| Approver       | IT Head; COO for scope                        |
| Classification | INTERNAL                                      |

**Changes from v2.0.** The Intranet is now the first app built, carrying the induction exam (PE), and it is the first app on the `apps/` and `shared/` layout; `shared/api` is taken from BD's code with the safe filter values and paging already in it. The built-in Static Web Apps sign-in is refused on every app. Section 4 gains a fifth principle, that what decides an outcome stays on the server, which the exam shows most plainly.

**Changes from v1.0.** The single portal of 26 October 2026 is replaced by six apps (Intranet, BD, Accounts, Projects, Assets, MIS), as management decided on 3 November 2026. Each app has its own Static Web App, its own site in each environment and its own registration, writes only to its own site, and shares data through `Share` lists read under list-level grants recorded in a sharing register. The relay between apps becomes queues computed by the receiver and checked nightly. Jobs run from a GitHub Actions schedule, development has its own subscription, and only the IT Head releases to production. The code moves to an `apps/` and `shared/` layout; Inventory becomes Assets.

## 1. Architecture in one paragraph

Six apps, each a plain HTML, CSS and JavaScript frontend on its own **Azure Static Web App** (Free plan) with **managed Azure Functions** on Node.js 22 behind it. People sign in with **MSAL.js** against the app's own Entra ID registration, and each app accepts only tokens issued for itself. The Functions hold all business logic and keep the app's data in **SharePoint lists** on its own site, reached through **Microsoft Graph** with the app's own identity. What other apps may see, the owner publishes into `Share` lists on its own site, and readers are granted read on those lists one by one. Roles come from directory lists on the Intranet site. **GitHub Actions** deploys development and runs scheduled jobs; the IT Head releases production; **Application Insights** records every app's logs.

## 2. Components

Six apps; twelve Free-plan Static Web Apps, production in subscription `Perfact-Intranet` and development in `Perfact-Intranet-Dev`; twelve SharePoint communication sites; eight app registrations (TRD.md, section 4); the private GitHub repository, which also deploys development and runs the job schedule; two sending mailboxes; one Application Insights resource, `appi-perfact-intranet` (Central India).

| App      | Production address       | Static Web App (production / development) | Site (production / development)        | Registration       |
| -------- | ------------------------ | ----------------------------------------- | -------------------------------------- | ------------------ |
| Intranet | intranet.perfactgroup.in | `swa-pg-intranet` / `swa-pg-intranet-dev` | `intranet-prod` / `intranet-dev`       | `Perfact Intranet` |
| BD       | bd.perfactgroup.in       | `swa-perfact-intranet` / `swa-pg-bd-dev`  | `bd-pipeline-prod` / `bd-pipeline-dev` | `Perfact BD`       |
| Accounts | accounts.perfactgroup.in | `swa-pg-accounts` / `swa-pg-accounts-dev` | `accounts-prod` / `accounts-dev`       | `Perfact Accounts` |
| Projects | projects.perfactgroup.in | `swa-pg-projects` / `swa-pg-projects-dev` | `projects-prod` / `projects-dev`       | `Perfact Projects` |
| Assets   | assets.perfactgroup.in   | `swa-pg-assets` / `swa-pg-assets-dev`     | `assets-prod` / `assets-dev`           | `Perfact Assets`   |
| MIS      | mis.perfactgroup.in      | `swa-pg-mis` / `swa-pg-mis-dev`           | `mis-prod` / `mis-dev`                 | `Perfact MIS`      |

BD keeps its Static Web App (which cannot be renamed), its azurestaticapps.net address and its sites; no BD data moves. New production apps sit in `rg-intranet-prod` (Central India), BD in `rg-bd-pipeline`. Sites have no Microsoft 365 group, IT as only owner and no staff permissions. Public identifiers are in ids.md.

```text
  intranet-prod directory: UsersRoles, ModuleAccess, Teams, Vocabularies, Holidays
  (read by all six apps under list-level grants; written only by the Intranet app)

  BD, bd-pipeline-prod                        Projects, projects-prod
  ShareProjects      > Intranet, Projects,    ShareDelivery           > BD, MIS
                       Accounts, MIS          ShareMilestonesAchieved > Accounts, BD, MIS
  ShareHandovers     > Projects, Accounts,    ShareOosFlags           > BD, MIS
                       MIS
  ShareMilestones    > Projects, Accounts,
                       MIS                    Accounts, accounts-prod
  ShareOosDecisions  > Projects               ShareInvoiceStatus      > BD, Projects, MIS
  ShareCommercials   > Accounts, MIS (money)  ShareReceivables        > BD, MIS (money)

  Intranet: ShareProjects; its integrity job reads the eight lists without money.
  Assets: the directory only. MIS: nine share lists; writes only MisSnapshots.
  Each ">" is a list-level read grant. The reader pulls; nothing is pushed.
```

## 3. Folder and file structure

The layout starts with the Intranet in PE. BD moves from `app/` and `api/` into `apps/bd/` in P1; its file names do not change.

```text
apps/
  intranet/  web/ (homepage, exam/, exam/hr/, forms/, directory/, pages/)
             api/ (src/functions/, src/lib/exam.js, src/lib/integrity.js, src/forms/<code>.json, test/)
  bd/        web/ (index.html, project.html, leads/ ... closure/, lib/)
             api/ (src/functions/ as today, src/lib/ as today plus publish.js, test/)
  accounts/  web/ (shell, screens/, lib/)   api/ (accounts-rules, accounts-store, publish.js)
  projects/  web/ (register with intake queue, project, monday, liaison, oos)   api/ (rules, publish.js)
  assets/    web/ (from the Admin draft's browser code)   api/
  mis/       web/ (one page, a tab per view)   api/
             each api/ holds host.json, package.json, local.settings.json.example, src/, test/
shared/
  api/       auth, graph with site map, roles, odata, paging, money shaping, lengths,
             errors, publish helpers, shares/ (one reader per share list), mail, sequences, settings
  web/       vendor/msal-browser.min.js, auth.js, api.js, header.js (launcher), money.js,
             perfact-tokens.css, app.css, fonts/, logo/
provisioning/
  provision.js (--app, --env)   grants.js   access.json   schemas/<app>/
  backfill-stages.js   export-lists.js   list-billing-starts.js   import-*.js
scripts/     build-app.js (copies shared/ into an app)   release.js (one app to production)
             exam-import.js (HR's bank into the Intranet site, from outside the repository)
docs/        INTERNAL documents only
legacy/apps-script/   read-only reference until 1 November 2027
.github/workflows/    development deploy, job schedule
.nvmrc       22
```

`Memory.md` is CONFIDENTIAL and is kept in IT's SharePoint library and the project workspace, not in the repository. Once BD leaves `app/` in P1, `app/admin-dashboard/` sits in no deployed folder; P5 takes its browser code and seed data into `apps/assets/` and removes it. The copies of `shared/` made at build and the Accounts built bundle are never committed.

## 4. Code organisation and the shared library

1. **One request, one handler.** A Function file registers its routes and calls the app's `src/lib/`; only `graph.js` talks to Graph.
2. **Shared before app.** Anything two apps need lives once in `shared/` (TRD.md, sections 2 and 3). `scripts/build-app.js` copies it into the app before deployment, so a change under `shared/` reaches every app at its next deploy.
3. **Other apps' data only through readers.** An app names another app's list only through a reader in `shared/api/shares/`, and only lists in the sharing register. `graph.js` refuses any write to a site other than the app's own `SITE_ID`.
4. **Rules are pure and definitions are data.** Rules files make no Graph calls and are tested without a network; form definitions sit in `apps/intranet/api/src/forms/<code>.json`, read by browser and server alike. Pages import by absolute path (`/shared/api.js`).
5. **What decides an outcome stays on the server.** The browser shows and collects; it never holds an answer key, a mark, a deadline or a price it could change. The exam is the plainest case: `src/lib/exam.js` fixes each sitting's question and option order, keeps the key, saves answers with the server's time and marks, and the browser receives questions without any sign of which option is right.

## 5. Identity and access

1. **Registrations.** Eight, single tenant, each with one 12-month client secret; all expire on one date and are rotated together, and a credential calendar records expiry dates only. Each production registration is its app's sign-in client, API audience and Graph identity; `Perfact BD` is the existing one renamed from Perfact-Intranet, client ID unchanged. `Perfact Dev` serves every development app; `Perfact Provisioning` is used only from the IT Head's machine (TRD.md, section 4).
2. **Sign-in.** Pages read the client ID and tenant from their own app's unauthenticated `GET /api/public-config`, so one build serves both environments. The built-in sign-in of Static Web Apps (`/.auth`) is not used: on the Free plan it admits any Microsoft or GitHub account, and limiting it to one tenant needs the Standard plan, so every app answers 404 at its sign-in addresses. Authorisation-code flow with PKCE, perfactgroup.in accounts only, version 2 tokens. The Entra session carries across apps; apps use `loginRedirect` with a login hint from the launcher, not `ssoSilent`, which fails where third-party cookies are blocked (Safari, iPads).
3. **Token checks.** The token travels in `X-Perfact-Auth`, because Static Web Apps replaces `Authorization`. Every Function checks signature, issuer, audience and expiry first; the audience must be the app's own client ID, so a token for one app is refused by another.
4. **Roles.** `roles.js` reads `UsersRoles` and `ModuleAccess` from the Intranet site, cached five minutes. No row means Staff (today's BD code still answers `no_role`). Each app admits only roles or `ModuleAccess` rows that name it; Staff reach the Intranet and their own Assets items. A leaver is deactivated once and loses every app within five minutes. HR's ExamAdmin capacity covers the exam alone. Only holders of the Intranet's DirectoryAdmin capacity, held by IT alone, change the directory, and any change to Accounts or MIS access appears in the next integrity report.
5. **Assignment.** "Assignment required" is set on the Accounts and MIS enterprise applications, people assigned one by one. Global Administrators bypass it, so daily work is done from a non-admin account.
6. **Money.** Amounts reach only BD, Accounts by capacity, Admin, MIS, the CSO, the COO and top management; never team heads, EIA Coordinators, FAEs, the General Coordinator or delivery roles. Placement (section 6) and allow-list shaping in each server enforce it.
7. **Development.** `Perfact Dev` can write to all six development sites, so there only `graph.js` refuses a cross-site write; in production Graph refuses it too.

## 6. Data and the three sharing rules

1. **Each app writes only to its own site.** No app writes to another app's lists, without exception.
2. **Each app shares by publishing `Share` lists on its own site**, holding only the columns others may read. The owner rebuilds a project's share rows at the end of every write that affects them (`publish(pcode)` in `api/src/lib/publish.js`). A nightly job republishes the projects whose source changed since its last run, so a failed publish repairs itself by morning, and works through every project once a week; it then records its run in the owner's `ShareStatus` list, one heartbeat row per share list. Every share row carries `PublishedAtIso`.
3. **Other apps read only share lists and the Intranet directory, read-only, as listed in the sharing register** `provisioning/access.json`: owner list, reader apps, columns, money or not, IT Head's approval, review date. No grant is made outside it. Grants are list-level (`Lists.SelectedOperations.Selected`, role `read`), applied by `grants.js` after a dry run.

4. **Money stays on the BD and Accounts sites.** Projects holds no fee, milestone amount, invoice or receipt; the two share lists with money, `ShareCommercials` and `ShareReceivables`, are read only by BD, Accounts and MIS.
5. **Handovers are queues computed by the receiver**, which creates its own record keyed on the source ID when its page or nightly job runs (section 8). Nothing is pushed into another app.
6. **A list-level grant breaks permission inheritance on that list**, so `grants.js` also grants the owner `write` on its own listed lists. A site-level grant needs `Sites.FullControl.All`, which no app holds, so the IT Head makes those in Graph Explorer and `grants.js` makes list-level grants only. Grants go to development first.
7. Only BD mints the P-Code; money is integer paise; MIS keeps only monthly snapshots.

## 7. Request flow

### 7.1 Within an app

1. Check the token, resolve role and capacities, confirm admission and the route's roles.
2. Validate the whole request; return every problem before anything is stored.
3. Allocate serials from the app's own `Sequences`, only after validation.
4. Write the records on the app's own site, the main record first.
5. Derive what follows (BD stage, ledger row, register entry), then write the change log or event.
6. Publish the affected share rows with `publish(pcode)`; a failure is logged as `publish failed` and left to the nightly run.
7. Send mail; a failure is logged as `mail not sent`. Neither failure is reported as a failed submission.

A repeat of a request that failed after step 4 completes the missing steps rather than creating a second record. P0 brings the BD handover, billing start and closure to this rule; today they answer "already exists" once the parent row is written. Bulk work comes in batches of at most 20 items.

### 7.2 Across apps: a share-list read

Projects showing its queue "Handed over, not yet taken up":

1. A team member opens the delivery register at projects.perfactgroup.in, which shows the queue at the top; with an Entra session from another app, sign-in returns without a password and the browser holds a token for `Perfact Projects`.
2. The page calls `GET /api/projects/intake` with the token in `X-Perfact-Auth`; Projects refuses any token whose audience is not its own client ID.
3. Projects resolves the caller from the directory on `intranet-prod`, read under its list-level `read` grants on the directory lists and cached, and checks admission.
4. It reads `ShareHandovers` on `bd-pipeline-prod` through the `bd` entry of its site map. Graph allows this only because `access.json` names Projects as a reader and `grants.js` applied the grant. The read filters on indexed columns and follows every page.
5. It lists each published handover without a `DeliveryRegister` row; this read writes nothing. The Admin Head's Take up action, or the nightly job, creates the row, waiting as "Awaiting Admin Head" until a person is named. `PCode` is unique on that list, so a second attempt is refused by SharePoint and treated as done.
6. It returns the queue with "as of" set to the `ShareStatus` heartbeat of `ShareHandovers`.

If another site cannot be read, the app's own pages still work and say what is missing. No app calls another app's API for data.

## 8. The relay across apps

1. **BD to Projects.** BD files the handover (BD03) and publishes `ShareHandovers` and `ShareMilestones`; Projects takes it up by the Admin Head's action or its nightly job, as in section 7.2. Queue: "Handed over, not yet taken up".
2. **Projects to Accounts.** Projects records `MilestoneAchievements` and publishes `ShareMilestonesAchieved`. Accounts creates a `bill_request` for each achieved TermID that has none (unique on `TermID`), with the amount from `ShareCommercials`. Queue: "Achieved, not yet billed". This replaces TF07 and TF22.
3. **Out-of-scope study.** Projects flags it in `OosStudies`, published as `ShareOosFlags`. BD decides in `OosDecisions`, with the fee, and publishes `ShareOosDecisions` without it. An agreed study adds an Additional milestone in `BillingMilestones`, which flows on as in points 1 and 2.
4. **Accounts back.** Accounts publishes `ShareInvoiceStatus` (no amounts) and `ShareReceivables` (amounts). BD's closure reads receivables; Projects shows each milestone as Planned, Achieved, Invoiced or Paid, without amounts.
5. **Cancelled or lost.** A won project the client withdraws is marked `Cancelled` in BD, with a reason. Projects and Accounts show it and stop their queues for it. `lost.js` already refuses Lost after Won and Onboarded.
6. **Integrity check.** The Intranet job `/api/jobs/integrity` reads the share lists nightly and mails the IT Head a short report: projects still "Awaiting Admin Head" two working days after handover, any handover with no register entry after the Projects nightly run, achieved milestones not billed after five working days, records in Projects or Accounts for an unknown or Cancelled P-Code, invoices for an unknown TermID, share list heartbeats older than 26 hours, and any change to Accounts or MIS access in the directory. Working days come from `Holidays`. For this job the Intranet app is a registered reader of the eight share lists without money, never of the two with money. The IT Head owns the daily check.
7. **MIS** reads the share lists live, shows "as of" with the oldest heartbeat of the lists used, and keeps `MisSnapshots` only for trends. A stored read model is added only if a view takes over 10 seconds.

## 9. Scheduled jobs

A scheduled GitHub Actions workflow calls `POST /api/jobs/<name>` on the production apps with each app's `JOBS_KEY`. The production keys are GitHub secrets, since a key can trigger its job and read nothing; production deploy tokens never are.

| Job                                                                    | App and route                               | When                         |
| ---------------------------------------------------------------------- | ------------------------------------------- | ---------------------------- |
| Republish share lists; Projects and Accounts also take up their queues | BD, Projects, Accounts: `/api/jobs/nightly` | Nightly                      |
| Integrity report to the IT Head                                        | Intranet: `/api/jobs/integrity`             | Nightly, after the republish |
| Monday reminders to EIA Coordinators and Admin Heads                   | Projects: `/api/jobs/monday-reminders`      | Monday 09:00 IST             |
| Resend `AccountsOutbox` notices Queued or Failed                       | Accounts: `/api/jobs/outbox`                | Daily                        |
| Items due within 60 days, to Admin                                     | Assets: `/api/jobs/asset-dues`              | Daily                        |
| Monthly `MisSnapshots` rows                                            | MIS: `/api/jobs/snapshot`                   | 1st of each month            |

Runs can be late or skipped, so every job is safe to run twice and catches up. A job ends at 45 seconds like any request, so a long one works in slices and the workflow calls again until it reports nothing left. Other flags (liaison over 30 days, decisions overdue, verification ageing, BD stalls) are computed when a screen opens. Use stays within GitHub Free's allowance of about 2,000 Linux minutes a month; it is estimated well under 1,000 and checked after the first month (README).

## 10. Mail

support@perfactgroup.in sends for BD, Accounts and HR forms; admin@perfactgroup.in for the rest (Projects reminders, Assets alerts, the integrity report, other forms). MIS sends no mail. Each sending registration (`Perfact BD`, `Perfact Intranet`, `Perfact Accounts`, `Perfact Projects`, `Perfact Assets`) has an Exchange RBAC for Applications assignment within the `IntranetSenders` scope, and new registrations get no `Mail.Send` consent in Entra. `Perfact Dev` sends only from a dedicated test mailbox in its own scope, `IntranetDevSenders`, so a development secret cannot send as support@ or admin@. Recipients are role aliases in the `Teams` list; people named on a record are mailed at the address stored with it. The form or app code starts each subject.

Who receives each mail, BD events included, is in AppFlow.md. The handover mail carries no money; P0 removes the personal address in `mail-bd.js`. Text is escaped before web addresses become links. Development apps set `MAIL_REDIRECT_ALL`; production never does.

## 11. Files and document libraries

Each app keeps files only in its own site's library: BD under `{PCode}/` (proposals, confirmations, orders, correspondence); Projects under `{PCode}/` (proof of achieved milestones); Accounts under `{Entity}/{RecordID}/` and `Imports/{yyyy-mm}/` (Tally and Excel files as loaded); Assets under `{ItemCode}/` (photos and history attachments); the Intranet under `Forms/{FormCode}/{SubmissionID}/`. Uploads are raw bytes up to 4 MB, named with type and time. A file deleted in SharePoint drops out of the app's lists, which are checked against the folder. A share row may carry a link (`ProofUrl`, `RelevantDocumentsUrl`); files are never copied between sites.

## 12. Environments and deployment

Development runs in `Perfact-Intranet-Dev` (budget ₹100 a month, alerting on any spend) as `swa-pg-<app>-dev` on `<app>-dev` sites (BD: `swa-pg-bd-dev`, `bd-pipeline-dev`), all under `Perfact Dev`, with test data only. Production runs in `Perfact-Intranet` (budget ₹500 a month, alerts at 50, 90 and 100 per cent) as in section 2.

1. **Practice.** Developers open pull requests into `dev`. The IT Head merges `dev` into `main` after testing on the development apps, tags the release with a signed tag and releases each changed app, normally weekly. A deputy, once the COO approves one (README), holds sealed copies of the release and rotation credentials.
2. **Development.** One workflow runs on push to `dev`, with a matrix of apps filtered by the paths changed (`apps/<app>/**`, and `shared/**` for all six), using development deploy tokens from GitHub secrets.
3. **Production.** `release.js`, built in PE and used for BD from P0.20, runs from a clean checkout of a tagged commit on `main` and deploys with the Static Web Apps CLI and the app's token from the password manager. GitHub Free private repositories have no protected branches or deployment approvals, and any collaborator could push to `main` or move a tag. Keeping production tokens out of GitHub makes the IT Head the only releaser, and `release.js` releases only a tag signed by the IT Head, after showing the changes since the last release. The BD workflow's deploy on push to `main` is removed and its token reset.
4. **Previews** are off on every app (`stagingEnvironmentPolicy` Disabled, no `pull_request` trigger), since a preview copies production's settings.
5. **Runtime and health.** `apiRuntime` is `node:22` in every `staticwebapp.config.json`, and `.nvmrc` holds 22; Node 22 reaches end of life in April 2027 and all six apps move together. `/api/health` returns the deployed commit and whether each site the app uses can be read.
6. **Domains.** Add the address to the app's registration, then the DNS record, then attach it in the Static Web App.

## 13. How the drafts fit

| Draft                                               | Kept                                                                                                                                                                | Changed                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Accounts, the CSO's draft of 13-Oct-26              | Record, event, reference and outbox lists and their model; rules and tests; every screen; the Tally importer; reference tabs; saves of 20 records                   | Own app and site; `ModuleAccess` capacities instead of `AccountsPeople` and first names; numbers, authority, checks, status changes and events on the server; snapshot paged and built from five share lists instead of seven BD lists, with the team and account owner from `ShareHandovers` and the margin from `ShareCommercials`; an AccountOwner capacity for the team head's scope confirmation, without amounts; `ledger-invoice` and all writes to BD lists dropped; notices sent and retried; UTC timestamps; screens as source modules |
| Assets, the Admin draft of 28-Oct-26                | Thirty-three categories in seven groups and their fields, code scheme, statuses, history types, QR labels, due-date alerts, Excel import and download, browser code | 34 Express routes rewritten as Functions; SQLite to lists; local accounts and default password to Microsoft sign-in; disk to the site library; two-way Excel sync to import and download; "SSID Password" and "License Key" dropped; labels point to assets.perfactgroup.in                                                                                                                                                                                                                                                                      |
| P13 Project Desk package, September 2026            | Screens, vocabularies, validations, import checks, Monday rules, the P-Code and PARIVESH number kept apart                                                          | Azure SQL, App Service and Power BI Embedded to lists on `projects-*`, plain pages and MIS; server roles and capacities; no amounts in Projects; out-of-scope decisions and fees in BD                                                                                                                                                                                                                                                                                                                                                           |
| New Joiner Exam, the COO's package of November 2026 | Questions, ten papers and their level mix, screens (navigator, flags, keyboard, timer, result, print), the HR print view                                            | The bank and papers in Intranet lists, loaded by script; answers, marking, timing and the choice of paper on the server; identity from sign-in instead of typed fields; progress on the server instead of browser storage; results stored and mailed to HR from support@ instead of a mail draft on the joiner's device; the HR view behind ExamAdmin instead of a page setting; built-in sign-in replaced by MSAL                                                                                                                               |
| Homepage, `app/forms/draft-home.html`               | Greeting, "Start here", resources, teams; the forms directory and content pages                                                                                     | Becomes the Intranet homepage with the common header and launcher, role-filtered links, search and "My work"                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Design language 2.1 (design module v2) of 09-Oct-26 | Tokens, components, fonts, logo                                                                                                                                     | Held once in `shared/web` (Design.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |

## 14. Monitoring

Every app logs to `appi-perfact-intranet` under its own role name, with a daily cap that keeps it inside the ₹500 budget. `host.json` sets the level to Information. Handlers log `UNHANDLED in <name>` with the stack; useful queries look for `UNHANDLED`, `mail not sent`, `publish failed` and `refused`. Each job logs one line per run with its counts. The integrity report and `/api/health` are the daily checks.

## 15. Trade-offs

| Item                                              | Position                                                                                                                                                                                                                                          |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Six apps on separate sites, not one portal        | Management's decision. Graph grants, not only code, keep each app's data from the others; an app is released or rolled back alone; a fault or leaked secret reaches one site                                                                      |
| Share lists, not app-to-app API calls             | A reader never depends on another app being up or quick; no service-to-service tokens; the owner chooses which columns leave its site                                                                                                             |
| Share lists, not site-wide grants or copies       | A site-wide grant would expose every list, money included. Each fact is kept once and rebuilt from source nightly; MIS snapshots are the one deliberate copy                                                                                      |
| Cost and upkeep                                   | No extra spend. Upkeep is the sharing register, twelve sets of settings, eight secrets rotated on one date and one release per changed app                                                                                                        |
| The exam on the Free plan                         | Answers never leave the server, so a determined joiner learns only the questions of their own paper; the timer is the server's. The paper can still be read aloud or photographed: the exam is a check on reading the guide, not a proctored test |
| Free plan; jobs on GitHub Actions                 | No uptime commitment, including Accounts at the March close; Standard is one setting per app. Job runs may be late or skipped, so jobs are idempotent                                                                                             |
| SharePoint, not a database; Tally stays the books | Thousands of rows a year, kept fast by indexes and paging; Accounts reconciles with Tally and never posts to it                                                                                                                                   |
