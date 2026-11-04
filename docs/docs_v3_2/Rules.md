# Rules.md, working rules for the build

| Control        | Value                                         |
| -------------- | --------------------------------------------- |
| Document       | PG/INT/IT-RUL-001                             |
| Revision       | v2.1, 04-Nov-26. Supersedes v2.0 of 03-Nov-26 |
| Owner          | IT                                            |
| Approver       | IT Head; COO for scope                        |
| Classification | INTERNAL                                      |

**Changes from v2.0.** For the induction exam: coding rule 26 (what decides an outcome stays on the server), security rules 16 and 17 (no built-in sign-in; the exam's bank, key and results) and two traps. From the lessons of 2026 not yet written down: long `or` filters split (rule 20), 204 responses, and changing a site permission's role.

**Changes from v1.0.** Following the decision of 3 November 2026, six apps replace the single portal, each with its own Static Web App, site and registration. The IT Head approves every change and release in place of the CSO, and testing moves to the development apps. New: section 4, coding rules 20 to 25, the subscription and token rules in section 10, and six traps.

These rules bind everyone who works on the Perfact Intranet apps, and any AI assistant working with them. When a rule and a shortcut conflict, the rule wins.

## 1. Process

1. Read before writing: open the current file and its nearest sibling, not a remembered version.
2. Make the smallest change that does the job.
3. Pull before starting. Work on a branch taken from `dev` and return it through a pull request into `dev`. Nobody commits to `main` directly; GitHub Free cannot enforce this, so `release.js` releases only a tag signed by the IT Head, after showing the changes since the last release.
4. Test on the development apps (`swa-pg-<app>-dev`), which deploy when `dev` changes. Preview environments are not used.
5. The IT Head approves every change and release, asking the COO by chat or mail when in doubt; merges `dev` into `main` after testing; tags the release with a signed tag; and releases each changed app with `node scripts/release.js <app>`, normally weekly.
6. Log every working session in `Memory.md` the same day. `Memory.md` and `README.md` are CONFIDENTIAL and are kept in IT's SharePoint library and the project workspace, never in the repository.
7. A new list or column goes into the schema files (`provisioning/schemas/<app>/`) before it is created anywhere; a new share list, column or reader goes into `provisioning/access.json` before any grant.

## 2. Boundaries for AI assistants

1. The assistant drafts; IT reviews, executes and owns the result.
2. It never invents field data, client names, figures, regulatory references, thresholds, deadlines or email addresses, nor readings, coordinates or "live" status in a graphic. Anything unknown is asked for, or recorded in README.md as open.
3. It never handles secrets. A secret pasted into a conversation is treated as leaked and rotated.
4. It does not commit, push or deploy. It does not run scripts against any production site.
5. It reads the current code before proposing changes, delivers whole files or single-line edits, and says exactly what to delete when code moves.
6. It separates what it has tested from what it suggests, and prefers one precise question to a guess.
7. Confidential data reaches an AI assistant only inside the organisation's approved workspace, and only what the task needs. RESTRICTED data never does. Exports shared for analysis are deleted afterwards.
8. AI drafts and computes; a named person approves and owns every decision. NABET core EIA judgement is never delegated to AI.

## 3. IMS discipline

1. **No orphan steps.** Every screen has a trigger and an output that triggers another step.
2. **No blind submission.** Fields management needs are mandatory and, where possible, computed by the server.
3. **The P-Code is never re-issued.** Serials continue permanently; only BD creates projects.
4. **Masters are management-controlled.** Reference lists change under document control, executed by Admin, never in code.
5. **Records are retired, not deleted.** Allowed deletions are logged.
6. **Escalations are enforced paths.** Below-floor margin or velocity, overdue decisions and At Risk or Critical status escalate through the system, not by convention.

## 4. Data between apps

1. **Each app writes only to its own site.** There is no exception.
2. **Each app shares by publishing `Share` lists on its own site,** holding only the columns others may read. `publish(pcode)` (`api/src/lib/publish.js`) rebuilds a project's share rows after every write that affects them; a nightly job republishes what changed and every project once a week, and records a heartbeat in `ShareStatus`. Every share row carries `PublishedAtIso`.
3. **Other apps read only share lists and the Intranet directory lists, read-only, as listed in the sharing register** `provisioning/access.json` (owner, readers, columns, money, approval, review date). No grant outside the register is ever made. Grants are list-level (`Lists.SelectedOperations.Selected`, role `read`), applied by `provisioning/grants.js` after a dry run. Site-level grants are made only by the IT Head.
4. **Money stays on the BD and Accounts sites,** in lists only money readers can read. Projects holds no fee, milestone amount, invoice or receipt. `ShareCommercials` and `ShareReceivables` are read only by BD, Accounts and MIS.
5. **Handovers are queues computed in the receiving app,** which reads the sender's share list and creates its own record keyed on the source ID. Nothing is pushed. "Sent but not yet taken up" is visible and checked daily.
6. Payables, vendors, bank details, payment runs, facilities and Accounts audit findings are never shared.
7. Amounts reach only BD, Accounts (by capacity), Admin, MIS, the CSO, the COO and top management; never team heads, EIA Coordinators, FAEs, the General Coordinator or delivery roles.

## 5. Technology

1. **Allowed:** plain HTML, CSS and JavaScript, with no build step beyond `scripts/build-app.js` copying `shared/`; Node.js Azure Functions managed by Static Web Apps on `node:22`; Microsoft Graph; the libraries in TRD.md.
2. **Not allowed:** frameworks that need a build; CDN-loaded scripts; premium connectors; Power BI or Power Apps; paid plans or third-party services; browser storage for anything that grants access; app-to-app API calls for data; any dependency nobody can explain line by line.
3. **No extra cost.** Every app logs to `appi-perfact-intranet` under its own role name, with a daily cap, inside the ₹500 monthly budget.
4. **Naming:** lists and columns PascalCase, share lists prefixed `Share`; routes and files kebab-case; JavaScript camelCase; apps `swa-pg-<app>` and `swa-pg-<app>-dev`; sites `<app>-prod` and `<app>-dev`. BD keeps `swa-perfact-intranet` and `bd-pipeline-*`.

## 6. Design

Screens follow Design.md, built only from the design language's semantic tokens in `shared/web`, with the common header and app launcher. Every string follows the editorial rules: Indian English, lakh and crore, SI units, sentence case, conclusion first, no em dashes, no emoji, no banned filler words.

## 7. Coding rules

1. **The envelope.** Every endpoint returns `{ ok: true, data }` or `{ ok: false, error: { code, message, errors } }`, unwrapped only in the api client in `shared/web`.
2. **Same rules in both places.** Validators return a list of problems and never throw. The server re-checks everything the browser checks, from the same definition.
3. **Order of work.** Check the token, validate, allocate serials, write the main record, derive what follows, log, publish, then mail (Architecture.md). Validate before allocating, so a refusal leaves no gap.
4. **The server issues every number.** No identifier is minted in the browser.
5. **Capacities, not names.** Routing and permissions use roles and capacities from `UsersRoles` and `ModuleAccess`, never a person's first name.
6. **The server enforces the workflow:** allowed status changes, required prior steps, separation of maker, checker and approver, and the authority matrix by amount. A field the browser sends to claim a privilege is never trusted.
7. **The server writes the audit trail** as part of the save it records. No endpoint accepts an audit event from the browser.
8. **Money never reaches the delivery side.** Responses are shaped to the role at the server, and every new endpoint gets a test proving it.
9. **The BD stage is derived, never set.** Refresh it after every write that adds evidence.
10. **Shapes.** A Graph item keeps its columns under `fields`. Stage logic takes the flattened object `{ id: item.id, ...item.fields }`.
11. **Never assume order.** Take `rows[0]` only when a filter guarantees one match or the rows are sorted, after filtering out superseded rows.
12. **Lengths.** Single-line text holds 255 characters; check before writing. Links and long text go in note columns.
13. **Batches.** At most 20 items per request and per Graph batch, each well inside 45 seconds, ordered so a half-failure can be completed.
14. **Idempotent writes.** A repeated request returns the existing record or completes what is missing; it never creates a second record.
15. **Filter on indexes.** Lists that can pass 5,000 items are filtered only on indexed columns.
16. **After changing what a module exports, search every app for the old name.** A missing import is silent until its line runs.
17. **Whole files.** Prettier reformats on save, so change single lines by hand and anything larger as a whole file.
18. **Escape, then link.** User text is escaped before web addresses in it become links.
19. **Commit source, not builds,** except vendored libraries with their licence and version.
20. **Escape every filter value** through the shared OData literal helper in `shared/api`. A value is never written into a `$filter` string directly, and a long list of alternatives (`or`) is split into several requests so no address grows too long.
21. **Read to the end.** Every read follows `@odata.nextLink` through the shared paging helper; `$top` sets a page, never the result.
22. **Jobs are safe to run twice** and catch up after a missed run, since scheduled runs can be late or skipped.
23. **Publish after every write that changes shared data.** A failed publish is logged, never reported as a failed save.
24. **Nothing hard-coded that differs by app or environment.** Client IDs, tenant IDs, site IDs and mail addresses come from settings, or in the browser from `GET /api/public-config`.
25. **Shared code is changed only in `shared/`,** and every app that uses it is retested before release.
26. **What decides an outcome stays on the server.** An answer key, a mark, a deadline, a price or a limit is held and computed by the server, and the browser receives only what it may show. Anything the browser sends is a claim to be checked, never a fact: a score, a time, a role, a total.

## 8. Errors

| Status | Code                                                                                                    | When                                                                        | Message pattern                                                                                                                                                     |
| ------ | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 400    | `validation_failed`, `bad_json`, `empty_file`, `too_large`                                              | Input fails the rules                                                       | Every problem, each tied to its field                                                                                                                               |
| 401    | `missing_token`, `invalid_token`, `wrong_domain`                                                        | Sign-in missing, expired, meant for another app, or outside perfactgroup.in | "Please sign in again."                                                                                                                                             |
| 403    | `no_role`, `inactive`, `not_permitted`                                                                  | Role or capacity does not allow it                                          | What the person cannot do and who can                                                                                                                               |
| 404    | `no_such_project`, `no_such_document`                                                                   | Record missing                                                              | What was looked for                                                                                                                                                 |
| 409    | `already_closed`, `already_won`, `not_lost`, `no_proposal`, `billing_not_started`, `duplicate`, `stale` | Wrong state, record exists, or someone saved first                          | What state it is in and what to do; for `stale`, the current record                                                                                                 |
| 429    | (retried)                                                                                               | Graph throttling                                                            | Retried after the Retry-After delay before any error is shown                                                                                                       |
| 500    | `unexpected`                                                                                            | Anything else                                                               | Nothing stored: "Something went wrong. Nothing was saved." Something stored: "Part of this was saved. Open the project to check, then submit again to complete it." |

1. Every handler catches and logs `UNHANDLED in <name>` with the stack.
2. "Nothing was saved" is used only when it is true; the handler tracks whether any write succeeded. Submitting again completes the missing parts and says which.
3. A mail failure is logged as `mail not sent`, and a failed publish likewise; neither turns a stored submission into an error.
4. The browser shows the server's message, keeps what the person typed, and re-enables the button.

## 9. Data and formatting

Money is stored as integer paise and shown in rupees with Indian grouping, in lakh and crore. Dates are stored as ISO 8601, shown in full in sentences and as dd-mmm-yy in tables. The financial year runs April to March. Velocity is in ₹ lakh a month. The P-Code and the PARIVESH proposal number are separate fields, never combined, swapped or derived from each other.

## 10. Security and environments

1. **Subscriptions.** Production in `Perfact-Intranet` (BD in `rg-bd-pipeline`, the rest in `rg-intranet-prod`) under the ₹500 budget; development in `Perfact-Intranet-Dev` under a ₹100 budget that alerts on any spend.
2. **Development data is made up.** Pilots with real data run on production, open only to the people taking part.
3. **No previews:** `stagingEnvironmentPolicy` Disabled and no `pull_request` trigger, since previews copy production settings.
4. **Production deploy tokens are never in GitHub.** They sit in the password manager and are used only by `scripts/release.js`; development tokens are GitHub secrets.
5. **Credentials.** Each of the eight registrations has one secret valid 12 months; all expire on one date, are rotated together and appear in the credential calendar by expiry date only. Secrets live only in Static Web App settings, the password manager and developers' gitignored `local.settings.json`. A leaked secret or token is rotated the same day: new secret, production, developers, then delete the old one.
6. **Who holds what.** Developers hold only `Perfact Dev`, granted on development sites alone. `Perfact Provisioning` (`fullcontrol` on all twelve sites) is used only from the IT Head's machine. Each app's server accepts only tokens whose audience is its own client ID. Directory changes need the DirectoryAdmin capacity, held by IT only, and any change to Accounts or MIS access appears in the next integrity report.
7. **Sites** have no Microsoft 365 group, IT as the only owner and no staff permissions.
8. **Sign-in** uses `loginRedirect` with a login hint. "Assignment required" is set on the Accounts and MIS enterprise applications; daily work is done from a non-admin account, since Global Administrators bypass it.
9. **`MAIL_REDIRECT_ALL`** is set on every development app and developer machine, never on production. New registrations send through Exchange RBAC for Applications, with no `Mail.Send` consent in Entra. `Perfact Dev` can send only from a dedicated test mailbox, in its own scope.
10. **Jobs** call key-protected `/api/jobs/<name>` routes; a production `JOBS_KEY` can trigger a job and read nothing. Keys are compared in constant time and rotated whenever a workflow file changes.
11. **Exports** are Confidential, written under the gitignored `exports/`, then moved or deleted. Scripts refuse an empty `--site`.
12. **The repository is private.** Data and CONFIDENTIAL files are never committed; a mistake is purged from history, not just deleted.
13. **RESTRICTED data** (salaries, appraisals, site coordinates, pre-public tender figures) never enters the apps or any prompt; unclear classification defaults to Confidential.
14. **Content Security Policy** beside the `nosniff` and `DENY` frame headers: scripts from the app only; connections to the app, `login.microsoftonline.com` and `graph.microsoft.com`. Report-only first, enforced once inline scripts are in files.
15. **A deputy.** Once the COO approves one (README), a deputy holds sealed copies of the production deploy tokens and the provisioning credential, used only when the IT Head cannot release or rotate; every use is recorded in `Memory.md`.
16. **No built-in sign-in.** Static Web Apps' own sign-in (`/.auth`) admits any Microsoft or GitHub account on the Free plan, so every app answers 404 at `/.auth/login/aad` and `/.auth/login/github` and signs people in with MSAL against its own registration.
17. **The exam's bank, key and results are CONFIDENTIAL.** HR keeps the master bank and key in its own library; the IT Head loads the bank from there with `exam-import.js`. No real question or answer appears in the repository, a test fixture, a screenshot or a mail, and results go only to HR and the person who sat.

## 11. Documentation

Under Rev D of the organisation instructions, documents carry no draft lines, verification tags or reviewer names; review status and open items live in `README.md`, kept with `Memory.md` outside the repository. Control tables name roles and state the classification. `docs/` holds INTERNAL documents only; identifiers are recorded only in ids.md. The schema files and the sharing register are the source of truth for BackendSchema.md.

## 12. Traps already met

| Trap                                                                                                                                 | Rule                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| `billing.js` ran for weeks without importing `refreshStage`, failing before mail                                                     | Search for users after changing exports; test the whole path                                        |
| A raw Graph item gave wrong stages silently                                                                                          | Flatten items before stage logic                                                                    |
| `rows[0]` picked a superseded approval                                                                                               | Filter superseded rows, sort, then take one                                                         |
| A project name over 255 characters and a 474-character link failed saves                                                             | Note columns for long text; check lengths first                                                     |
| Deleted SharePoint files still listed, then 404                                                                                      | Check lists against the folder                                                                      |
| A script ignored `--site` because the site was read at load; another sent an empty `--site` to Graph                                 | Settings, then override, then `graph.js`; refuse an empty value                                     |
| `context.log` lines never reached Application Insights                                                                               | Keep `host.json` at Information                                                                     |
| A secret reached chat; the repository was public with a billing CSV and an older `Memory.md` in its history                          | Rotate the same day; purge history; keep it private                                                 |
| Browser-issued numbers, first-name routing, browser audit events (Accounts draft)                                                    | Section 7, rules 4 to 7                                                                             |
| Handover, billing start and closure answered "already exists" for a half-written record                                              | Section 7, rule 14                                                                                  |
| Reads with `$top=999` never followed `@odata.nextLink`                                                                               | Section 7, rule 21                                                                                  |
| 33 Graph filters inserted request values without escaping quotes                                                                     | Section 7, rule 20                                                                                  |
| Previews start with production's settings                                                                                            | Previews off on every app                                                                           |
| A list-level grant breaks permission inheritance on that list                                                                        | `grants.js` also grants the owner `write` on its share lists; tested on development first           |
| The Admin draft kept local accounts with a default password, and Wi-Fi password and licence key columns                              | Microsoft sign-in only; no passwords or keys stored; never deploy the draft                         |
| A client secret value was written into `docs/ids.md` in August 2026 and stayed in the history after the file was removed             | Never write a secret into any file; purge the history and rotate the secret                         |
| An app holding only `Sites.Selected` cannot create a site-level grant                                                                | The IT Head makes site grants with delegated `Sites.FullControl.All`; `grants.js` makes list grants |
| A workflow's `paths:` filter cannot choose which matrix entries run                                                                  | Compute the changed apps in a first job                                                             |
| Graph answers some writes with 204 and no body, and reading that as JSON failed                                                      | Check for 204 before parsing a response                                                             |
| Changing an app's site permission role with PATCH did not take effect                                                                | Delete the permission and create it again (DELETE, then POST)                                       |
| The COO's exam shipped every answer in `questions.js`, marked in the browser and kept attempts in browser storage                    | Section 7, rule 26: answers, marking, timing and attempts on the server                             |
| On the Free plan, the built-in sign-in admits any Microsoft or GitHub account, and limiting it to one tenant needs the Standard plan | Section 10, rule 16                                                                                 |
