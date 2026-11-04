# TRD.md, technical requirements

| Control        | Value                                                           |
| -------------- | --------------------------------------------------------------- |
| Document       | PG/INT/IT-TRD-001                                               |
| Revision       | v2.0, 03-Nov-26. Supersedes PG/INT/IT-TRD-001 v1.0 of 27-Oct-26 |
| Owner          | IT                                                              |
| Approver       | IT Head; COO for scope                                          |
| Classification | INTERNAL                                                        |

**Changes from v1.0.** One portal becomes six apps on twelve Static Web Apps in two subscriptions, with eight registrations and list-level Graph grants. Jobs move from a separate Functions app to a GitHub Actions schedule. Routes are grouped by app, and every app gains `public-config`, `health` and job routes. Settings gain `SITES` and `JOBS_KEY`; tooling gains `grants.js`, `build-app.js` and `release.js`; new limits are the Free plan's ten apps per subscription, inheritance broken by list grants, and the Actions allowance.

Every technology, route, permission, setting and limit the six apps depend on. Architecture.md explains why; BackendSchema.md covers the data. Routes marked planned do not exist yet; their phase is in Phases.md.

## 1. Platform

| Layer                        | Technology                                                                                                                  | Cost                           |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| Hosting                      | Azure Static Web Apps, Free plan: six production apps in `Perfact-Intranet`, six development apps in `Perfact-Intranet-Dev` | ₹0                             |
| API                          | Managed Azure Functions, Node.js 22 (`apiRuntime` `node:22`), HTTP only                                                     | ₹0                             |
| Scheduled jobs               | GitHub Actions schedule calling key-protected routes                                                                        | ₹0, within GitHub Free         |
| Data, files, identity, Graph | SharePoint lists and libraries on twelve sites; Entra ID with eight registrations and MSAL.js; Microsoft Graph              | ₹0, within Microsoft 365       |
| Monitoring                   | Application Insights `appi-perfact-intranet`, one resource with a daily cap                                                 | Within the ₹500 monthly budget |
| Source and deployment        | Private GitHub repository; Actions for development; Static Web Apps CLI for production                                      | ₹0                             |

Budgets: `Perfact-Intranet` ₹500 a month, alerts at 50, 90 and 100 per cent; `Perfact-Intranet-Dev`, under the same billing account, ₹100 a month alerting on any spend. Free plan quotas are in section 8. Moving an app to Standard is one setting and can be reversed; it is not planned.

## 2. Frontend

Plain HTML, CSS and JavaScript (ES2020 and later) with no framework. The only build step is `scripts/build-app.js`, which copies `shared/web` into the app as `/shared/`. Pages import modules by absolute path. Supported browsers: current Edge, Chrome and Safari, including iPads and phones. Browser storage holds only the theme choice and unsent form drafts.

| Module                                                                                      | Where             | Role                                                                                                                          | Status                                                                          |
| ------------------------------------------------------------------------------------------- | ----------------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `vendor/msal-browser.min.js`                                                                | `shared/web`      | Sign-in, committed with its licence                                                                                           | Built (`app/lib/vendor/` today)                                                 |
| `auth.js`                                                                                   | `shared/web`      | Reads `/api/public-config`; `loginRedirect` with a login hint; API tokens; `getGraphToken` for the photo                      | Built; `public-config` from P1, when `auth-config.js` and its written-in IDs go |
| `api.js`, `money.js`                                                                        | `shared/web`      | Fetch wrapper adding `X-Perfact-Auth` and unwrapping the envelope, `postBinary` for uploads; paise and rupees, lakh and crore | Built                                                                           |
| `header.js`                                                                                 | `shared/web`      | Common header with the app launcher, showing only apps the person may open                                                    | Planned; replaces `navigation.js`                                               |
| `perfact-tokens.css`, `app.css`, `fonts/`, `logo/`, `theme.js`, `ui.js`, `people-picker.js` | `shared/web`      | Design language (Design.md), theme, dialogs and states, colleagues chosen from the directory                                  | Planned; `tokens.css` today                                                     |
| `vocab.js`, `handover-lists.js`, `client-panel.js`, `locked-pcode.js`                       | `apps/bd/web/lib` | BD vocabularies, handover lists, client panel, locked P-Code                                                                  | Built                                                                           |
| `form-runner.js`; `qr.js`                                                                   | Intranet; Assets  | Forms from their definitions; QR labels and scanning                                                                          | Planned                                                                         |

## 3. API

All routes are anonymous at the platform level and authenticate inside the Function. Each response uses one envelope, `{ ok: true, data }` or `{ ok: false, error: { code, message, errors } }`, with the matching HTTP status. Each request must finish within 45 seconds, so bulk work is sent in batches of at most 20 items.

### 3.1 On every app (planned)

| Route                | Method | Caller                         | Purpose                                                                                            |
| -------------------- | ------ | ------------------------------ | -------------------------------------------------------------------------------------------------- |
| `/api/public-config` | GET    | Anyone                         | Tenant ID, client ID and API scope of this app                                                     |
| `/api/health`        | GET    | Anyone                         | Deployed commit, missing settings (never values), whether each site in `SITE_ID` and `SITES` reads |
| `/api/whoami`        | GET    | Any admitted caller            | Name, main role and this app's capacities. Built in BD                                             |
| `/api/jobs/<name>`   | POST   | Holder of the app's `JOBS_KEY` | Runs one slice of a job; returns counts and whether more remains                                   |

### 3.2 BD, built (23 routes)

From P1 these live in `apps/bd/api/src/functions/`; the routes do not change.

| Route                   | Method | Roles                                        | Purpose                                                                                    |
| ----------------------- | ------ | -------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `/api/health`           | GET    | Anyone                                       | Reports missing configuration                                                              |
| `/api/whoami`           | GET    | Any active `UsersRoles` row                  | Name and role                                                                              |
| `/api/leads`            | POST   | BD, Admin, CSO, COO                          | BD01A: validate, deduplicate, mint, store, mail                                            |
| `/api/groups/search`    | GET    | Any active `UsersRoles` row                  | Existing-company suggestions                                                               |
| `/api/approval`         | POST   | BD, TechLead, LU, Admin, CSO, COO            | Qualification decision; a decline marks the project lost                                   |
| `/api/proposal`         | POST   | BD, Admin, CSO, COO                          | BD01B quote ladder                                                                         |
| `/api/proposal/sent`    | POST   | BD, Admin, CSO, COO                          | Proposal reached the client                                                                |
| `/api/commercials`      | POST   | BD, Accounts, Admin, CSO, COO                | BD02a cost stack and gates                                                                 |
| `/api/billing/start`    | POST   | BD, Accounts, Admin, CSO, COO                | BD02b acceptance, tax details, ledger commitment                                           |
| `/api/handover`         | POST   | BD, TeamHead, Admin, CSO, COO                | BD03 handover and billing milestones                                                       |
| `/api/closure`          | POST   | BD, Accounts, Admin, CSO, COO                | BD05 closure and after-action review                                                       |
| `/api/lost`             | POST   | BD, Admin, CSO, COO                          | Mark lost with category and reason; refused after Won and Onboarded                        |
| `/api/reopen`           | POST   | BD, Admin, CSO, COO                          | Return a lost project to the pipeline                                                      |
| `/api/documents`        | GET    | Any active `UsersRoles` row                  | Documents on a project, checked against the folder                                         |
| `/api/documents/upload` | POST   | BD, TeamHead, Accounts, Admin, CSO, COO      | Upload one file                                                                            |
| `/api/documents/remove` | POST   | BD, Admin, CSO, COO                          | Move a file to the recycle bin, with reason                                                |
| `/api/pipeline/work`    | GET    | BD, TeamHead, Accounts, Admin, CSO, COO, MIS | Work list with each project's next action                                                  |
| `/api/pipeline/board`   | GET    | As above                                     | Projects by stage                                                                          |
| `/api/pipeline/project` | GET    | As above                                     | One project, steps and ledger; amounts reach team heads until P0                           |
| `/api/pipeline/lost`    | GET    | As above                                     | Lost projects with counts by reason and stage                                              |
| `/api/pipeline/closed`  | GET    | As above                                     | Closed projects                                                                            |
| `/api/pipeline/client`  | GET    | BD, Accounts, Admin, CSO, COO, TeamHead      | Client panel; tax pre-fill for commercial roles only                                       |
| `/api/ledger/reconcile` | GET    | Accounts, Admin, CSO, COO, BD                | Ledger reconciliation; invoiced and received from `ShareReceivables` once Accounts is live |

### 3.3 Planned, by app

| App      | Route family                                                                                     | Purpose                                                                                                                                                                             |
| -------- | ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Intranet | `/api/home/launcher`, `/api/home/search`, `/api/home/mywork`                                     | Apps the caller may open; search across forms, resources and `ShareProjects`; what is waiting for the caller in what the Intranet holds or reads                                    |
| Intranet | `/api/directory/*`, `/api/people/resolve`                                                        | Directory admin; confirms chosen colleagues are active accounts                                                                                                                     |
| Intranet | `/api/forms/definition`, `/submit`, `/mine`, `/register`; `/api/jobs/integrity`                  | Form runner and registers on `FormSubmissions`; nightly integrity report                                                                                                            |
| BD       | `/api/bd/edit`, `/api/bd/history`                                                                | Admin edits of submitted records; field history from `ChangeLog`                                                                                                                    |
| BD       | `/api/bd/oos`, `/api/bd/cancel`; `/api/jobs/nightly`                                             | Out-of-scope decisions; `Cancelled` with a reason, only after Won and Onboarded; republish                                                                                          |
| Projects | `/api/projects/intake`, `/register`, `/project`, `/update`                                       | "Handed over, not yet taken up"; register by team; one project; Monday update                                                                                                       |
| Projects | `/api/projects/verification`, `/correction`, `/scope`, `/oos`, `/liaison`, `/regulatory`         | General Coordinator checks and corrections, scope brief, out-of-scope flags, liaison, regulatory milestones                                                                         |
| Projects | `/api/projects/milestone-achieved`, `/import`; `/api/jobs/nightly`, `/api/jobs/monday-reminders` | Achieved milestone with proof; P13 Excel import in batches; republish and intake; Monday 09:00 IST reminders                                                                        |
| Accounts | `/api/accounts/snapshot`, `/save`, `/event`, `/ref`, `/notify`, `/import`, `/bill-requests`      | Records scoped by capacity and paged; saves with server numbering and checks; events; reference tabs; notices; Tally rows with file hash and exceptions; "Achieved, not yet billed" |
| Accounts | `/api/jobs/nightly`, `/api/jobs/outbox`                                                          | Republish and bill requests; resend notices                                                                                                                                         |
| Assets   | `/api/assets/*`, `/api/jobs/asset-dues`                                                          | The Admin draft's routes without its login, user and sync routes; due-date alerts                                                                                                   |
| MIS      | `/api/mis/*`, `/api/jobs/snapshot`                                                               | Portfolio, pipeline, delivery and money views from share lists; monthly snapshot                                                                                                    |

The Accounts draft's `/api/accounts/ledger-invoice` is not carried over: Accounts writes nothing on the BD site.

### 3.4 Server libraries

Shared, in `shared/api`: `auth.js` (token checks), `graph.js` (token cache; retry on 429 and 503 honouring Retry-After; the site map; no writes outside `SITE_ID`), `roles.js` (directory, five-minute cache, admission), `odata.js` (`lit()`), `paging.js`, `money-shape.js` (allow-list shaping), `lengths.js`, `errors.js`, `publish.js` helpers, `shares/` (one reader per share list and directory list), `mail.js`, `mail-senders.js`, `sequences.js` (ETag-checked allocation) and `settings.js`. BD keeps its own libraries (`ids`, `mint`, `commercials`, `quote-ladder`, `stage-machine`, `work-list`, `next-action`, `pipeline`, `reconcile`, `client-context`, `tax-ids`, `validate`, `mail-bd`). BD, Projects and Accounts each have their own `publish.js`.

## 4. Microsoft Graph and identities

Each production registration is its app's browser sign-in client, API audience (`access_as_user`) and Graph identity; `Perfact Dev` plays all three parts for every development app.

| Registration                                                                                | Used by                                             | Graph, application permissions                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------------------------------------------------------------------------- | --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Perfact BD`                                                                                | `swa-perfact-intranet`                              | `Sites.Selected`: `write` on `bd-pipeline-prod`. `Lists.SelectedOperations.Selected`: `read` on the five directory lists of `intranet-prod` and on its share lists in the register; `write` on its own share lists. Mail under Exchange RBAC; its older Entra `Mail.Send` consent stays until mail is proved under RBAC alone (ids.md). It holds `manage` today and drops to `write` once `Perfact Provisioning` exists |
| `Perfact Intranet`, `Perfact Accounts`, `Perfact Projects`, `Perfact Assets`, `Perfact MIS` | One production app each                             | `write` on its own production site; list-level `read` on the five directory lists of `intranet-prod` and on its share lists in the register; list-level `write` on its own share lists (and, for `Perfact Intranet`, its directory lists); mail under RBAC only, none for MIS                                                                                                                                           |
| `Perfact Dev`                                                                               | Six development apps, developers' machines          | `write` on the six development sites only; mail only from a dedicated test mailbox under its own RBAC scope `IntranetDevSenders`, and redirected                                                                                                                                                                                                                                                                        |
| `Perfact Provisioning`                                                                      | `provision.js`, `grants.js`, IT Head's machine only | `Sites.Selected` `fullcontrol` on all twelve sites, granted by the IT Head; creates lists and makes list-level grants; no sign-in role                                                                                                                                                                                                                                                                                  |

Delegated: `User.Read` for the person's photo, and `User.ReadBasic.All` where an app has the people picker. Redirect addresses are each app's production and azurestaticapps.net addresses.

| App      | Share lists it reads (`read`)                                                                                                                                                           | Own share lists (explicit `write`)                                                            |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Intranet | `ShareProjects`; for the integrity job also `ShareHandovers`, `ShareMilestones`, `ShareOosDecisions`, `ShareDelivery`, `ShareMilestonesAchieved`, `ShareOosFlags`, `ShareInvoiceStatus` | None                                                                                          |
| BD       | `ShareDelivery`, `ShareMilestonesAchieved`, `ShareOosFlags`, `ShareInvoiceStatus`, `ShareReceivables`                                                                                   | `ShareProjects`, `ShareHandovers`, `ShareMilestones`, `ShareOosDecisions`, `ShareCommercials` |
| Accounts | `ShareProjects`, `ShareHandovers`, `ShareMilestones`, `ShareCommercials`, `ShareMilestonesAchieved`                                                                                     | `ShareInvoiceStatus`, `ShareReceivables`                                                      |
| Projects | `ShareProjects`, `ShareHandovers`, `ShareMilestones`, `ShareOosDecisions`, `ShareInvoiceStatus`                                                                                         | `ShareDelivery`, `ShareMilestonesAchieved`, `ShareOosFlags`                                   |
| Assets   | None                                                                                                                                                                                    | None                                                                                          |
| MIS      | Every share list except `ShareOosDecisions`                                                                                                                                             | None                                                                                          |

Site-level grants are made by the IT Head in Graph Explorer with delegated `Sites.FullControl.All`, since creating one needs that permission; `grants.js` makes list-level grants only.

**Token checks** (`shared/api/auth.js`): signature against the tenant's keys; issuer `https://login.microsoftonline.com/<tenant>/v2.0`; audience equal to the app's own `CLIENT_ID`; expiry; `preferred_username` ending `@perfactgroup.in`. Refusals are 401 `missing_token`, `invalid_token` or `wrong_domain`. Every registration issues version 2 tokens.

| Purpose                 | Endpoint family                                                                                                                                                                                                                       |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Items                   | `/sites/{id}/lists/{list}/items`, filtered on indexed columns, `$top` at most 999, paged by `@odata.nextLink`; `POST /$batch` with at most 20 requests, not transactional                                                             |
| Provisioning and grants | `POST /sites/{id}/lists` and `.../columns`; `POST /sites/{id}/permissions` (site grants, by the IT Head with delegated `Sites.FullControl.All`); `POST /sites/{id}/lists/{list}/permissions` (list grants, by `Perfact Provisioning`) |
| Files and mail          | `PUT /sites/{id}/drive/root:/{folder}/{file}:/content` and children listings; `POST /users/{mailbox}/sendMail`                                                                                                                        |
| Browser, delegated      | `GET /users?$search=` for the people picker; `GET /me/photos/64x64/$value`, falling back to `/me/photo/$value`                                                                                                                        |

## 5. Configuration

| Setting                                                                                                                      | Purpose                                                                                                  | Apps                                                             |
| ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| `TENANT_ID`, `CLIENT_ID`, `CLIENT_SECRET`                                                                                    | The app's identity                                                                                       | All                                                              |
| `SITE_ID`                                                                                                                    | The app's own site, the only one it writes                                                               | All                                                              |
| `SITES`                                                                                                                      | JSON map, keyed by app name, of the other sites it reads                                                 | All                                                              |
| `JOBS_KEY`                                                                                                                   | Key that `/api/jobs/<name>` accepts, compared in constant time; rotated whenever a workflow file changes | All                                                              |
| `MAIL_SENDER_SUPPORT`                                                                                                        | support@perfactgroup.in                                                                                  | Intranet, BD, Accounts                                           |
| `MAIL_SENDER_ADMIN`                                                                                                          | admin@perfactgroup.in                                                                                    | Intranet, Projects, Assets                                       |
| `MAIL_TOP_MANAGEMENT`, `MAIL_ACCOUNTS`, `MAIL_OPERATIONS_COUNCIL`, `MAIL_GLACIER`, `MAIL_ARCTIC`, `MAIL_INFO`, `MAIL_DOMAIN` | Standing BD recipients, each with a default in `mail-bd.js`; other apps read aliases from `Teams`        | BD                                                               |
| `MAIL_REDIRECT_ALL`                                                                                                          | Every message to one address                                                                             | Development apps and developers' machines only; never production |

| App      | Keys in `SITES`                          |
| -------- | ---------------------------------------- |
| Intranet | `bd`, `projects`, `accounts`             |
| BD       | `intranet`, `projects`, `accounts`       |
| Accounts | `intranet`, `bd`, `projects`             |
| Projects | `intranet`, `bd`, `accounts`             |
| Assets   | `intranet`                               |
| MIS      | `intranet`, `bd`, `projects`, `accounts` |

Values are Static Web App environment variables; locally, a gitignored `apps/<app>/api/local.settings.json` copied from the `.example` file and pointing at development. No secret is ever in the repository: client secrets sit in app settings and the password manager, production deploy tokens only in the password manager, development deploy tokens and production `JOBS_KEY` values in GitHub secrets.

## 6. Tooling and tests

Node.js 22 locally (`.nvmrc`), Azure Functions Core Tools v4 (`func start`), Static Web Apps CLI (`swa start`, `swa deploy`), Git, VS Code. Prettier reformats on save, so changes are made as whole files or single lines.

| Script                                                     | Effect                                                                                                                                                                                                                                                                    |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `provisioning/provision.js --app <name> --env <dev\|prod>` | Creates missing lists and columns from `schemas/<app>/`; never changes or deletes one; `--dry-run` reports only. Until P1, BD's `--site` form refuses an empty value (P0)                                                                                                 |
| `provisioning/grants.js`                                   | Prints the difference between `access.json` and the grants in place (`--dry-run`), then applies it: list `read` for readers and explicit `write` for owners. It lists, but cannot make, the site grants the IT Head makes in Graph Explorer; nothing outside the register |
| `provisioning/backfill-stages.js`                          | Re-derives every BD stage; `--allow-backwards` only after a stage rename                                                                                                                                                                                                  |
| `provisioning/export-lists.js`, `list-billing-starts.js`   | Lists to CSV and JSON under the gitignored `exports/` (from P0 for both)                                                                                                                                                                                                  |
| `provisioning/import-*.js`                                 | One-off loads: Admin workbook, P13 backend, historical BD records                                                                                                                                                                                                         |
| `scripts/build-app.js <app>`                               | Copies `shared/` into the app and stamps the commit for `/api/health`                                                                                                                                                                                                     |
| `scripts/release.js <app>`                                 | The production release, with the checks below                                                                                                                                                                                                                             |

`release.js` stops at the first failed check: clean working tree; a tag on `main` signed with the IT Head's key; the changes since the app's last release shown for the IT Head to read; the app's tests pass, money shaping included; `node:22` pinned; the build succeeds. It then asks for the deploy token, runs `swa deploy --env production`, and calls `/api/health` to confirm the deployed commit and every site read.

Tests live in `apps/<app>/api/test/` and run with `node apps/<app>/api/test/<name>.test.js`. BD has the golden replay of 50 live identifier rows and suites for commercials, the quote ladder, next action, stage derivation, reconciliation, sequences, settings and minting; three need a `local.settings.json`. Accounts brings the draft's rule suite. BD, Accounts and MIS each have a money-shaping test with one case per endpoint, proving no amount reaches a role or capacity outside the allow-list. Each app with share lists has a register test: `publish.js` writes no column that `access.json` does not list.

## 7. Approved libraries

| Library                           | Where             | Use                                                                |
| --------------------------------- | ----------------- | ------------------------------------------------------------------ |
| `@azure/functions` v4             | API               | Functions programming model                                        |
| `jose`                            | API               | Token checks                                                       |
| `@azure/msal-browser`             | Browser, vendored | Sign-in                                                            |
| A small MIT-licensed QR generator | Browser, vendored | Asset labels                                                       |
| `jsQR`                            | Browser, vendored | Reading asset labels with the camera, as in the Admin draft        |
| `exceljs`                         | API               | Excel downloads with tables and data validation, and Excel imports |

Anything else needs the IT Head's approval and an entry here. Vendored files are committed with their licence and version.

## 8. Limits that shape the design

| Limit                                                                                                                                                                  | Effect                                                                                                                                                                       |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Static Web Apps replaces `Authorization` on requests to managed Functions                                                                                              | Token sent in `X-Perfact-Auth`                                                                                                                                               |
| Managed Functions answer HTTP only; no timers on the Free plan                                                                                                         | Jobs are routes called by the Actions schedule                                                                                                                               |
| Each request ends at 45 seconds                                                                                                                                        | Batches of 20; long jobs work in slices                                                                                                                                      |
| Free plan: 10 apps per subscription, 2 custom domains and 250 MB per app, no uptime commitment                                                                         | Second subscription for development; one subdomain per app; files in SharePoint                                                                                              |
| Graph throttling (429, 503)                                                                                                                                            | Retry after the stated delay; directory and settings cached five minutes                                                                                                     |
| `$top` is at most 999; filter values sit inside the query                                                                                                              | Every read pages through `@odata.nextLink` and every value passes through `lit()`; P0 fixes `mint.js`, `roles.js`, `settings.js`, `pipeline.js` and the 33 unescaped filters |
| Single-line text holds 255 characters                                                                                                                                  | Links, terms and remarks are note columns; values are checked or truncated first                                                                                             |
| List view threshold of 5,000 items; 20 indexes per list                                                                                                                | Filtered columns indexed at creation; large lists filtered only on indexed columns                                                                                           |
| Graph cannot sum or group, and batches are not transactional                                                                                                           | Totals computed in Functions; multi-step writes ordered so a half-failure is visible and can be completed                                                                    |
| A list grant breaks inheritance on that list; a list grant needs `fullcontrol` on the site and a site grant needs `Sites.FullControl.All`; `write` cannot create lists | `grants.js` grants owners `write` explicitly; only `Perfact Provisioning` creates lists and list grants; site grants are made by the IT Head                                 |
| A site-level grant covers every list on that site                                                                                                                      | Other apps hold list-level grants only, the Intranet directory included, so no app but the Intranet can read `FormSubmissions`                                               |
| The uploader caps files at 4 MB                                                                                                                                        | Larger files refused with a clear message                                                                                                                                    |
| GitHub Free private repository: about 2,000 Actions minutes a month; scheduled runs can be late or skipped; no protected branches                                      | Estimated use well under 1,000, checked after the first month; jobs safe to run twice; releases need a tag signed by the IT Head (section 6)                                 |
| Node 22 reaches end of life in April 2027                                                                                                                              | All six apps upgrade together                                                                                                                                                |

## 9. Explicitly out

Premium Power Automate connectors, including the generic HTTP action; Power BI and Power Apps; third-party authentication, databases or PDF services; frameworks that need a build chain; browser storage for anything that grants access; app-to-app API calls for data; copies of another app's data beyond its share lists and MIS snapshots; two-way Excel synchronisation; posting to Tally; production deploy tokens in GitHub; pull-request preview environments; the Admin draft's Express server, SQLite database and local passwords; any dependency the team cannot read line by line.
