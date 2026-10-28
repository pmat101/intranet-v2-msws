# Architecture.md, Perfact BD Pipeline App

| Control | Value |
| --- | --- |
| Document | PG/BD/IT-ARC-001 |
| Revision | v0.3, 12-Oct-26. Supersedes v0.2 of 19-Jul-26 |
| Owner | IT |
| Approver | CSO |
| Classification | INTERNAL |

**Changes from v0.2.** Rewritten to the system as built. Approvals are recorded rather than routed through Power Automate, which is not yet in use. A separate production SharePoint site exists from 15 September 2026. The token travels in a custom header. Mail is sent directly through Graph, with every stage mailing its own recipients. Application Insights monitors the Functions. The intranet's forms directory and new homepage share this repository.

## 1. Architecture in one paragraph

A plain HTML, CSS and JavaScript frontend with no build step runs on **Azure Static Web Apps** (Free plan) with **managed Azure Functions** in Node.js behind it. People sign in with **MSAL.js** against a single-tenant Entra ID app registration, and every request carries the access token in an `X-Perfact-Auth` header. The Functions hold all business logic: identifier minting, deduplication, the commercial gates, stage derivation, ledger reconciliation and mail. Data lives in **SharePoint lists** on two sites, development and production, reached through **Microsoft Graph** with the app's own identity, limited to those two sites. Mail goes out through Graph from two service mailboxes, restricted by Exchange to those mailboxes alone. **Application Insights** records what the Functions log. Everything runs on licences already paid; a ₹500 monthly Azure budget alert acts as a tripwire.

## 2. Components

| Component | What it is | Where |
| --- | --- | --- |
| Frontend | Static pages, one per form and view; shared modules in `app/lib/` | `app/` |
| API | 22 HTTP Functions, one file per endpoint family | `api/src/functions/` |
| Business libraries | Auth, roles, Graph client, identifiers, gates, quote ladder, stage machine, work list, reconciliation, mail, client lookup, tax checks | `api/src/lib/` |
| Data | Nineteen provisioned lists and one hand-made list per site | SharePoint, see BackendSchema.md |
| Files | One Documents library folder per P-Code | SharePoint |
| Mail | Graph `sendMail` as support@ or admin@ | Exchange Online |
| Monitoring | `appi-perfact-intranet`, Central India | Azure |
| Scripts | Provisioning, stage backfill, billing listing, full export | `provisioning/` |
| Tests | Golden identifier replay and unit suites | `api/test/` |

## 3. Identity and security

Sign-in uses the authorisation-code flow with PKCE in the browser. The app registration issues **version 2 tokens**, which the Functions require: version 1 tokens carry a different issuer and audience and fail verification. Every Function verifies the token, then resolves the caller's role from `UsersRoles` on the site it is connected to. An unknown or inactive person gets a refusal, never data.

The token travels in `X-Perfact-Auth` because Static Web Apps overwrites the `Authorization` header on requests to managed Functions, substituting its own platform token. This is documented Static Web Apps behaviour, not a fault in the app.

The Functions reach SharePoint with the app's own identity under `Sites.Selected`, granted the `manage` role on each of the two sites and on nothing else. `write` is not enough, because creating lists and columns needs `manage`. Staff have no direct access to the sites, so list permissions are not the security boundary; the Functions are. Each response is shaped to the caller's role: contract values and milestone amounts never reach delivery roles, and client tax numbers and the commercial mode never reach team heads.

Secrets live in the Static Web App's environment variables in production and in a gitignored `local.settings.json` on each developer's machine. The repository holds public identifiers only (ids.md). Every developer currently holds a secret that can reach production, since one app registration serves both sites; a separate development registration with access to the development site only is planned (ImplementationPlan.md, phase H1).

## 4. Data and the stage machine

The full schema is in BackendSchema.md. Three design points shape everything else.

**Identifiers are minted once and never re-minted.** The P-Code and ProposalID share one serial, ported from the legacy Apps Script and proved against 50 live rows. Groups, customers and contacts are deduplicated by exact match after normalisation, never fuzzy matching, because a wrong merge is worse than a duplicate.

**The stage is derived from evidence.** Which records exist decides the stage; the stored value is a cache refreshed after every write and corrected by a backfill script. Lost and Closed are set deliberately and never moved by derivation.

**Money is integer paise**, converted to lakh and crore only for display.

## 5. Workflow today

Every action is a single synchronous request. A form submission validates, allocates any serials, writes its records, refreshes the stage, and then sends its mail. The order matters: mail goes only after the records are safely stored, and a mail failure is logged but never reported as a failed submission, since telling someone their saved work failed only produces a duplicate.

Three things the original design placed in Power Automate are not yet built. **Qualification and CSO approvals** are recorded by BD after the decision is given, rather than routed as Outlook approvals; the record already distinguishes "obtained in system" so routed approvals can be added later without changing anything downstream. **Clocks and stall sweeps** need a timer Function, which needs a working storage account for the Functions host; that account currently reports unhealthy and must be fixed first. **The delivery bridge** for TF07, TF22 and TF08 events is not built, so the ledger records commitments and schedules but not yet invoices.

## 6. Mail

Mail is sent through Graph as `support@perfactgroup.in` for BD, Accounts and HR forms and `admin@perfactgroup.in` for the rest. Two Exchange controls restrict the app to those two mailboxes: an application access policy on a security group holding only them, and an RBAC for Applications role scoped to them. The broader Entra `Mail.Send` consent is still in place and will be removed once mail has been proved working with RBAC alone.

| Event | To | Copy |
| --- | --- | --- |
| Lead created (BD01A) | Glacier, submitter | Info |
| Approval recorded | Glacier, submitter | The approver, where an email was given |
| Quote ladder (BD01B) | Top management, submitter | Glacier |
| Proposal sent | Submitter | Top management, Glacier |
| Commercials (BD02a) | Glacier, Accounts, submitter | Arctic, Info; top management when escalated |
| Billing start (BD02b) | Accounts, submitter | Glacier, Info |
| Handover (BD03) | Glacier, submitter, the delivery pool | C-suite officer, EIA coordinator, team head, top management, Accounts, Info, Operations Council, other named people |
| Closure (BD05) | Operations Council, submitter | Accounts, top management, Info |
| Lost, reopened | Top management, submitter | Glacier, Info |

Each mail opens with the project and client details from the registers. Web addresses in any field become links, after the text is escaped, so nothing typed into a form can become markup. The handover mail carries no money: milestones show percentages, timelines and details only.

During testing, `MAIL_REDIRECT_ALL` sends every message to one address with a banner listing the intended recipients. It is set on developers' machines and must be absent in production.

**Sender identity.** All BD mail currently arrives from "Support". Outlook shows the sending mailbox's directory name to internal recipients, whatever the message itself says, so the name cannot be changed per message. The recommendation is one shared mailbox, "BD Pipeline", for all BD forms, with the form code at the start of each subject and replies directed to the person who filed the form.

## 7. Documents

Uploads post raw bytes, not JSON, with the metadata in the query string, since a PDF inside JSON would grow by a third. Graph's simple upload accepts up to 4 MB; larger files are refused with a clear message rather than handled by chunked upload. Uploading to a P-Code's path creates the folder if needed, so two people uploading to a new project at once cannot race. Uploaded work orders, purchase orders and client confirmations are listed, as links, in the billing-start mail.

## 8. Environments and deployment

| | Development | Production |
| --- | --- | --- |
| SharePoint site | `bd-pipeline-dev` | `bd-pipeline-prod`, from 15-Sep-26 |
| Used by | Every developer's local copy | The live Static Web App |
| Mail | Redirected to the developer | Real recipients |
| `UsersRoles` | Its own copy | Its own copy |

The Static Web App deploys `app/` and `api/` from the `main` branch through a GitHub Action. Three people now commit to the repository, so work should arrive through branches and pull requests rather than directly on `main`; two merge conflicts in September came from parallel direct commits. Provisioning, backfill and listing scripts take `--site` so production is reached without editing local settings.

## 9. Monitoring

Application Insights receives the Functions' logs. `api/host.json` sets the log level to Information; without it, every `context.log` line was discarded and only host messages reached the portal. Useful queries look for `UNHANDLED`, `mail not sent` and `Lead creation failed`. The Functions host reports `AzureWebJobsStorage` unhealthy every fifteen minutes; this does not affect HTTP Functions but blocks timers.

## 10. The intranet in the same repository

The repository also carries the start of the Microsoft 365 intranet. A forms directory (`/forms/`) lists all 87 active forms in ten groups, with search, linking to the existing Apps Script forms. A new homepage, designed in September, greets the signed-in person with their Microsoft 365 photo and offers search across forms and resources; it is held as a draft until it moves to the site root, at which point the BD dashboard moves to `/bd/`. A custom domain, `intranet.perfactgroup.in`, is planned for the whole site.

## 11. Deviations and trade-offs

| Item | Position |
| --- | --- |
| Custom screens instead of Microsoft Forms | Decided 4 August 2026. Computed mandatory fields, minting and the gates cannot be done in Microsoft Forms |
| Approvals recorded, not routed | Interim. Routed approvals remain the target |
| Power Automate | Not used yet. Standard connectors only, when it is |
| List-level permission partition | Not applied; staff have no site access, and the Functions enforce roles |
| Negotiation rounds | Dropped by management, 11 September 2026 |
| Reference masters | Dropdowns generated from the legacy configuration until the masters are supplied |
| App visual identity | Amber on pine, internal; moving to the corporate design system is planned (Design.md) |
| SharePoint is not relational | Functions compose joins; key columns indexed; volumes are far below the 5,000-item view threshold |
