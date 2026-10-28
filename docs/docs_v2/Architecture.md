# Architecture.md, Perfact Intranet

| Control        | Value                                                          |
| -------------- | -------------------------------------------------------------- |
| Document       | PG/INT/IT-ARC-001                                              |
| Revision       | v1.0, 27-Oct-26. Supersedes PG/BD/IT-ARC-001 v0.3 of 12-Oct-26 |
| Owner          | IT                                                             |
| Approver       | CSO                                                            |
| Classification | INTERNAL                                                       |

**Changes from v0.3.** The BD Pipeline App becomes one section of a single intranet portal. One Static Web App, one SharePoint site per environment and one sign-in serve BD, Projects, Accounts, Inventory, Forms and MIS, as decided on 26 October 2026. The folder structure, the identity model with module capacities and a default Staff role, the scheduled-jobs app, and the way the three drafts (Accounts, Inventory, P13) fit are new.

## 1. Architecture in one paragraph

A plain HTML, CSS and JavaScript frontend with no build step runs on **Azure Static Web Apps** (Free plan), with **managed Azure Functions** in Node.js behind it. People sign in with **MSAL.js** against a single-tenant Entra ID app registration, and every request carries the access token in an `X-Perfact-Auth` header. The Functions hold all business logic: identifiers, deduplication, gates, stage derivation, workflow rules, money visibility and mail. Data lives in **SharePoint lists** on one site per environment, reached through **Microsoft Graph** with the app's own identity, limited to that site. Sections are separated by server-side role checks, not by separate apps or sites. A small separate **Functions app** runs scheduled jobs. **Application Insights** records what the Functions log.

## 2. Components

| Component          | What it is                                                    | Where                           |
| ------------------ | ------------------------------------------------------------- | ------------------------------- |
| Portal frontend    | Static pages per section; shared modules and design tokens    | `app/`                          |
| API                | HTTP Functions, one file per route family                     | `api/src/functions/`            |
| Business libraries | Shared libraries, and one folder per section                  | `api/src/lib/`                  |
| Form definitions   | One JSON file per migrated form, read by browser and server   | `api/src/forms/`                |
| Scheduled jobs     | Timer Functions for reminders, flags and escalations          | `jobs/`, its own Azure resource |
| Data               | Lists on the development and production sites                 | SharePoint; BackendSchema.md    |
| Files              | Document libraries, one folder per P-Code, item or submission | SharePoint                      |
| Mail               | Graph `sendMail` from shared mailboxes                        | Exchange Online                 |
| Monitoring         | `appi-perfact-intranet`, Central India                        | Azure                           |
| Scripts            | Provisioning, backfill, export, one-off imports               | `provisioning/`                 |
| Tests              | Golden identifier replay and rule suites                      | `api/test/`                     |

## 3. Folder and file structure

The target layout. Existing BD files keep their names; files for new sections carry a section prefix or folder.

```text
app/                          Static Web App root, deployed as is
  index.html                  Homepage (from forms/draft-home.html)
  staticwebapp.config.json    Redirects, security headers, fallback
  assets/
    perfact-tokens.css        Design language v2 tokens and base styles
    app.css                   Portal components built on the tokens
    fonts/                    Fira and Hind WOFF2 files with their licences
    logo/                     perfact-logo-master.svg, perfact-logo-white.svg
  lib/                        Shared browser modules (TRD.md, section 2)
    vendor/                   msal-browser, QR generator, each with licence
  bd/
    index.html                Dashboard (today app/index.html)
    project.html              Project page (today app/project.html)
    leads/ approval/ proposal/ commercials/ billing/ handover/ closure/
  projects/
    index.html project.html monday.html verify.html liaison.html oos.html
    lib/                      Section-only modules
  accounts/
    index.html                Shell
    screens/                  One module per screen, as source
    lib/                      Section rules shared by screens
  inventory/
    index.html category.html i.html scan.html
  forms/
    index.html form.html mine.html register.html
    pages/                    Content pages: accreditation hub, EIA resources, technical guidelines
  mis/
    index.html
api/
  host.json package.json local.settings.json.example
  src/
    functions/                bd files as today; projects-*.js, accounts-*.js,
                              inventory-*.js, forms-*.js, mis-*.js, home-*.js
    lib/                      auth, roles, graph, sequences, settings, validate,
                              ids, mint, mail, mail-senders, money, people
      bd/ projects/ accounts/ inventory/ forms/ mis/
    forms/                    TF01.json, ADM03.json, one per migrated form
  test/
jobs/                         Scheduled-jobs Functions app
  host.json package.json
  src/functions/              monday-reminders.js, daily-flags.js, receivables-escalation.js
provisioning/
  provision.js schema.js      schema.js gathers every section's schema file
  schema-*.js                 One file per section and for reference lists
  backfill-stages.js export-lists.js list-billing-starts.js
  import-*.js                 One-off loads: Admin workbook, P13 backend, legacy forms
docs/                         These documents
legacy/apps-script/           Read-only reference until 1 May 2027
```

Two folders leave the repository as their work moves in: `admin-dashboard/` once Inventory is live, and the Accounts built bundle, which is never committed (section 12).

## 4. Code organisation

1. **One request, one handler.** A Function file registers its routes and calls into `api/src/lib/<section>/`. Handlers do not talk to Graph directly except through `lib/graph.js`.
2. **Shared before section.** Identity, roles, Graph, sequences, settings, mail, validation helpers and money live once in `api/src/lib/` and are used by every section. A section never copies them.
3. **Rules are pure.** Each section keeps its rules in files with no Graph calls (`accounts/rules.js`, `projects/rules.js`), so they can be tested without a network, as the BD gates and the CSO's Accounts rules already are.
4. **Definitions are data.** Form fields, validations and recipients sit in `api/src/forms/<code>.json`. The browser fetches the definition from the API, and the server validates against the same file, so the two can never drift.
5. **The browser imports by absolute path** (`/lib/api.js`), so pages can move between folders without changing their imports.

## 5. Identity and access

1. **Sign-in.** Authorisation-code flow with PKCE in the browser; only perfactgroup.in accounts can sign in. The app registration issues version 2 tokens, which the Functions require.
2. **Token.** It travels in `X-Perfact-Auth`, because Static Web Apps replaces `Authorization` on the way to managed Functions.
3. **Verification.** Every Function verifies signature, issuer, audience and expiry before anything else.
4. **Main role.** The caller's role comes from `UsersRoles`. A signed-in perfactgroup.in account with no row is **Staff**, which reaches only Home, Forms, own Inventory items and the item page behind a QR label. An inactive row is refused everywhere.
5. **Capacities.** `ModuleAccess` adds capacities per section (Accounts maker, checker, approver; Projects Admin Head, General Coordinator; Inventory editor) without changing the main role. Approvals and workflow steps check capacities, never first names.
6. **Response shaping.** Each response is shaped to the caller. Contract values, milestone amounts, invoices, receipts and payables never reach team heads or delivery roles; client tax numbers and the commercial mode never reach team heads. Hiding a field on a page is never the protection. The BD project view and work list still return amounts to team heads; P0.13 closes that.
7. **Site access.** Staff have no permissions on the SharePoint site; the Functions are the only door. Only IT holds site permissions, so nobody can open the lists directly and bypass the rules.

Each person's main role and capacities are cached in the Function for five minutes; a change takes effect within that time.

## 6. Data

The full schema is in BackendSchema.md. Five points shape everything else.

1. **One site per environment.** Every section's lists sit on the same site, so joins by P-Code need no cross-site calls and one permission grant covers the app.
2. **The P-Code is the spine.** BD mints it once; Projects, Accounts and MIS read it and never create projects of their own.
3. **The BD stage is derived from evidence.** The delivery stage in Projects is a separate field set by the team, from the P13 vocabulary.
4. **Money is integer paise**, converted for display only.
5. **MIS stores nothing.** Its views are computed from the lists on request. If a view grows slow, a nightly job writes a summary list, and the view reads that instead.

## 7. Request flow

Every write follows the same order.

1. Verify the token, resolve role and capacities, check the route allows them.
2. Validate the whole request and return every problem before anything is stored.
3. Allocate serial numbers from `Sequences`, only after validation passes.
4. Write the records, the main record first.
5. Derive anything that follows from the write: the BD stage, a ledger row, a register entry.
6. Write the change log or event.
7. Send mail. A mail failure is logged and never reported as a failed submission.

A handler that fails after step 4 says that part was stored, and a repeat of the same request completes the missing steps instead of creating a second record. Bulk work arrives in batches of at most 20 items, each request finishing well inside the 45-second limit.

## 8. Scheduled jobs

Managed Functions answer web requests only, so timers run in a separate small Functions app, `jobs/`, deployed by its own workflow with its own app registration (TRD.md, section 4).

| Job                    | When                     | Does                                                                                 |
| ---------------------- | ------------------------ | ------------------------------------------------------------------------------------ |
| Monday reminders       | Monday 09:00 and 14:00   | Reminds EIA Coordinators of projects not updated; tells Admin Heads what is missing  |
| Daily flags            | Every working day, 07:00 | Liaison over 30 days, out-of-scope decisions overdue, verification ageing, BD stalls |
| Receivables escalation | Every working day        | Invoices over 90 days with no notice yet go to the C-suite officer                   |
| Inventory dues         | Every Monday             | Items due within 60 days, to Admin                                                   |

Until the jobs app exists, nothing depends on a timer: screens compute flags when opened, and escalations wait.

## 9. Mail

Mail goes through Graph from shared mailboxes. The production registration's `Mail.Send` grant is limited to those mailboxes by an Exchange application access policy; the development and jobs registrations use Exchange RBAC for Applications scoped to the same mailboxes, with no `Mail.Send` granted in Entra, since an RBAC scope adds to an Entra grant rather than limiting it. The form or section code starts each subject. Recipients are role aliases held in the `Teams` reference list (team aliases, working groups, councils), so a change of person or alias is a list edit, not a code change. People named on a record, such as an EIA Coordinator, are mailed at the address stored with the record.

| Event                 | To                                    | Copy                                                                                                                |
| --------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Lead created (BD01A)  | Glacier, submitter                    | Info                                                                                                                |
| Approval recorded     | Glacier, submitter                    | The approver                                                                                                        |
| Quote ladder (BD01B)  | Top management, submitter             | Glacier                                                                                                             |
| Proposal sent         | Submitter                             | Top management, Glacier                                                                                             |
| Commercials (BD02a)   | Glacier, Accounts, submitter          | Arctic, Info; top management when escalated                                                                         |
| Billing start (BD02b) | Accounts, submitter                   | Glacier, Info                                                                                                       |
| Handover (BD03)       | Glacier, submitter, the delivery team | C-suite officer, EIA Coordinator, team head, top management, Accounts, Info, Operations Council, other named people |
| Closure (BD05)        | Operations Council, submitter         | Accounts, top management, Info                                                                                      |
| Lost, reopened        | Top management, submitter             | Glacier, Info                                                                                                       |

Mail for the other sections is listed in AppFlow.md, section 11. The handover mail also copies one personal address written into `mail-bd.js`; P0.15 replaces it with an alias. Each BD mail opens with the project and client details from the registers. Web addresses become links after the text is escaped, and line breaks are kept. The handover mail carries no money. `MAIL_REDIRECT_ALL` sends every message to one address during testing and is never set in production.

## 10. Files

| Folder in the site's library       | Holds                                                                                          |
| ---------------------------------- | ---------------------------------------------------------------------------------------------- |
| `{PCode}/`                         | Proposals, client confirmations, work and purchase orders, correspondence, proof of milestones |
| `Inventory/{code}/`                | Item photos and history attachments                                                            |
| `Forms/{FormCode}/{SubmissionID}/` | Files attached to a form submission                                                            |
| `Accounts/{Entity}/{RecordID}/`    | Bills, quotes, bank proofs                                                                     |
| `Imports/{yyyy-mm}/`               | Tally and Excel files as loaded, kept for audit                                                |

Files are uploaded as raw bytes up to 4 MB, named with type and time so two uploads cannot collide. A file deleted in SharePoint drops out of the app's lists, because each list is checked against the folder.

## 11. Environments and deployment

|                              | Development                                            | Production                              |
| ---------------------------- | ------------------------------------------------------ | --------------------------------------- |
| SharePoint site              | `bd-pipeline-dev`                                      | `bd-pipeline-prod`                      |
| Used by                      | Every developer's local copy; the development web app  | The live portal and the jobs app        |
| Static Web App               | A second Free-plan app, deployed from the `dev` branch | The portal, deployed from `main`        |
| App registration             | Perfact Intranet Dev                                   | Perfact Intranet; Perfact Intranet Jobs |
| Mail                         | Redirected to the developer                            | Real recipients                         |
| `UsersRoles`, `ModuleAccess` | Own copies                                             | Own copies                              |

1. The Static Web App deploys `app/` and `api/` from `main` through a GitHub Action. Work arrives through a branch and a pull request reviewed by one other person.
2. The CSO checks each change on the development web app, at its fixed address, before signing it off. Pull-request preview environments are not used for review: they start with production's settings, and each preview address would need registering for sign-in.
3. `intranet.perfactgroup.in` is added as a sign-in redirect address first, then its DNS record is created, then it is attached as the custom domain, since Static Web Apps checks the DNS record when the domain is attached.
4. Provisioning reaches production only through `--site`, with the provisioning registration.

## 12. How the drafts fit

| Draft                                           | Kept                                                                                                                                                                                                          | Changed                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Accounts, the CSO's draft of 13-Oct-26          | The record, event, reference and outbox lists (with `ModuleAccess` replacing its people list), the record and event model, the rules file and its tests, every screen, the Tally importer, the reference tabs | Numbers issued by the server from `Sequences`; capacities in `ModuleAccess` instead of first names; authority by amount, required checks and allowed status changes enforced on the server; events written only by the server; the snapshot scoped to the caller and paged; notices sent, not only queued; the demo business date unavailable in production; screens committed as source modules, not a 1.1 MB built file; mapping corrected for payment terms, billing registration and delivery stage; the ledger write made idempotent and run only after the approved invoice is saved |
| Inventory, the Admin draft (`admin-dashboard/`) | Thirty-three categories and their fields, the code scheme, statuses, history types, QR labels, due-date alerts, Excel import and download                                                                     | SQLite to SharePoint lists; its own passwords to Microsoft sign-in; local disk to the site library; the two-way Excel sync to import and download; licence keys and Wi-Fi passwords removed; QR labels point to the intranet address                                                                                                                                                                                                                                                                                                                                                       |
| P13 working model                               | Screens, vocabularies, validations, the import checks, the Monday rules                                                                                                                                       | Browser storage to lists; simulated roles to server roles; billing read from BD and Accounts rather than kept twice                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |

## 13. Monitoring

Application Insights receives the Functions' logs; `api/host.json` sets the level to Information so `context.log` lines arrive. Every handler logs `UNHANDLED in <name>` with the stack on an unexpected error. Useful queries look for `UNHANDLED`, `mail not sent` and `refused`. The jobs app logs each run with counts of what it found and sent.

## 14. Trade-offs

| Item                                                               | Position                                                                                                                              |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| One app and one site for every section                             | Simplest to run for a small team. Sections are protected by server checks and a closed site, and from P2 by a Content Security Policy |
| Free plan                                                          | Enough today; no uptime commitment. Standard is one setting away                                                                      |
| SharePoint, not a database                                         | Volumes are thousands of rows a year. Indexed filters, totals computed in Functions, and paging keep it fast                          |
| Custom screens, not Microsoft Forms or Power Apps                  | Computed fields, minting and gates cannot be done there; no premium licences                                                          |
| Approvals recorded and routed in the app, not by Outlook approvals | One record of who decided; mail notifies, the app records                                                                             |
| Form definitions as data                                           | One engine for many forms; the 13 questionnaire forms share one definition pattern                                                    |
| Tally stays the books                                              | Accounts tracks and reconciles; it never posts to Tally                                                                               |
