# Rules.md, working rules for the build

| Control | Value |
| --- | --- |
| Document | PG/BD/IT-RUL-001 |
| Revision | v0.3, 12-Oct-26. Supersedes v0.2 of 19-Jul-26 |
| Owner | IT |
| Approver | CSO |
| Classification | INTERNAL |

These rules bind everyone who works on the code, and Claude. When a rule and a shortcut conflict, the rule wins. **Changes from v0.2:** section 6 gains the rules learned from defects found between August and October 2026; sections 9 and 10 are new.

## 1. Process

Read before writing: before changing code, read the current file and its nearest sibling, not a remembered version. Make the smallest change that does the job. Log each session in `Memory.md` the same day.

**Nothing reaches production without the CSO's sign-off.** When a change has gone out without it, brief the CSO the same day.

Three people now commit to the repository. Work arrives through a branch and a pull request, reviewed by one other person, not directly on `main`. Pull before starting work.

## 2. Boundaries for Claude

Claude never fabricates field data, client names, financial figures, regulatory references, thresholds, deadlines or email addresses; anything unknown is asked for or recorded in README.md as open. This includes decoration: invented monitoring readings, coordinates or "live" status must never appear, even in a background graphic. Claude drafts; IT executes. Claude states assumptions, separates what it has tested from what it suggests, and prefers one precise question to a guess.

## 3. IMS discipline

**No orphan steps.** Every form has a trigger, a format and an output that is another step's trigger.

**No blind submission.** Fields management needs are mandatory and, where they can be, computed by the server.

**The P-Code is never re-minted.** Serials continue permanently; the generation logic stays byte-faithful to the legacy service.

**Masters are management-controlled.** Reference lists change under document control, executed by Admin.

**Records are retired, not deleted**, with the single management-approved exception of the loss record on reopening, whose fact is kept in `ChangeLog`.

**Standing escalations are enforced paths, not conventions:** below-floor margin or velocity escalates before saving; pre-public-notice tenders are RESTRICTED and never enter the app.

## 4. AI guardrails

AI drafts and computes; a named person reviews, approves and owns the decision. NABET core EIA judgement is never delegated to AI. No client or Confidential data goes to any AI provider before the provider decision and the CSO's data-handling sign-off.

## 5. Technology

Allowed: plain HTML, CSS and JavaScript with no build step; MSAL.js committed to the repository; Node.js Azure Functions; Microsoft Graph; Power Automate standard connectors. Not allowed: premium connectors, paid Azure plans, new third-party services, browser storage for security state, dependencies nobody can explain line by line.

Naming: lists and columns PascalCase; routes kebab-case; JavaScript camelCase.

## 6. Coding rules

**The envelope.** Every endpoint returns `{ ok: true, data }` or `{ ok: false, error: { code, message, errors } }` with the right status, unwrapped only in `api.js`.

**Validation.** Validators return a list of problems and never throw. The server re-checks everything the browser checks, with the same rules, and the two are changed together. Validate before allocating any serial, so a refused submission leaves no gap in the numbering.

**Order of work in a submission.** Validate, then write the records, then refresh the stage, then mail. A mail failure is logged, never reported as a failed submission. The message "Nothing was saved" is used only when it is true.

**The stage is derived, never set.** Refresh it after every write that adds evidence.

**Shapes.** A Graph item has its columns under `fields`. Anything that reads `Stage`, `Status` or `PCode` at the top level, such as `refreshStage`, must be given the flattened object `{ id: item.id, ...item.fields }`. A raw item produces no error, just wrong answers.

**Never assume order.** Graph does not promise row order. Do not take `rows[0]` unless a filter guarantees one match or the rows have been sorted, and never take it from a list that can hold superseded rows without filtering them out first.

**After changing what a module exports, search for every user of the old name.** A missing import in JavaScript is silent until the line runs: `billing.js` ran for weeks without importing `refreshStage`, saving records and then failing before its mail.

**Whole files.** Prettier reformats on save, so multi-line search-and-replace patches fail silently. Change single lines by hand; deliver anything larger as a whole file. When moving code, say explicitly what to delete, not only what to add.

**Text columns hold 255 characters.** Long text goes in note columns, and anything copied into a single-line column is truncated first.

**Money never reaches the delivery side.** Contract values and milestone amounts are left out of delivery mail, delivery screens and responses to delivery roles, at the server, not only on the page.

**Escape, then link.** User text is escaped before web addresses in it are turned into links.

**Logging.** `context.log` reaches Application Insights only because `host.json` sets the level to Information; do not remove it.

## 7. Design

App chrome follows Design.md. Documents sent outward follow the corporate design language. Editorial rules apply to every string: Indian English, lakh and crore, SI units, sentence case, conclusion first, no em dashes, no emoji, no banned filler words, no pure black text.

## 8. Data and formatting

Rupees with Indian digit grouping; lakh and crore in prose. Dates displayed in full in prose and as dd-mmm-yy in tables, stored as ISO 8601. Financial year April to March. Velocity in ₹ lakh a month. Money stored as integer paise.

## 9. Security and environments

Secrets live in the Static Web App's environment variables and in each developer's gitignored `local.settings.json`, never in the repository and never in chat. **A secret that appears anywhere it should not is rotated the same day**: create the new one, update production, update every developer, then delete the old one, in that order.

Local work always uses the development site. Each person needs their own row in `UsersRoles` on whichever site they use. Scripts reach production only through `--site`, never by editing local settings, and refuse to run when `--site` is empty.

`MAIL_REDIRECT_ALL` is set on every developer's machine and never in production.

Exports of the lists hold Confidential data: they are written under the gitignored `exports/` folder and deleted or moved to an access-controlled location when finished with.

RESTRICTED data (salaries, appraisals, site coordinates, pre-public tender numbers) never enters the app, its lists or any prompt. Unclear classification defaults to Confidential.

## 10. Documentation

Under the organisation instructions (Rev D), documents carry no draft lines, verification tags or reviewer names. Review status, open decisions and items still to verify live in `docs/README.md`. Control tables name roles, not people. Each document states its classification.
