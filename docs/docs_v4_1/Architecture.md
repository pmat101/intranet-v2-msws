# Architecture.md, Perfact Intranet

| Control        | Value                                         |
| -------------- | --------------------------------------------- |
| Document       | PG/INT/IT-ARC-001                             |
| Revision       | v3.0, 20-Nov-26. Supersedes v2.1 of 04-Nov-26 |
| Owner          | IT                                            |
| Approver       | IT Head; COO for scope                        |
| Classification | INTERNAL                                      |

**Changes from v2.1.** After the council review of 20 November 2026: one private repository per app plus `perfact-platform`, all with fresh history, with shared code copied into each app at a pinned version (sections 3 and 4); every app publishes on a push to `main`, so the release script, signed tags and production tokens kept out of GitHub are dropped (section 12); development apps only for BD, the Intranet and Accounts, inside the production subscription; nightly backups and what separate apps do and do not protect (section 14); BD's work orders and the share list `ShareWorkOrders` (sections 2 and 8).

**Changes from v2.0.** The Intranet is now the first app built, carrying the induction exam (PE), and it is the first app on the `apps/` and `shared/` layout; `shared/api` is taken from BD's code with the safe filter values and paging already in it. The built-in Static Web Apps sign-in is refused on every app. Section 4 gains a fifth principle, that what decides an outcome stays on the server, which the exam shows most plainly.

**Changes from v1.0.** The single portal of 26 October 2026 is replaced by six apps (Intranet, BD, Accounts, Projects, Assets, MIS), as management decided on 3 November 2026. Each app has its own Static Web App, its own site in each environment and its own registration, writes only to its own site, and shares data through `Share` lists read under list-level grants recorded in a sharing register. The relay between apps becomes queues computed by the receiver and checked nightly. Jobs run from a GitHub Actions schedule, development has its own subscription, and only the IT Head releases to production. The code moves to an `apps/` and `shared/` layout; Inventory becomes Assets.

## 1. Architecture in one paragraph

Six apps, each a plain HTML, CSS and JavaScript frontend on its own **Azure Static Web App** (Free plan) with **managed Azure Functions** on Node.js 22 behind it. People sign in with **MSAL.js** against the app's own Entra ID registration, and each app accepts only tokens issued for itself. The Functions hold all business logic and keep the app's data in **SharePoint lists** on its own site, reached through **Microsoft Graph** with the app's own identity. What other apps may see, the owner publishes into `Share` lists on its own site, and readers are granted read on those lists one by one. Roles come from directory lists on the Intranet site. **GitHub Actions** publishes each app when its `main` changes and runs scheduled jobs, including nightly backups; **Application Insights** records every app's logs.

## 2. Components

Six apps; nine Free-plan Static Web Apps in subscription `Perfact-Intranet` (six for production, and development apps for BD, the Intranet and Accounts only); twelve SharePoint communication sites, a development and a production site for each app; eight app registrations (TRD.md, section 4); seven private GitHub repositories, one per app plus `perfact-platform`, which publish each app and run the job schedule; two sending mailboxes; one Application Insights resource, `appi-perfact-intranet` (Central India).

| App      | Production address       | Static Web App (production / development) | Site (production / development)        | Registration       |
| -------- | ------------------------ | ----------------------------------------- | -------------------------------------- | ------------------ |
| Intranet | intranet.perfactgroup.in | `swa-pg-intranet` / `swa-pg-intranet-dev` | `intranet-prod` / `intranet-dev`       | `Perfact Intranet` |
| BD       | bd.perfactgroup.in       | `swa-perfact-intranet` / `swa-pg-bd-dev`  | `bd-pipeline-prod` / `bd-pipeline-dev` | `Perfact BD`       |
| Accounts | accounts.perfactgroup.in | `swa-pg-accounts` / `swa-pg-accounts-dev` | `accounts-prod` / `accounts-dev`       | `Perfact Accounts` |
| Projects | projects.perfactgroup.in | `swa-pg-projects` / none (tested locally) | `projects-prod` / `projects-dev`       | `Perfact Projects` |
| Assets   | assets.perfactgroup.in   | `swa-pg-assets` / none (tested locally)   | `assets-prod` / `assets-dev`           | `Perfact Assets`   |
| MIS      | mis.perfactgroup.in      | `swa-pg-mis` / none (tested locally)      | `mis-prod` / `mis-dev`                 | `Perfact MIS`      |

BD keeps its Static Web App (which cannot be renamed), its azurestaticapps.net address and its sites; no BD data moves. New production apps sit in `rg-intranet-prod` (Central India), development apps in `rg-intranet-dev`, BD in `rg-bd-pipeline`; nine apps stay within the ten the Free plan allows per subscription, so no second subscription is needed. Sites have no Microsoft 365 group, IT as only owner and no staff permissions. Public identifiers are in ids.md.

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
  ShareWorkOrders    > Accounts, MIS (money)

  Intranet: ShareProjects; its integrity job reads the eight lists without money.
  Assets: the directory only. MIS: nine share lists; writes only MisSnapshots.
  Each ">" is a list-level read grant. The reader pulls; nothing is pushed.
```

## 3. Repositories, folders and files

Seven private repositories in the IT Head's GitHub account, each started empty with no history carried from the old repository: `perfact-platform` and one per app (`perfact-intranet`, `perfact-bd`, `perfact-assets`, `perfact-accounts`, `perfact-projects`, `perfact-mis`; the last two are created when their phase starts). A teammate is added only to the repository he is working in, and removed when the task ends. The old repository `intranet-v2-msws` is kept as a bundle in IT's restricted library and deleted from GitHub (ImplementationPlan.md, F4).

```text
perfact-platform/   shared/web/     MSAL, auth.js, api.js; tokens, fonts, app.css (P5.4); header (P3)
                    shared/api/     auth, graph with site map, odata (lit), paging, roles, mail,
                                    errors, backup, publish helpers, shares/ (one reader per share list)
                    shared/test/    tests of the shared code, no network
                    shared/tools/   check-repo.sh, sync-shared.sh
                    provisioning/   provision.js, grants.js, restore.js, export-lists.js, access.json
                    scripts/        exam-import.js, import-*.js
                    docs/           INTERNAL documents only
perfact-<app>/      web/            published pages; web/shared/ is the synced copy
                    api/            host.json, package.json, local.settings.json.example,
                                    src/functions/, src/lib/, src/shared/ (synced), test/
                    schema/         the app's list definitions
                    reference/      never published (the Intranet keeps the legacy Apps Script here)
                    scripts/        sync-shared.sh, check-repo.sh (synced), the app's own scripts
                    shared.lock     the shared version and a fingerprint of every synced file
                    .nvmrc (22)     .github/workflows/deploy.yml, jobs.yml
```

`README.md` and `Memory.md` are CONFIDENTIAL and are kept in IT's SharePoint library and the project workspace, never in any repository. Exports, backups, the exam bank and key, staff photos and any data file never enter a repository; the repository check refuses them (Rules.md, section 10).

## 4. Code organisation and the shared library

1. **One request, one handler.** A Function file registers its routes and calls the app's `src/lib/`; only `graph.js` talks to Graph.
2. **Shared before app, at a pinned version.** Anything two apps need lives once in `perfact-platform/shared/` (TRD.md, sections 2 and 3), tagged `shared-v1.0`, `shared-v1.1` and so on. Each app runs `scripts/sync-shared.sh <tag>` on the IT Head's Mac, which copies that version into `web/shared/` and `api/src/shared/` and writes `shared.lock`; the workflow refuses to publish if the copy was edited by hand. A shared change therefore reaches an app only when that app is synced and tested, and a faulty shared change breaks one app, not six.
3. **Other apps' data only through readers.** An app names another app's list only through a reader in `shared/api/shares/`, and only lists in the sharing register. `graph.js` refuses any write to a site other than the app's own `SITE_ID`.
4. **Rules are pure and definitions are data.** Rules files make no Graph calls and are tested without a network; form definitions sit in `perfact-intranet/api/src/forms/<code>.json`, read by browser and server alike. Pages import by absolute path (`/shared/api.js`).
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

4. **Money stays on the BD and Accounts sites.** Projects holds no fee, milestone amount, invoice or receipt; the three share lists with money, `ShareCommercials`, `ShareWorkOrders` and `ShareReceivables`, are read only by BD, Accounts and MIS.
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

0. **Work orders.** A P-Code can hold several work orders: the original, additional studies, later orders and renewals of recurring work (CTE, CTO, dust audit, compliance). Each has its own value, dates and milestones and starts its own billing; milestones keep their TermID as the key across apps and carry their `WorkOrderID`. BD publishes `ShareWorkOrders` (with money, for Accounts and MIS) and adds the work order to `ShareMilestones` (without money), so Projects groups milestones by order and Accounts quotes the client's order on the invoice.
1. **BD to Projects.** BD files the handover (BD03) and publishes `ShareHandovers` and `ShareMilestones`; Projects takes it up by the Admin Head's action or its nightly job, as in section 7.2. Queue: "Handed over, not yet taken up".
2. **Projects to Accounts.** Projects records `MilestoneAchievements` and publishes `ShareMilestonesAchieved`. Accounts creates a `bill_request` for each achieved TermID that has none (unique on `TermID`), with the planned amount and the client's order number from `ShareWorkOrders`. Queue: "Achieved, not yet billed". This replaces TF07 and TF22.
3. **Out-of-scope study.** Projects flags it in `OosStudies`, published as `ShareOosFlags`. BD decides in `OosDecisions`, with the fee, and publishes `ShareOosDecisions` without it. An agreed study becomes an Additional work order with its milestones, which flow on as in points 1 and 2.
4. **Accounts back.** Accounts publishes `ShareInvoiceStatus` (no amounts) and `ShareReceivables` (amounts). BD's closure reads receivables; Projects shows each milestone as Planned, Achieved, Invoiced or Paid, without amounts.
5. **Cancelled or lost.** A won project the client withdraws is marked `Cancelled` in BD, with a reason. Projects and Accounts show it and stop their queues for it. `lost.js` already refuses Lost after Won and Onboarded.
6. **Integrity check.** The Intranet job `/api/jobs/integrity` reads the share lists nightly and mails the IT Head a short report: projects still "Awaiting Admin Head" two working days after handover, any handover with no register entry after the Projects nightly run, achieved milestones not billed after five working days, records in Projects or Accounts for an unknown or Cancelled P-Code, invoices for an unknown TermID, share list heartbeats older than 26 hours, and any change to Accounts or MIS access in the directory. Working days come from `Holidays`. For this job the Intranet app is a registered reader of the eight share lists without money, never of the two with money. The IT Head owns the daily check.
7. **MIS** reads the share lists live, shows "as of" with the oldest heartbeat of the lists used, and keeps `MisSnapshots` only for trends. A stored read model is added only if a view takes over 10 seconds.

## 9. Scheduled jobs

Each app's `jobs.yml` calls `POST /api/jobs/<name>` on its production app on a GitHub schedule, with the app's `JOBS_KEY` held as a secret of that repository; a key can trigger its job and read nothing.

| Job                                                                                                                                  | App and route                               | When                                   |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- | -------------------------------------- |
| Back up every list of the app's own site                                                                                             | Every app: `/api/jobs/backup`               | Nightly                                |
| Republish share lists; Projects and Accounts also take up their queues; BD also sends renewal alerts and follow-up and stall digests | BD, Projects, Accounts: `/api/jobs/nightly` | Nightly (BD's stall digest on Mondays) |
| Close exam sittings whose time ran out, and mail HR                                                                                  | Intranet: `/api/jobs/exam-close`            | Nightly                                |
| Integrity report to the IT Head                                                                                                      | Intranet: `/api/jobs/integrity`             | Nightly, after the republish           |
| Monday reminders to EIA Coordinators and Admin Heads                                                                                 | Projects: `/api/jobs/monday-reminders`      | Monday 09:00 IST                       |
| Resend `AccountsOutbox` notices Queued or Failed                                                                                     | Accounts: `/api/jobs/outbox`                | Daily                                  |
| Items due within 60 days, to Admin                                                                                                   | Assets: `/api/jobs/asset-dues`              | Daily                                  |
| Monthly `MisSnapshots` rows                                                                                                          | MIS: `/api/jobs/snapshot`                   | 1st of each month                      |

Runs can be late or skipped, so every job is safe to run twice and catches up. A job that answers with an error fails its workflow run, and GitHub mails the person who last changed the schedule, the IT Head; a failed backup is therefore known the next morning. A job ends at 45 seconds like any request, so a long one works in slices and the workflow calls again until it reports nothing left. Other flags (liaison over 30 days, decisions overdue, verification ageing, BD stalls on screen) are computed when a screen opens. All seven repositories share GitHub Free's allowance of 2,000 minutes a month, each run rounded up to a whole minute; publishing and jobs stop if it runs out, so use is checked monthly (README).

## 10. Mail

support@perfactgroup.in sends for BD, Accounts and HR forms; admin@perfactgroup.in for the rest (Projects reminders, Assets alerts, the integrity report, other forms). MIS sends no mail. Each sending registration (`Perfact BD`, `Perfact Intranet`, `Perfact Accounts`, `Perfact Projects`, `Perfact Assets`) has an Exchange RBAC for Applications assignment within the `IntranetSenders` scope, and new registrations get no `Mail.Send` consent in Entra. `Perfact Dev` sends only from a dedicated test mailbox in its own scope, `IntranetDevSenders`, so a development secret cannot send as support@ or admin@. Recipients are role aliases in the `Teams` list; people named on a record are mailed at the address stored with it. The form or app code starts each subject.

Who receives each mail, BD events included, is in AppFlow.md. The handover mail carries no money; P0 removes the personal address in `mail-bd.js`. Text is escaped before web addresses become links. Development apps set `MAIL_REDIRECT_ALL`; production never does.

## 11. Files and document libraries

Each app keeps files only in its own site's library: BD under `{PCode}/` (proposals, confirmations, orders, correspondence); Projects under `{PCode}/` (proof of achieved milestones); Accounts under `{Entity}/{RecordID}/` and `Imports/{yyyy-mm}/` (Tally and Excel files as loaded); Assets under `{ItemCode}/` (photos and history attachments); the Intranet under `Forms/{FormCode}/{SubmissionID}/`. Uploads are raw bytes up to 4 MB, named with type and time. A file deleted in SharePoint drops out of the app's lists, which are checked against the folder. A share row may carry a link (`ProofUrl`, `RelevantDocumentsUrl`); files are never copied between sites.

## 12. Environments and publishing

Production and development apps all sit in subscription `Perfact-Intranet` (budget ₹500 a month, alerts at 50, 90 and 100 per cent): production as in section 2, development as `swa-pg-intranet-dev`, `swa-pg-bd-dev` and later `swa-pg-accounts-dev` in `rg-intranet-dev`, all under `Perfact Dev` on the `-dev` sites with made-up data. Assets, Projects and MIS have development sites but no development app; they are tested on the developer's machine against their development sites.

1. **Practice.** Work is done on a branch, read by the IT Head and merged by him. Where the app has a development app, the branch is merged into `dev` first, which publishes to the development app, and `dev` into `main` when it has been tried. Three people push; GitHub Free cannot enforce review in a personal account, so the habit and the checks below are the control (README 44).
2. **Publishing.** Each repository's `deploy.yml` runs on a push to `main` (and to `dev` where there is a development app) and on nothing else: no pull-request previews, no manual runs. It publishes only pushes made by the IT Head, one run at a time per app, and before publishing it runs the repository check (allowed file types only; no data files, photos, CONFIDENTIAL documents, file names with "@" or "draft", settings files or secrets), checks `shared.lock`, and runs the app's tests. After publishing it checks that `/api/health` reports the new commit. The deploy token is a secret of that repository only.
3. **Data changes first.** A list or column is created on the development site, then on production, before the code that uses it is merged; columns are added, never renamed or deleted. New behaviour that touches money or many records goes live switched off by a `Settings` row and is switched on after a check on production. Data scripts take a backup and run dry first.
4. **Rollback** is `git revert` of the bad commit and a push. It restores code, not data; data is restored as in section 14.
5. **Previews** are off on every app (`stagingEnvironmentPolicy` Disabled), since a preview copies production's settings.
6. **Runtime and health.** `apiRuntime` is `node:22` in every `staticwebapp.config.json`, and `.nvmrc` holds 22; Node 22 reaches end of life in April 2027 and all apps move together. `/api/health` returns the deployed commit and whether each site the app uses can be read.
7. **Domains.** Add the address to the app's registration, then the DNS record, then attach it in the Static Web App.
8. **Quiet periods.** Once Accounts is live, nothing is merged to `perfact-accounts` in the last three working days of a month or during the March close.

## 13. How the drafts fit

| Draft                                                                                        | Kept                                                                                                                                                                | Changed                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Accounts, the CSO's draft of 13-Oct-26                                                       | Record, event, reference and outbox lists and their model; rules and tests; every screen; the Tally importer; reference tabs; saves of 20 records                   | Own app and site; `ModuleAccess` capacities instead of `AccountsPeople` and first names; numbers, authority, checks, status changes and events on the server; snapshot paged and built from five share lists instead of seven BD lists, with the team and account owner from `ShareHandovers` and the margin from `ShareCommercials`; an AccountOwner capacity for the team head's scope confirmation, without amounts; `ledger-invoice` and all writes to BD lists dropped; notices sent and retried; UTC timestamps; screens as source modules |
| Assets, the Admin draft of 28-Oct-26                                                         | Thirty-three categories in seven groups and their fields, code scheme, statuses, history types, QR labels, due-date alerts, Excel import and download, browser code | 34 Express routes rewritten as Functions; SQLite to lists; local accounts, sessions and default password to Microsoft sign-in; disk to the site library; the two-way OneDrive sync and the backup ZIP (which held password hashes) dropped; "SSID Password" and "License Key" dropped; IP, MAC, SIM, IMEI and mobile fields only if Admin needs them, never on labels; labels point to https://assets.perfactgroup.in                                                                                                                            |
| P13 Project Desk package, September 2026                                                     | Screens, vocabularies, validations, import checks, Monday rules, the P-Code and PARIVESH number kept apart                                                          | Azure SQL, App Service and Power BI Embedded to lists on `projects-*`, plain pages and MIS; server roles and capacities; no amounts in Projects; out-of-scope decisions and fees in BD                                                                                                                                                                                                                                                                                                                                                           |
| New Joiner Exam, the COO's package of November 2026                                          | Questions, ten papers and their level mix, screens (navigator, flags, keyboard, timer, result, print), the HR print view                                            | The bank and papers in Intranet lists, loaded by script; answers, marking, timing and the choice of paper on the server; identity from sign-in instead of typed fields; progress on the server instead of browser storage; results stored and mailed to HR from support@ instead of a mail draft on the joiner's device; the HR view behind ExamAdmin instead of a page setting; built-in sign-in replaced by MSAL                                                                                                                               |
| Homepage draft, `draft-home.html` (kept in `perfact-intranet/reference/home-draft/` from F4) | Greeting, "Start here", resources, teams; the forms directory and content pages                                                                                     | Becomes the Intranet homepage with the common header and launcher, role-filtered links, search and "My work"                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Design language 2.1 (design module v2) of 09-Oct-26                                          | Tokens, components, fonts, logo                                                                                                                                     | Held once in `shared/web` (Design.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |

## 14. Monitoring and backups

Every app logs to `appi-perfact-intranet` under its own role name, with a daily cap that keeps it inside the ₹500 budget. `host.json` sets the level to Information. Handlers log `UNHANDLED in <name>` with the stack; useful queries look for `UNHANDLED`, `mail not sent`, `publish failed` and `refused`. Each job logs one line per run with its counts. The integrity report and `/api/health` are the daily checks.

**Separate apps are isolation, not backup.** Management chose separate apps so that one app being down or holding a wrong entry does not spread. What separation gives: a bad publish or a broken list stops one app; Graph grants stop one app writing another's lists; a leaked secret reaches one site. What it does not give is a second copy of the data: each record exists once, a wrong entry reaches every reader through the share lists by the next morning, and all six apps still depend on Entra ID, SharePoint, the Intranet directory and one GitHub account. Backups are therefore separate:

1. **Nightly, by each app.** `/api/jobs/backup` writes every list of the app's own site as JSON into a `Backups` library on that site, keeping 35 daily and 12 month-end folders. Share lists are not backed up, since they are rebuilt from their sources; on MIS only `MisSnapshots` is.
2. **Weekly, and before any migration, schema change or bulk script,** the IT Head runs `export-lists.js` for each production site into an IT-only library on a separate site.
3. **One wrong entry** is put right through the app's own edit, using the old value in `ChangeLog` or the list's version history, so share rows and the log stay correct. A deleted item or list comes back from the site recycle bin within 93 days.
4. **A lost list** is recreated with `provision.js` and reloaded from the latest backup with `restore.js`; links hold because records are linked by issued IDs, not SharePoint item IDs. `Sequences` is never restored below the highest number already issued, or P-Codes would repeat.
5. **A lost site** is restored from the SharePoint admin centre within 93 days. Microsoft 365 Backup, which restores a whole site to an earlier date, and a Purview retention policy are options for management (README 45).
6. **A restore is practised on development every quarter.**

## 15. Trade-offs

| Item                                              | Position                                                                                                                                                                                                                                                                |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Six apps on separate sites, not one portal        | Management's decision. Graph grants, not only code, keep each app's data from the others; an app is published or rolled back alone; a fault or leaked secret reaches one site. It is not a backup (section 14)                                                          |
| One repository per app, not one for all           | Access is given per repository, the only boundary GitHub Free offers in a personal account; fresh history leaves old secrets and files behind; a faulty shared change breaks one app. The cost is a small sync commit in each app for a shared fix                      |
| Publishing on every push to `main`                | The IT Head's choice for a team of three. Convenient and quick to roll back; the price is that anyone who can push to a repository can change that app's live site, which the per-repository access, the workflow's checks and a weekly look at the Actions log contain |
| Share lists, not app-to-app API calls             | A reader never depends on another app being up or quick; no service-to-service tokens; the owner chooses which columns leave its site                                                                                                                                   |
| Share lists, not site-wide grants or copies       | A site-wide grant would expose every list, money included. Each fact is kept once and rebuilt from source nightly; MIS snapshots are the one deliberate copy                                                                                                            |
| Cost and upkeep                                   | No extra spend. Upkeep is the sharing register, nine sets of app settings, eight secrets rotated on one date, seven repositories and their Actions minutes                                                                                                              |
| The exam on the Free plan                         | Answers never leave the server, so a determined joiner learns only the questions of their own paper; the timer is the server's. The paper can still be read aloud or photographed: the exam is a check on reading the guide, not a proctored test                       |
| Free plan; jobs on GitHub Actions                 | No uptime commitment, including Accounts at the March close; Standard is one setting per app. Job runs may be late or skipped, so jobs are idempotent                                                                                                                   |
| SharePoint, not a database; Tally stays the books | Thousands of rows a year, kept fast by indexes and paging; Accounts reconciles with Tally and never posts to it                                                                                                                                                         |
