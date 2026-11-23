# Walkthrough, part 6: BD's further work (Lessons 40 to 47)

| Control        | Value                     |
| -------------- | ------------------------- |
| Document       | PG/INT/IT-WLK-001, part 6 |
| Revision       | v3.1, 21-Nov-26           |
| Owner          | IT                        |
| Approver       | IT Head                   |
| Classification | INTERNAL                  |

Phase P2, 24 May to 30 July 2027, in `perfact-bd`: the features approved in principle on 5 November 2026. Each lesson waits on decisions in README (1, 4, 7, 8, 17, 40, 41, 42), due by 30 April 2027. Every change goes to `swa-pg-bd-dev` first and to production only when it works there.

---

## Lesson 40, BD onto the shared code, the directory and its own address (P2.1)

_24 May to 4 June 2027._

**Know first.** Lessons 16, 17, 18 and 31.

**Why.** BD was built before the shared code and the directory existed, so it has its own copies of the token checks and Graph access, reads roles from its own `UsersRoles`, and has its client ID written into a page. Moving it onto the shared code and the Intranet's directory means one leaver deactivation covers BD too, one fix reaches every app, and BD gets its own address. A **rehearsed rollback** means switching back to BD's own role list has been tried on development before production depends on the change. The Content Security Policy is switched on in two steps: first report-only (the browser reports what it would block), then enforced once nothing is reported.

**Steps.**

1. `git switch -c p2-1-shared`. Sync the latest shared tag.
2. The assistant replaces BD's `lib/auth.js` and `lib/graph.js` with the shared ones, and `web/lib/auth-config.js`'s IDs (lines 4, 6 and 18) with `/api/public-config`. Read the differences.
3. Roles from the Intranet's `UsersRoles` and `ModuleAccess` (list grants exist since Lesson 28); a setting switches back to BD's own list. On `swa-pg-bd-dev`, switch back and forth: everyone keeps the same access both ways.
4. Teams from the Intranet's `Teams`, keeping the last good copy in BD's `Settings` in case the read fails.
5. The `MAIL_` addresses become required settings; `/api/health` reports any missing.
6. The policy report-only on development. Move every inline script into files until the console shows no reports; then enforced.
7. Merge and push. On production, a test account made inactive in the Intranet's directory loses BD within five minutes.
8. `bd.perfactgroup.in`: the sign-in address in `Perfact BD`, the DNS record, attach the domain (Lesson 31's order). The old address keeps working, so links in old mails still open.

**Check.** P2.1's Verify line: same access for everyone; the inactive test account loses BD in five minutes; sign-in works at both addresses; no policy reports.

**Gotcha.** Enforcing the policy before every inline script has moved breaks the pages that still have one. Report-only first, always.

**Note to Memory.** The rollback switch and when it was tried; the date of the new address.

---

## Lesson 41, the project page, Admin edit and Cancelled (P2.2)

_7 to 11 June 2027._

**Know first.** Lesson 11 (shaping by role); README 8 and 17 as decided.

**Why.** The project page shows every form's record, documents, work orders and change history, each field passed through an **allow-list** by role: a field not named for a role is never sent. Admin may edit a submitted record except the P-Code and other identity fields; each changed field writes one `ChangeLog` row with the old value, the new value, who, when and why; a change to money runs the margin and velocity gates again. `Cancelled`, with a reason, is for a won project the client withdraws; before Won and Onboarded, Lost is the right status instead.

**Steps.**

1. Tests first: a team head gets milestones without amounts in the answer itself; an identity field edit is refused; Cancelled before Won gets 409; a money edit outside the gates is refused.
2. The assistant drafts the page's route (`projectDetail`), the edit route and the cancel route. Read each beside the tests.
3. The page: sections per form, an Edit button for Admin, a reason box, the change history.
4. Push `dev`; edit a test project as Admin; read its `ChangeLog` rows.
5. Merge and push.

**Check.** P2.2's Verify line.

**Gotcha.** A block-list ("send everything except amounts") leaks every column added later. An allow-list keeps a new column private until someone decides who may see it.

**Note to Memory.** Which fields are editable (README 17); how a change is recorded.

### Quiz 20

1. What does a rehearsed rollback mean in P2.1?
2. Why is the policy report-only before it is enforced?
3. Why does BD keep a last good copy of the team list?
4. Why is the project page built from an allow-list, not a block-list?
5. What does each `ChangeLog` row hold?
6. When is a project Cancelled rather than Lost?

---

## Lesson 42, the management dashboard and won-lost (P2.3)

_14 to 18 June 2027._

**Know first.** README 42 as decided.

**Why.** Management wants one view of every ongoing project: stage, days in stage, owner, team, work order date, value for those who may see money, next action and stall flag; and won-lost by team and period with the reasons for losses. Everything comes from BD's own lists; values pass the same role shaping as everywhere else.

**Steps.**

1. The assistant drafts the dashboard route with a test per role (team heads see no values).
2. The page with filters (team, owner, stage, period) and an A4 print layout.
3. Push `dev`; compare with a list you make by hand from development data.
4. Merge and push. The CSO and COO compare it with their own list.

**Check.** P2.3's Verify line.

**Gotcha.** "Won-lost by team" needs the rule of README 42 (the owner's team or a team set at the lead). Counts built on a different rule from management's will be argued over.

**Note to Memory.** The won-lost rule used.

---

## Lesson 43, follow-ups and stall alerts (P2.4)

_21 to 25 June 2027._

**Know first.** Lesson 27 (jobs); BackendSchema.md section 5.4.

**Why.** A follow-up records who was contacted, how, what was discussed and the next date. Logging a new one closes the previous open one. Each morning, each owner gets one mail of follow-ups due or overdue; the entry is stamped when mailed, so a second run sends nothing. A project is **stalled** when it has stayed in its stage longer than that stage's stall days; nothing is stored, the flag is computed each time. A follow-up does not clear it; only a stage move does.

**Steps.**

1. `FollowUps` in the schema; `provision.js` on development, then production.
2. Tests first: a due entry appears once; a second run sends nothing; a new entry closes the previous one; a project past its stall days is flagged.
3. Routes and a page to log a follow-up, from the project page and from `/followups/`.
4. The daily digest and the Monday stall digest (to owners and the BD head) in `jobs.yml`.
5. Push `dev`; log a follow-up due today on development; the next morning, one mail to your redirect address.
6. Merge and push.

**Check.** P2.4's Verify line.

**Gotcha.** A digest that is not stamped after sending repeats itself every time the job runs late and catches up.

**Note to Memory.** The digest times in IST and UTC; the stall days in use.

### Quiz 21

1. Where does won-lost's team come from, and why does it matter?
2. Why does a follow-up not clear a stall flag?
3. A digest job runs three times in a morning. How many mails go, and why?
4. Why is the stall flag computed rather than stored?

---

## Lesson 44, several work orders on screen; out-of-scope decisions (P2.5)

_28 June to 2 July 2027._

**Know first.** Lesson 32; README 7 and 40 as decided.

**Why.** Lesson 32 built the model; this lesson puts it on screen. "Add work order" records an Additional or FollowOn order: the order first, then its milestones totalling 100 per cent, then ledger rows, completing on a repeat. An agreed out-of-scope decision (`OosDecisions`) creates an Additional order carrying its `OosID`. The fee stays in BD and Accounts; `ShareOosDecisions` carries no fee.

**Steps.**

1. `OosDecisions` and `ShareOosDecisions` in the schema and register; `provision.js`, `grants.js`.
2. Tests first: one decision adds one order, a repeat none; milestones total 100 per cent; no fee in `ShareOosDecisions`.
3. The "Add work order" form and the out-of-scope queue and decision page.
4. Push `dev`; add an order to a test project; decide a test study as Agreed; check the share rows.
5. Merge and push.

**Check.** P2.5's Verify line.

**Gotcha.** The order is written before its milestones, so a failure part-way leaves an order without milestones, which a repeat completes; never the reverse, milestones without an order.

**Note to Memory.** The date several orders went live.

---

## Lesson 45, recurring work and renewal alerts (P2.6)

_5 to 9 July 2027._

**Know first.** Lesson 43; README 40 and 41 as decided.

**Why.** CTE, CTO, dust audit and compliance work recurs. Each order carries the date its cover ends (`CoverToIso`). From a set number of days before it, the nightly job mails the project owner and the BD mailbox, then moves `NextAlertIso` on seven days, until the renewal status changes to Quoted, Renewed or Not renewing. "Renew" creates a Renewal order under the same P-Code, linked to the one it renews, which starts new billing.

**Steps.**

1. Tests first: an order due mails once; the next mail is a week later; a status change stops it; two runs on one night send one mail.
2. The renewal job in `jobs.yml`; the default lead time in `Settings`.
3. The "Renew" action and the renewal status on the work order card.
4. Push `dev`; set a test order's cover end inside the lead time; the next morning, one mail; renew it; no more mails.
5. Merge and push.

**Check.** P2.6's Verify line.

**Gotcha.** An alert date that is not moved on after sending mails every night.

**Note to Memory.** The lead time in use; the renewal job's time.

### Quiz 22

1. An out-of-scope study is Agreed. What does BD create, and where does the fee live?
2. Why is an order written before its milestones?
3. What stops a renewal alert, and how often does it repeat until then?
4. A renewal job runs twice on one night. How many mails, and why?

---

## Lesson 46, billed and unbilled by team (P2.7)

_12 to 16 July 2027; figures from 26 July 2027._

**Know first.** Lessons 33 and 37.

**Why.** Invoices and payments live in Accounts and Tally. BD shows billed and unbilled by team and work order, with work order, invoice and payment dates, by reading Accounts' share lists. Team heads see dates and statuses without amounts.

**Steps.**

1. Tests first: team heads see no amount; a milestone with two invoices shows both.
2. The view, reading `ShareInvoiceStatus` and `ShareReceivables`, showing "as of" from their heartbeats.
3. Push `dev`; on 26 July, compare a sample of projects with Accounts' registers.
4. Merge and push.

**Check.** P2.7's Verify line.

**Gotcha.** A view built on a share list is only as fresh as its last publish. Always show the "as of" time.

**Note to Memory.** The sample compared and the result.

---

## Lesson 47, historical migration and the freeze (P2.8, P2.9)

_19 to 30 July 2027._

**Know first.** Lesson 32 (migration practice); README 1 as decided.

**Why.** Older projects from Zoho and the Apps Script sheets come into BD to the COO's scope, in the final model, each with its order `-W01`. Old P-Codes are checked against `ProjectRegister` and the legacy counter so nothing clashes, and every data problem goes to BD for a decision. Then BD signs off and new features are frozen.

**Steps.**

1. The exports from Zoho and the legacy sheet, kept outside every repository.
2. The assistant drafts `scripts/import-legacy-bd.js`: map, check P-Codes, list problems. Read it.
3. A dry run on development; the problem list to BD; their decisions applied.
4. The real run on development, then a dry run (nothing left).
5. An export of production; the same on production; republish the imported projects.
6. Counts agreed with BD; no P-Code clash.
7. P2.9: BD signs off; the freeze recorded in `Memory.md`. Proposal drafts from BD01A wait for BD's template (README 36).

**Check.** P2.8 and P2.9's Verify lines.

**Gotcha.** A data problem fixed quietly in the script is a decision BD did not make. List it; let BD decide.

**Note to Memory.** Counts, problems and their decisions; the freeze date.

### Quiz 23

1. Where do billed and unbilled figures come from, and what do team heads see?
2. Why show "as of" on any view built from a share list?
3. What three checks does the historical import make before loading?
4. Why does every data problem go to BD rather than being fixed in the script?

---

## Answers, Quizzes 20 to 23

**Quiz 20.** (1) Switching back to BD's own role list has been tried on development, so production can fall back at once if the directory read fails. (2) To find every inline script the policy would block before it blocks anything. (3) So a failed read of the Intranet's `Teams` does not stop handovers. (4) A column added later stays private until someone decides who may see it. (5) The list, item and field, the old value, the new value, who, when and why. (6) When a won project (after Won and Onboarded) is withdrawn by the client; before that, Lost.

**Quiz 21.** (1) The rule of README 42, the owner's team or a team set at the lead; counts on another rule will not match management's. (2) Talking to the client does not move the proposal; only a stage change does. (3) One; each entry is stamped when mailed, so later runs find nothing to send. (4) It changes every day by itself, and a stored flag would drift.

**Quiz 22.** (1) An Additional work order with its milestones, carrying the `OosID`; the fee lives in BD and Accounts, never in `ShareOosDecisions`. (2) So a failure part-way leaves something a repeat can complete; milestones without an order would belong to nothing. (3) The renewal status changing to Quoted, Renewed or Not renewing; once a week. (4) One, because the alert date moves on seven days when the mail is sent.

**Quiz 23.** (1) Accounts' `ShareInvoiceStatus` and `ShareReceivables`; dates and statuses without amounts. (2) A share list is only as fresh as its last publish. (3) The mapping into the final model, P-Codes against `ProjectRegister`, and P-Codes against the legacy counter. (4) Fixing it silently is making BD's decision for them.
