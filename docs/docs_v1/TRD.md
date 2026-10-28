# TRD.md, technical requirements

| Control | Value |
| --- | --- |
| Document | PG/BD/IT-TRD-001 |
| Revision | v1.1, 12-Oct-26. Supersedes v1.0 of 19-Jul-26 |
| Owner | IT |
| Approver | CSO |
| Classification | INTERNAL |

Every technology, endpoint, setting and limit the app depends on, as built. Architecture.md explains why; BackendSchema.md covers the data.

## 1. Platform

| Layer | Technology | Plan | Recurring cost |
| --- | --- | --- | --- |
| Hosting | Azure Static Web Apps | Free | ₹0 |
| API | Managed Azure Functions, Node.js | Included with Static Web Apps | ₹0 |
| Data and files | SharePoint lists and Documents library | Microsoft 365 Business | ₹0 |
| Identity | Entra ID single-tenant app registration, MSAL.js | Included | ₹0 |
| Mail and data access | Microsoft Graph | Included | ₹0 |
| Monitoring | Application Insights | Pay as used, negligible at this volume | Within the ₹500 tripwire |
| Source control | GitHub private repository and Actions | Free | ₹0 |
| Workflow | Power Automate, standard connectors | Included; not yet used | ₹0 |

## 2. Frontend

Plain HTML, CSS and JavaScript (ES2020 and later), no framework and no build step. Each page is self-contained and imports shared modules from `app/lib/`.

| Module | Role |
| --- | --- |
| `vendor/msal-browser.min.js` | Sign-in, committed to the repository rather than loaded from a CDN |
| `auth.js` | MSAL configuration, sign-in, token acquisition; `getGraphToken` for the person's own profile photo, silent only |
| `api.js` | The single fetch wrapper: adds `X-Perfact-Auth`, unwraps the response envelope; `postBinary` for uploads |
| `money.js` | Lakh to paise and back, rupee formatting with Indian grouping |
| `vocab.js` | Dropdown vocabularies ported from the legacy configuration |
| `handover-lists.js` | BD03 lists generated verbatim from the legacy `config.js`, with each person's email |
| `client-panel.js` | The read-only client panel on BD02 and BD03, carrying its own styles |
| `locked-pcode.js` | Fills a stage form's P-Code from the address and makes it read-only |
| `navigation.js` | Shared navigation |

Pages: the dashboard, the project page, and one form per stage (section 4 of AppFlow.md). Supported browsers are current Edge, Chrome and Safari, including iPad. No browser storage holds anything security-relevant; the homepage keeps only the profile photo for the browser session.

## 3. API

All endpoints are anonymous at the platform level and authenticate inside the Function. Responses use one envelope: `{ ok: true, data }` or `{ ok: false, error: { code, message, errors } }`, with the matching HTTP status.

| Route | Method | Function | Purpose |
| --- | --- | --- | --- |
| `/api/health` | GET | health | Reports missing configuration, nothing else |
| `/api/whoami` | GET | whoami | The caller's name and role |
| `/api/leads` | POST | createLead | BD01A: validate, deduplicate, mint, store, mail |
| `/api/groups/search` | GET | searchGroups | Existing-company suggestions while typing |
| `/api/approval` | POST | recordApproval | Record a qualification decision; a decline marks the project lost |
| `/api/proposal` | POST | recordProposal | BD01B quote ladder |
| `/api/proposal/sent` | POST | markProposalSent | Record that the package reached the client |
| `/api/commercials` | POST | recordCommercials | BD02a cost stack and gates |
| `/api/billing/start` | POST | startBilling | BD02b acceptance, tax details, ledger commitment |
| `/api/handover` | POST | fileHandover | BD03 handover and billing milestones |
| `/api/closure` | POST | closeProject | BD05 closure and after-action review |
| `/api/lost` | POST | markLost | Mark a project lost, with category and reason |
| `/api/reopen` | POST | reopenProject | Return a lost project to the pipeline |
| `/api/documents` | GET | listDocuments | Documents on a project |
| `/api/documents/upload` | POST | uploadDocument | Upload one file, raw bytes, metadata in the query string |
| `/api/pipeline/work` | GET | myWork | The work list: active projects and each one's next action |
| `/api/pipeline/board` | GET | pipelineBoardView | Projects grouped by stage |
| `/api/pipeline/project` | GET | projectDetail | One project, its steps and its ledger |
| `/api/pipeline/lost` | GET | lostProjects | Lost projects, with counts by reason and stage |
| `/api/pipeline/closed` | GET | closedProjects | Closed projects |
| `/api/pipeline/client` | GET | projectClient | Client panel data; tax pre-fill for commercial roles only |
| `/api/ledger/reconcile` | GET | reconcileLedger | Ledger reconciliation |

Business rules sit in `api/src/lib/`: `auth.js`, `roles.js`, `graph.js` (token cache, retry on 429 honouring Retry-After), `ids.js`, `mint.js`, `sequences.js` (allocation with ETag concurrency), `settings.js`, `commercials.js`, `quote-ladder.js`, `stage-machine.js`, `work-list.js`, `next-action.js`, `pipeline.js`, `reconcile.js`, `client-context.js`, `tax-ids.js`, `mail.js`, `mail-senders.js` and `mail-bd.js`.

## 4. Microsoft Graph

Application permissions: `Sites.Selected` (with `manage` on the two sites) and `Mail.Send` (restricted by Exchange to two mailboxes). Delegated: `User.Read`, for sign-in and the person's own photo.

| Purpose | Endpoint family |
| --- | --- |
| Lists and items | `GET`, `POST`, `PATCH`, `DELETE` on `/sites/{id}/lists/{list}/items`, filtering on indexed columns |
| List provisioning | `POST /sites/{id}/lists`, `POST .../columns` |
| File upload | `PUT /sites/{id}/drive/root:/{pcode}/{file}:/content` |
| Mail | `POST /users/{mailbox}/sendMail` |
| Profile photo, from the browser | `GET /me/photos/64x64/$value`, falling back to `/me/photo/$value` |

Site addresses: scripts use the site ID. By hand, in Graph Explorer, use the path form `{host}:/sites/{name}:`, since the ID form mishandles its commas on some operations.

## 5. Configuration

| Setting | Purpose |
| --- | --- |
| `TENANT_ID`, `CLIENT_ID`, `CLIENT_SECRET` | App identity |
| `SITE_ID` | Which SharePoint site; development locally, production in Azure |
| `MAIL_SENDER_SUPPORT`, `MAIL_SENDER_ADMIN` | The two sending mailboxes |
| `MAIL_TOP_MANAGEMENT`, `MAIL_ACCOUNTS`, `MAIL_OPS_COUNCIL` | Standing recipients; defaults exist in code for these and for Glacier, Arctic, Info and the Operations Council |
| `MAIL_REDIRECT_ALL` | Testing only: sends every message to one address. Never set in production |

Production values are Static Web App environment variables; local values are in a gitignored `local.settings.json`. `api/host.json` sets logging to Information so the Functions' own log lines reach Application Insights.

## 6. Tooling

Node 24 locally; Azure Functions Core Tools v4 (`func start`); Static Web Apps CLI (`swa start`); Git; VS Code. Prettier reformats on save, which breaks multi-line search-and-replace patches; changes are therefore made as whole files, or as single lines by hand.

Scripts in `provisioning/`, all taking `--site` to reach a site other than the local one:

| Script | Effect |
| --- | --- |
| `provision.js` | Creates missing lists and columns; never changes or deletes one. `--dry-run` reports only |
| `backfill-stages.js` | Re-derives every project's stage. `--dry-run`; `--allow-backwards` only after a stage rename |
| `list-billing-starts.js` | Reads every billing start; writes a CSV for Accounts. `--before` limits by date |
| `export-lists.js` | Reads every list to CSV and JSON under `exports/`, which is gitignored |

Tests in `api/test/`: a golden replay of 50 live identifier rows, and suites for commercials, the quote ladder, next action, stage derivation and reconciliation. Two integration tests talk to the development site.

## 7. Limits that shaped the design

| Limit | Effect |
| --- | --- |
| Static Web Apps replaces `Authorization` on managed Functions | Token sent in `X-Perfact-Auth` |
| SharePoint single-line text holds 255 characters | `ProjectName` truncated to 250; long text goes in note columns |
| Graph simple upload, 4 MB | Larger files refused with a clear message |
| SharePoint list-view threshold, 5,000 items | Key columns indexed at creation; volumes are hundreds a year |
| `Sites.Selected` with `write` cannot create lists | `manage` granted |
| Static Web Apps Free: 100 GB bandwidth a month, 250 MB app | Far above need |
| Timers need a healthy `AzureWebJobsStorage` | Fix before building sweeps |

## 8. Explicitly out

Premium Power Automate connectors, including the generic HTTP action; paid Azure plans; third-party authentication, database or PDF services; frameworks needing a build chain; browser storage for security state; any dependency the team cannot read line by line.
