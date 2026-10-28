# TRD.md, technical requirements

| Control        | Value                                                          |
| -------------- | -------------------------------------------------------------- |
| Document       | PG/INT/IT-TRD-001                                              |
| Revision       | v1.0, 27-Oct-26. Supersedes PG/BD/IT-TRD-001 v1.1 of 12-Oct-26 |
| Owner          | IT                                                             |
| Approver       | CSO                                                            |
| Classification | INTERNAL                                                       |

Every technology, endpoint, permission, setting and limit the intranet depends on. Architecture.md explains why; BackendSchema.md covers the data. Routes marked "planned" do not exist yet; their order is in ImplementationPlan.md.

## 1. Platform

| Layer                         | Technology                                                                 | Plan                          | Recurring cost                       |
| ----------------------------- | -------------------------------------------------------------------------- | ----------------------------- | ------------------------------------ |
| Hosting                       | Azure Static Web Apps: the portal, and a second app for development review | Free                          | ₹0                                   |
| API                           | Managed Azure Functions, Node.js, HTTP only                                | Included with Static Web Apps | ₹0                                   |
| Scheduled jobs                | One separate Azure Functions app with timer triggers, Node.js              | Pay per run; planned          | Negligible at this volume            |
| Data and files                | SharePoint lists and document libraries, one site per environment          | Microsoft 365                 | ₹0                                   |
| Identity                      | Entra ID single-tenant app registrations, MSAL.js in the browser           | Included                      | ₹0                                   |
| Data access and mail          | Microsoft Graph                                                            | Included                      | ₹0                                   |
| Monitoring                    | Application Insights `appi-perfact-intranet`                               | Pay as used                   | Within the ₹500 monthly budget alert |
| Source control and deployment | GitHub private repository and GitHub Actions                               | Free                          | ₹0                                   |

Moving to the Standard plan is one setting in the Azure portal and can be reversed. It becomes worthwhile only for an uptime commitment, more than three preview environments, or a Functions app linked directly to the web app.

## 2. Frontend

Plain HTML, CSS and JavaScript (ES2020 and later), with no framework and no build step. Each page is self-contained and imports shared modules from `app/lib/`. Styles come from `app/assets/tokens.css` today and from `perfact-tokens.css` with `app.css` after P2.2 (Design.md).

| Module                               | Role                                                                                            | Status                                |
| ------------------------------------ | ----------------------------------------------------------------------------------------------- | ------------------------------------- |
| `vendor/msal-browser.min.js`         | Sign-in, committed rather than loaded from a CDN                                                | Built                                 |
| `auth.js`, `auth-config.js`          | MSAL set-up, sign-in, API token; `getGraphToken` for the person's own photo                     | Built                                 |
| `api.js`                             | The single fetch wrapper: adds `X-Perfact-Auth`, unwraps the envelope; `postBinary` for uploads | Built                                 |
| `money.js`                           | Rupees to paise and back; Indian grouping; lakh and crore                                       | Built                                 |
| `vocab.js`, `handover-lists.js`      | BD vocabularies and handover lists ported from the legacy configuration                         | Built                                 |
| `client-panel.js`, `locked-pcode.js` | Read-only client panel; P-Code filled from the address and locked                               | Built                                 |
| `navigation.js`                      | Shared navigation                                                                               | Built; sections by role added in P2.4 |
| `theme.js`                           | Light and dark theme by `data-theme`, following the device until the person chooses             | Planned                               |
| `people-picker.js`                   | Choose colleagues from the directory with the person's own delegated token                      | Planned                               |
| `form-runner.js`                     | Renders and validates a form from its definition                                                | Planned                               |
| `ui.js`                              | Dialogs, toasts, empty and loading states, field errors (Design.md, section 6)                  | Planned                               |
| `qr.js`                              | QR label generation and camera scanning for Inventory                                           | Planned                               |

Supported browsers: current Edge, Chrome and Safari, including iPad and phones. Browser storage holds only the theme choice and unsent form drafts, never anything that grants access.

## 3. API

All endpoints are anonymous at the platform level and authenticate inside the Function. Each response uses one envelope, `{ ok: true, data }` or `{ ok: false, error: { code, message, errors } }`, with the matching HTTP status. Each request must finish within 45 seconds, so bulk work is sent in batches of at most 20 items.

### 3.1 Built (23 routes)

| Route                   | Method | Roles                                                 | Purpose                                                                                        |
| ----------------------- | ------ | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `/api/health`           | GET    | Anyone                                                | Reports missing configuration                                                                  |
| `/api/whoami`           | GET    | Any active `UsersRoles` row; Staff from P0.8          | Name and role                                                                                  |
| `/api/leads`            | POST   | BD, Admin, CSO, COO                                   | BD01A: validate, deduplicate, mint, store, mail                                                |
| `/api/groups/search`    | GET    | Any active `UsersRoles` row; role check added in P0.8 | Existing-company suggestions                                                                   |
| `/api/approval`         | POST   | BD, TechLead, LU, Admin, CSO, COO                     | Qualification decision; a decline marks the project lost                                       |
| `/api/proposal`         | POST   | BD, Admin, CSO, COO                                   | BD01B quote ladder                                                                             |
| `/api/proposal/sent`    | POST   | BD, Admin, CSO, COO                                   | Proposal reached the client                                                                    |
| `/api/commercials`      | POST   | BD, Accounts, Admin, CSO, COO                         | BD02a cost stack and gates                                                                     |
| `/api/billing/start`    | POST   | BD, Accounts, Admin, CSO, COO                         | BD02b acceptance, tax details, ledger commitment                                               |
| `/api/handover`         | POST   | BD, TeamHead, Admin, CSO, COO                         | BD03 handover and billing milestones                                                           |
| `/api/closure`          | POST   | BD, Accounts, Admin, CSO, COO                         | BD05 closure and after-action review                                                           |
| `/api/lost`             | POST   | BD, Admin, CSO, COO                                   | Mark lost with category and reason                                                             |
| `/api/reopen`           | POST   | BD, Admin, CSO, COO                                   | Return a lost project to the pipeline                                                          |
| `/api/documents`        | GET    | Any active `UsersRoles` row; role check added in P0.8 | Documents on a project, checked against the folder                                             |
| `/api/documents/upload` | POST   | BD, TeamHead, Accounts, Admin, CSO, COO               | Upload one file                                                                                |
| `/api/documents/remove` | POST   | BD, Admin, CSO, COO                                   | Move a file to the recycle bin, with reason                                                    |
| `/api/pipeline/work`    | GET    | BD, TeamHead, Accounts, Admin, CSO, COO, MIS          | Work list with each project's next action                                                      |
| `/api/pipeline/board`   | GET    | As above                                              | Projects by stage                                                                              |
| `/api/pipeline/project` | GET    | As above                                              | One project, its steps and its ledger. Amounts still reach team heads; shaped by role in P0.13 |
| `/api/pipeline/lost`    | GET    | As above                                              | Lost projects with counts by reason and stage                                                  |
| `/api/pipeline/closed`  | GET    | As above                                              | Closed projects                                                                                |
| `/api/pipeline/client`  | GET    | BD, Accounts, Admin, CSO, COO, TeamHead               | Client panel; tax pre-fill for commercial roles only                                           |
| `/api/ledger/reconcile` | GET    | Accounts, Admin, CSO, COO, BD                         | Ledger reconciliation                                                                          |

### 3.2 Planned

| Route family                                                                                    | Section   | Purpose                                                                 |
| ----------------------------------------------------------------------------------------------- | --------- | ----------------------------------------------------------------------- |
| `/api/home/mywork`                                                                              | Home      | What is waiting for the caller across sections                          |
| `/api/people/resolve`                                                                           | All       | Confirms chosen colleagues are active perfactgroup.in accounts          |
| `/api/bd/edit`, `/api/bd/history`                                                               | BD        | Admin edits of submitted records; field history from `ChangeLog`        |
| `/api/projects/register`, `/api/projects/project`                                               | Projects  | Delivery register by team; one project                                  |
| `/api/projects/update`                                                                          | Projects  | Save a Monday update                                                    |
| `/api/projects/verify`, `/api/projects/correction`                                              | Projects  | General Coordinator verification and corrections                        |
| `/api/projects/scope`, `/api/projects/oos`, `/api/projects/liaison`, `/api/projects/regulatory` | Projects  | Scope brief, out-of-scope studies, liaison items, regulatory milestones |
| `/api/projects/milestone-achieved`                                                              | Projects  | Mark a billing milestone achieved; raises the Accounts bill request     |
| `/api/projects/import`                                                                          | Projects  | Batched import from the P13 Excel backend                               |
| `/api/accounts/snapshot`                                                                        | Accounts  | The caller's records, scoped by capacity, paged                         |
| `/api/accounts/save`, `/api/accounts/event`                                                     | Accounts  | Save records with server-side numbering and workflow checks             |
| `/api/accounts/import`                                                                          | Accounts  | Batched Tally rows with file hash, mapping profile and exceptions       |
| `/api/accounts/ref`                                                                             | Accounts  | Publish reference tabs                                                  |
| `/api/inventory/*`                                                                              | Inventory | Categories, items, history, attachments, labels, import, export         |
| `/api/forms/definition`, `/api/forms/submit`, `/api/forms/mine`, `/api/forms/register`          | Forms     | Form runner and registers                                               |
| `/api/mis/*`                                                                                    | MIS       | Portfolio, pipeline, delivery and money views, computed on request      |

Business logic sits in `api/src/lib/`: `auth.js`, `roles.js`, `graph.js` (token cache; retry on 429 honouring Retry-After), `ids.js`, `mint.js`, `sequences.js` (allocation with an ETag check), `settings.js`, `commercials.js`, `quote-ladder.js`, `stage-machine.js`, `work-list.js`, `next-action.js`, `pipeline.js`, `reconcile.js`, `client-context.js`, `tax-ids.js`, `validate.js`, `mail.js`, `mail-senders.js` and `mail-bd.js`. Each new section adds its own folder under `api/src/lib/` (Architecture.md, section 4).

## 4. Microsoft Graph and identities

| App registration              | Used by                                                  | Graph permissions                                                                                                                                                                                                                      |
| ----------------------------- | -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Perfact Intranet              | The live web app's Functions                             | Application: `Sites.Selected` with `write` on the production site; `Mail.Send` in Entra, limited by an Exchange application access policy to the sending mailboxes. Delegated: `User.Read`; `User.ReadBasic.All` for the people picker |
| Perfact Intranet Dev          | Every developer's local copy and the development web app | `Sites.Selected` with `manage` on the development site only; mail through Exchange RBAC for Applications scoped to the sending mailboxes, with no `Mail.Send` granted in Entra                                                         |
| Perfact Intranet Jobs         | The scheduled-jobs Functions app                         | `Sites.Selected` with `write` on the production site; mail through Exchange RBAC for Applications only, as for Dev                                                                                                                     |
| Perfact Intranet Provisioning | Provisioning scripts run by the IT Team Lead             | `Sites.Selected` with `manage` on the production site                                                                                                                                                                                  |

The production runtime registration holds `manage` today; it drops to `write` once the provisioning registration exists. `write` reads and writes items and files but cannot create lists or columns.

| Purpose                         | Endpoint family                                                                                       |
| ------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Lists and items                 | `GET`, `POST`, `PATCH`, `DELETE` on `/sites/{id}/lists/{list}/items`, filtering on indexed columns    |
| Batches                         | `POST /$batch`, at most 20 requests each; not transactional                                           |
| List provisioning               | `POST /sites/{id}/lists`, `POST .../columns`                                                          |
| Files                           | `PUT /sites/{id}/drive/root:/{folder}/{file}:/content`; children listing to check a file still exists |
| Mail                            | `POST /users/{mailbox}/sendMail`                                                                      |
| People picker, from the browser | `GET /users?$search=` with the person's own delegated token                                           |
| Profile photo, from the browser | `GET /me/photos/64x64/$value`, falling back to `/me/photo/$value`                                     |

## 5. Configuration

| Setting                                                                                                                      | Purpose                                                                                                                                              |
| ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `TENANT_ID`, `CLIENT_ID`, `CLIENT_SECRET`                                                                                    | App identity, per environment                                                                                                                        |
| `SITE_ID`                                                                                                                    | Which SharePoint site; development locally, production in Azure                                                                                      |
| `MAIL_SENDER_SUPPORT`, `MAIL_SENDER_ADMIN`                                                                                   | Sending mailboxes                                                                                                                                    |
| `MAIL_TOP_MANAGEMENT`, `MAIL_ACCOUNTS`, `MAIL_OPERATIONS_COUNCIL`, `MAIL_GLACIER`, `MAIL_ARCTIC`, `MAIL_INFO`, `MAIL_DOMAIN` | Standing BD recipients and the domain for team aliases, each with a default in `mail-bd.js`. New sections read aliases from the `Teams` list instead |
| `MAIL_REDIRECT_ALL`                                                                                                          | Testing only: every message to one address. Never set in production                                                                                  |

Production values are Static Web App environment variables; local values sit in a gitignored `local.settings.json` copied from `local.settings.json.example`. `api/host.json` sets logging to Information so the Functions' own log lines reach Application Insights.

## 6. Tooling and tests

Node.js locally, matching the version the managed Functions run on; Azure Functions Core Tools v4 (`func start`); Static Web Apps CLI (`swa start`); Git; VS Code. Prettier reformats on save, so changes are made as whole files or single lines by hand.

| Script in `provisioning/` | Effect                                                                                                                                                                                                     |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `provision.js`            | Creates missing lists and columns from the schema files; never changes or deletes one. `--dry-run` reports only. `--site` reaches any site but the local one; an empty value is refused once P0.14 is done |
| `backfill-stages.js`      | Re-derives every project's BD stage. `--allow-backwards` only after a stage rename                                                                                                                         |
| `list-billing-starts.js`  | Lists billing starts; writes its CSV to the current folder today and under `exports/` after P0.14                                                                                                          |
| `export-lists.js`         | Every list to CSV and JSON under the gitignored `exports/`                                                                                                                                                 |

Tests live in `api/test/` and run with `node api/test/<name>.test.js`: the golden replay of 50 live identifier rows and suites for commercials, the quote ladder, next action, stage derivation, reconciliation, sequences, settings and minting. Three suites need a `local.settings.json` and fail on a clean clone. Each new section adds its own rule suites, including one test per endpoint proving that no money reaches a delivery role.

## 7. Approved libraries

| Library                           | Where             | Use                                                                |
| --------------------------------- | ----------------- | ------------------------------------------------------------------ |
| `@azure/functions` v4             | API               | Functions programming model                                        |
| `jose`                            | API               | Token verification                                                 |
| `@azure/msal-browser`             | Browser, vendored | Sign-in                                                            |
| A small MIT-licensed QR generator | Browser, vendored | Inventory labels                                                   |
| `exceljs`                         | API               | Excel downloads with tables and data validation, and Excel imports |

Anything else needs the IT Team Lead's approval and an entry here. Vendored files are committed with their licence and version.

## 8. Limits that shape the design

| Limit                                                                                            | Effect                                                                                                                   |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| Static Web Apps replaces `Authorization` on requests to managed Functions                        | Token sent in `X-Perfact-Auth`                                                                                           |
| Managed Functions answer HTTP only                                                               | Timers run in the separate jobs app                                                                                      |
| Each API request ends at 45 seconds                                                              | Imports and bulk saves are batched; long work is split                                                                   |
| Static Web Apps Free: 250 MB app, 3 preview environments, 2 custom domains, no uptime commitment | Files go to SharePoint, never into the app; `intranet.perfactgroup.in` uses one domain                                   |
| SharePoint single-line text holds 255 characters                                                 | Links, terms and remarks are multi-line columns; anything copied into a single-line column is checked or truncated first |
| SharePoint list view threshold of 5,000 items                                                    | Filtered columns indexed at creation; long lists filtered only on indexed columns                                        |
| Graph cannot sum or group list items                                                             | Totals computed in the Functions; large views paged                                                                      |
| Graph batches are not transactional                                                              | One business event per item; a multi-step write is ordered so a half-failure is visible and can be completed             |
| The app's uploader caps files at 4 MB                                                            | Larger files refused with a clear message                                                                                |
| `Sites.Selected` with `write` cannot create lists                                                | Provisioning uses its own registration with `manage`                                                                     |

## 9. Explicitly out

Premium Power Automate connectors, including the generic HTTP action; Power BI and Power Apps licences; third-party authentication, databases or PDF services; frameworks that need a build chain; browser storage for anything that grants access; any dependency the team cannot read line by line.
