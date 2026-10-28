# Rules.md, working rules for the build

| Control        | Value                                                          |
| -------------- | -------------------------------------------------------------- |
| Document       | PG/INT/IT-RUL-001                                              |
| Revision       | v1.0, 27-Oct-26. Supersedes PG/BD/IT-RUL-001 v0.3 of 12-Oct-26 |
| Owner          | IT                                                             |
| Approver       | CSO                                                            |
| Classification | INTERNAL                                                       |

These rules bind everyone who works on the intranet's code, and any AI assistant working with them. When a rule and a shortcut conflict, the rule wins. **Changes from v0.3:** the rules now cover every section; section 6 adds the rules for capacities, server-issued numbers, workflow checks and batching; section 7 on errors and section 11 on traps are new.

## 1. Process

1. Read before writing: open the current file and its nearest sibling, not a remembered version.
2. Make the smallest change that does the job.
3. Work on a branch; merge through a pull request reviewed by one other person. Pull before starting.
4. Build and test against the development site. Check the change in the pull request's preview environment.
5. **Nothing reaches production without the CSO's sign-off.** If a change has gone out without it, brief the CSO the same day.
6. Log each working session in `Memory.md` the same day: what was done, decisions, problems, open items.
7. A new list or column goes into the provisioning files before it is created anywhere.

## 2. Boundaries for AI assistants

1. The assistant drafts; IT reviews, executes and owns the result.
2. It never invents field data, client names, figures, regulatory references, thresholds, deadlines or email addresses. Anything unknown is asked for, or recorded in README.md as open. This covers decoration too: no invented readings, coordinates or "live" status in any graphic.
3. It never handles secrets. A secret pasted into a conversation is treated as leaked and rotated.
4. It does not commit, push or deploy. It does not run scripts against the production site.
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

## 4. Technology

1. **Allowed:** plain HTML, CSS and JavaScript with no build step; Node.js Azure Functions; Microsoft Graph; the libraries in TRD.md, section 7.
2. **Not allowed:** frameworks that need a build; CDN-loaded scripts; premium connectors; paid plans or third-party services without the CSO's approval; browser storage for anything that grants access; any dependency nobody can explain line by line.
3. **Naming:** lists and columns PascalCase; routes kebab-case under a section prefix; JavaScript camelCase; files kebab-case.

## 5. Design

Screens follow Design.md, built only from the design language's semantic tokens. Every string follows the editorial rules: Indian English, lakh and crore, SI units, sentence case, conclusion first, no em dashes, no emoji, no banned filler words.

## 6. Coding rules

1. **The envelope.** Every endpoint returns `{ ok: true, data }` or `{ ok: false, error: { code, message, errors } }` with the matching status, unwrapped only in `app/lib/api.js`.
2. **Same rules in both places.** Validators return a list of problems and never throw. The server re-checks everything the browser checks, from the same definition, and the two change together.
3. **Order of work.** Verify, validate, allocate serials, write the main record, derive what follows, log, then mail (Architecture.md, section 7). Validate before allocating, so a refusal leaves no gap.
4. **The server issues every number.** No identifier is minted in the browser.
5. **Capacities, not names.** Routing and permissions refer to roles and capacities resolved through `UsersRoles` and `ModuleAccess`, never to a person's first name in code or reference data.
6. **The server enforces the workflow.** Allowed status changes, required prior steps (a check before an approval), separation of maker, checker and approver, and the authority matrix by amount are checked on the server. A field the browser sends to claim a privilege, such as "this came from an import", is never trusted.
7. **The server writes the audit trail.** Events and change logs are written by the server as part of the save they record. No endpoint accepts an audit event from the browser.
8. **Money never reaches the delivery side.** Responses are shaped to the role at the server (BackendSchema.md, section 11). Every new endpoint gets a test proving it.
9. **The BD stage is derived, never set.** Refresh it after every write that adds evidence.
10. **Shapes.** A Graph item keeps its columns under `fields`. Anything reading `Stage`, `Status` or `PCode` at the top level, such as `refreshStage`, takes the flattened object `{ id: item.id, ...item.fields }`.
11. **Never assume order.** Graph does not promise row order. Take `rows[0]` only when a filter guarantees one match or the rows are sorted, and filter out superseded rows first.
12. **Lengths.** Single-line text holds 255 characters; check or truncate before writing. Long text goes in note columns.
13. **Batches.** At most 20 items per request and per Graph batch; each request finishes well inside 45 seconds. Graph batches are not transactional, so order the writes so a half-failure is visible and can be completed.
14. **Idempotent writes.** A repeated request returns the existing record or completes what is missing; it never creates a second record or a second ledger row.
15. **Filter on indexes.** Any list that can pass 5,000 items is filtered only on indexed columns, and large views are paged.
16. **After changing what a module exports, search for every user of the old name.** A missing import is silent until its line runs.
17. **Whole files.** Prettier reformats on save, so multi-line patches fail; change single lines by hand and deliver anything larger as a whole file.
18. **Escape, then link.** User text is escaped before web addresses in it become links.
19. **Commit source, not builds.** Nothing generated, minified or bundled is committed except vendored libraries with their licence and version.

## 7. Errors

| Status | Code                                                                                                                                               | When                                                                                    | Message pattern                                                                                                                                                            |
| ------ | -------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 400    | `validation_failed`, `bad_json`, `empty_file`, `too_large`                                                                                         | Input fails the rules                                                                   | Every problem, each tied to its field                                                                                                                                      |
| 401    | `missing_token`, `invalid_token`, `wrong_domain`                                                                                                   | Sign-in missing, expired or outside perfactgroup.in                                     | "Please sign in again."                                                                                                                                                    |
| 403    | `no_role`, `inactive`, `not_permitted`                                                                                                             | Role or capacity does not allow it                                                      | What the person cannot do and who can                                                                                                                                      |
| 404    | `no_such_project`, `no_such_document`                                                                                                              | Record missing                                                                          | What was looked for                                                                                                                                                        |
| 409    | State refusals such as `already_closed`, `already_won`, `not_lost`, `no_proposal`, `billing_not_started`; new sections add `duplicate` and `stale` | The project is not in a state that allows it, the record exists, or someone saved first | What state it is in and what to do; for `stale`, show the current record                                                                                                   |
| 429    | (retried)                                                                                                                                          | Graph throttling                                                                        | Retried with the Retry-After delay before any error is shown                                                                                                               |
| 500    | `unexpected`                                                                                                                                       | Anything else                                                                           | If nothing was stored: "Something went wrong. Nothing was saved." If something was: "Part of this was saved. Open the project to check, then submit again to complete it." |

1. Every handler catches and logs `UNHANDLED in <name>` with the stack.
2. The message "Nothing was saved" is used only when it is true.
3. A mail failure is logged as `mail not sent` and never turns a stored submission into an error.
4. The browser shows the server's message, keeps what the person typed, and re-enables the button.

## 8. Data and formatting

Money is stored as integer paise and shown in rupees with Indian grouping, in lakh and crore. Dates are stored as ISO 8601, shown in full in sentences and as dd-mmm-yy in tables. The financial year runs April to March. Velocity is in ₹ lakh a month. The P-Code and the PARIVESH proposal number are separate fields and are never combined, swapped or derived from each other.

## 9. Security and environments

1. Secrets live in the Static Web App's environment variables and each developer's gitignored `local.settings.json`, never in the repository and never in chat. **A secret that appears anywhere it should not is rotated the same day:** new secret, update production, update every developer, delete the old one, in that order.
2. The repository is private. Data files are never committed; anything committed by mistake is purged from history, not just deleted.
3. Local work uses the development site and the development app registration. Scripts reach production only through `--site` and refuse an empty value.
4. `MAIL_REDIRECT_ALL` is set on every developer's machine and never in production.
5. Exports hold Confidential data: written under the gitignored `exports/`, then moved to an access-controlled place or deleted.
6. RESTRICTED data (salaries, appraisals, site coordinates, pre-public tender figures) never enters the intranet, its lists or any prompt. Unclear classification defaults to Confidential.
7. Staff never get permissions on the SharePoint site.
8. `staticwebapp.config.json` must send a Content Security Policy alongside the existing `nosniff` and `DENY` frame headers: scripts only from the site itself, and connections only to the site, `login.microsoftonline.com` and `graph.microsoft.com`. It starts in report-only mode (P0.9) and is enforced once inline scripts are moved into files (P2.6).

## 10. Documentation

Under the organisation instructions (Rev D), documents carry no draft lines, verification tags or reviewer names. Review status, open decisions and items still to verify live in `docs/README.md`. Control tables name roles, not people. Each document states its classification. The provisioning files are the source of truth for the schema; BackendSchema.md follows them.

## 11. Traps already met

| Trap                                                                                                           | Rule                                                                                      |
| -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `billing.js` ran for weeks without importing `refreshStage`, saving records then failing before mail           | Search for every user after changing exports; test the whole path on the development site |
| A raw Graph item passed to `refreshStage` gave wrong stages without an error                                   | Flatten items before stage logic                                                          |
| `rows[0]` picked a superseded approval                                                                         | Filter superseded rows, sort, then take one                                               |
| A project name over 255 characters and a 474-character link failed saves                                       | Note columns for long text; check lengths first                                           |
| Deleted SharePoint files still listed, then 404                                                                | Check lists against the folder                                                            |
| A script ignored `--site` because the site was read at load                                                    | Load settings, apply the override, then require `graph.js`                                |
| `context.log` lines never reached Application Insights                                                         | Keep `host.json` at Information                                                           |
| A secret and a data file reached chat and a public repository                                                  | Rotate, purge history, keep the repository private                                        |
| Numbers issued in the browser, routing by first names, audit events accepted from the browser (Accounts draft) | Sections 6.4 to 6.7                                                                       |
