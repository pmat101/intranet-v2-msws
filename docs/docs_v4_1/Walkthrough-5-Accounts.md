# Walkthrough, part 5: BD's work orders and Accounts (Lessons 32 to 39)

| Control        | Value                     |
| -------------- | ------------------------- |
| Document       | PG/INT/IT-WLK-001, part 5 |
| Revision       | v3.1, 21-Nov-26           |
| Owner          | IT                        |
| Approver       | IT Head                   |
| Classification | INTERNAL                  |

Phase P4, 8 March to 28 May 2027. BD's work orders and share lists come first (Lessons 32 and 33, in `perfact-bd`, to 19 March), because Accounts raises bills against them. Then the CSO's draft is read and rebuilt in `perfact-accounts`, with no demand on the Accounts team during the March close; their questions were answered by 19 February. Pilot 3 to 7 May, parallel run 10 to 21 May, live in the week of 24 May 2027.

---

## Lesson 32, several work orders under one P-Code (W1, W2)

_8 to 12 March 2027._

**Know first.** Tier 8, item 1; Lesson 9; BackendSchema.md section 5.3.

**Why.** Today a project has one acceptance row and one set of milestones. In practice a client sends more than one order under the same project: an additional study, a later order, a renewal of recurring work (CTE, CTO, dust audit, compliance). Each has its own number, date, value and milestones, and starts its own billing. The new list `WorkOrders` holds one row per order. Its ID is the P-Code and the order's number, `PE27nnnn-W01`, which needs no counter because a P-Code is never issued twice. Milestones and ledger rows gain `WorkOrderID`. `AcceptanceRegister` stays one row per project for the client's tax details. A **migration** turns each existing project into its order `-W01`: export first, dry run first, development first, and a script that finds nothing to do when run again.

**Steps.**

1. In `perfact-bd/schema/`, the assistant drafts `WorkOrders` and the new `WorkOrderID` columns on `BillingMilestones` and `ExpenseLedger`. Check them against BackendSchema.md.
2. `provision.js --app bd --env dev`, dry run first. Then production. The lists exist before any code uses them.
3. A fresh export of `bd-pipeline-prod` (Lesson 15, step 9).
4. The assistant drafts `scripts/migrate-work-orders.js`. Read it: one order per acceptance row; `-W01` on each milestone and ledger row; `WorkOrderValidity` converted only where it is a real date, the rest listed for BD.
5. On development: `--dry-run`, read the summary, then for real, then `--dry-run` again (nothing to do).
6. On production, the same three runs. Send BD the list of validity values that were not dates.
7. W2: `git switch -c w2-orders`. Billing start and handover write the order first, then its milestones, then ledger rows; a repeat completes what is missing. Tests first, as in Lesson 20.
8. Merge and push. On development, start billing for a test project: it gets `-W01` with its milestones.

**Check.** W1 and W2's Verify lines: orders equal acceptance rows; each order's milestones total 100 per cent and their amounts its value; a new project gets `-W01`; a repeat never duplicates.

**Gotcha.** Free text is never guessed into a date. What cannot be read for certain goes to BD as a list.

**Note to Memory.** Why the order ID needs no counter; the migration counts.

---

## Lesson 33, BD's share lists and publishing (W3, W4)

_15 to 19 March 2027._

**Know first.** Tier 6 entire; Lesson 28.

**Why.** BD becomes the first app to share. After every write, `publish(pcode)` rebuilds that project's rows in BD's share lists, carrying only the columns in the register. Money goes only in `ShareCommercials` (one row per P-Code) and `ShareWorkOrders` (one row per order), which only Accounts and MIS may read; `ShareMilestones` carries each milestone's order but no amount. If a publish fails, the save still succeeds; the nightly job republishes changed projects, works through every project once a week, and writes a heartbeat in `ShareStatus`, which readers show as "as of". BD's own grant drops from `manage` to `write`, since only provisioning creates lists.

**Steps.**

1. In `access.json`, the BD share lists of W3 with their columns, readers and money flags. Read each entry aloud.
2. The lists in `perfact-bd/schema/`; `provision.js` on development, then production.
3. `grants.js --dry-run`, then for real: Accounts and MIS read the money lists; nobody else does.
4. BD's grant on `bd-pipeline-prod`: in Graph Explorer, list the site's permissions, delete BD's `manage` permission, and create it again as `write` (changing the role in place does not work).
5. The assistant drafts `api/src/lib/publish.js`, the call at the end of every write, and the register test, which fails if `publish` writes a column `access.json` does not list. Read them; `npm test`.
6. The nightly `bd-nightly` job in `jobs.yml`: changed projects nightly, every project weekly, the heartbeat.
7. Merge and push. Save a test change on development; its share rows update in the same request.
8. The next morning, `ShareStatus` heartbeats are under 26 hours old.

**Check.** W3 and W4's Verify lines: `grants.js --dry-run` finds nothing; only Accounts and MIS can read the two money lists; BD saves but cannot create a list; no amount in `ShareProjects`, `ShareHandovers` or `ShareMilestones`.

**Gotcha.** A share list is derived, so its rows may be deleted and rebuilt; the source lists never are.

**Note to Memory.** What `publish` does; what the heartbeat is for; the date BD dropped to `write`.

### Quiz 16

1. A client sends a second order for an additional study. What new rows appear in BD, and what is the order's ID?
2. Why are work orders built before Accounts?
3. Why does the migration run three times on each site?
4. A publish fails after a save. What does the person see, and when is the share row right again?
5. Which share lists carry money, and who may read them?
6. Why did BD's grant drop from `manage` to `write`, and how is a grant's role changed?

---

## Lesson 34, the Accounts draft

_Reading only; 22 March 2027, about 4 hours._

**Know first.** Tier 8, item 1; Lesson 8; Lesson 20 (tests first).

**Why.** The CSO's change set of 13 October 2026 adds Accounts to BD's old repository. The module is one built HTML page; all its data goes through one object, `DataAdapter`; on the intranet, `LiveAdapter` loads a snapshot, shows each change at once and sends it to the Functions, which apply the same rules again and decide. Much carries over: the rules, the append-only event log, the screens. Some does not fit the six-app design: it writes into BD's ledger, reads BD's own lists directly, issues document numbers in the page, and names people by first name in code.

**Steps.**

1. Open the change set in `~/Desktop/accounts-review`, outside every repository.
2. Read `PR_NOTE_for_Pranav.md` in full.
3. Match the files to their roles: `app/accounts/index.html` (3,062 lines, the built page), `api/src/functions/accounts.js` (229, the routes), `api/src/lib/accounts-rules.js` (372, pure rules), `api/src/lib/accounts-store.js` (314, Graph reads and writes), `provisioning/schema-accounts.js` (106, five lists), `api/test/accounts.test.js` (75, 31 checks).
4. Read `schema-accounts.js`: `AccountsRecords` (one generic list, the record as JSON, with filter columns lifted out), `AccountsEvents` (append only), `AccountsPeople`, `AccountsReference`, `AccountsOutbox`.
5. Read `accounts-rules.js` by function: the three-person rule, sign-offs, the maker fixed, stale versions, temporary P-Codes, reasons, rupees to paise. These carry over.
6. Read `accounts-store.js`: batches of twenty per call and the retry on 429.
7. Read the six routes in the note's Table 2. Mark each: `snapshot` stays, scoped to capacities and paged; `save`, `event`, `ref` and `notify` stay; `ledger-invoice` goes, because it writes on BD's site, and Accounts' own share lists replace it.
8. Run the draft's tests: `node api/test/accounts.test.js` in the change set: 31 checks pass.
9. Find the people list with first names (`AccountsPeople`, `PersonToken`): replaced by capacities in `ModuleAccess`.
10. Find where document numbers are made in the page from the snapshot's counters: moved to the server's `Sequences`.
11. The page is built by `build_html.py`, which is not in the set (README item 18). Only source is committed, so the CSO's source is needed before P4.1.
12. In your notebook, keep, change, drop, for every part.

**Check.** You can say which parts carry over, which change and why, and what is still needed from the CSO.

**Gotcha.** A built file is not source. Editing it by hand is lost the next time it is built, and nobody can read the change.

**Note to Memory.** Your keep, change, drop table in short.

---

## Lesson 35, Accounts foundations: source, lists, numbers, capacities (P4.1 to P4.3)

_23 March to 2 April 2027._

**Know first.** Lessons 13 to 17 (the same foundation, now for Accounts); Lesson 34.

**Why.** Accounts gets the foundation the Intranet got: its own repository, apps (production and development), registration, sites and grants. Only source is committed. Numbers are issued on the server from `Sequences` with an ETag, so two people saving at once never share one. People act through **capacities** (Requester, Maker, Checker, Approver, Admin, ViewerMgmt, AccountOwner) in `ModuleAccess`, with cover as a dated row; the account owner is the team head named in `ShareHandovers`, whose scope confirmation shows no amounts.

**Steps.**

1. P4.1: `perfact-accounts` as in Lesson 16; `swa-pg-accounts` and `swa-pg-accounts-dev` as in Lesson 13; `Perfact Accounts` as in Lesson 14, with its Exchange assignment; `accounts-dev` and `accounts-prod` with grants as in Lesson 15.
2. The CSO's source in `web/` (shell and screen modules); the demo screens and the business-date override kept out of production. `check-repo.sh` passes.
3. P4.2: the assistant drafts `schema/` (`AccountsRecords`, `AccountsEvents`, `AccountsReference`, `AccountsOutbox`, `Settings`, `Sequences`, `ShareInvoiceStatus`, `ShareReceivables`). `provision.js` on development, then production. `grants.js` for reads on BD's share lists.
4. P4.3: numbers from `Sequences`, with a test firing two saves at once.
5. Capacities in `ModuleAccess` for the Accounts team on development (made-up people), and the account owner's view without amounts.
6. Push `dev`; the page loads on `swa-pg-accounts-dev`.

**Check.** P4.1 to P4.3's Verify lines: no built bundle in the repository; the page loads on development; two simultaneous saves never share a number; a team head confirming scope sees no amount.

**Gotcha.** A rule that lives only in the page can be skipped by calling the API directly. Every rule of the draft is made again on the server.

**Note to Memory.** Accounts' identities, sites and grants; the capacities.

### Quiz 17

1. Which parts of the CSO's draft carry over unchanged?
2. Why does the `ledger-invoice` route not come across?
3. Why must the CSO's source, not the built page, be committed?
4. Why are document numbers issued by the server rather than the page?
5. What does a team head see when confirming an invoice's scope, and why?

---

## Lesson 36, the workflow on the server (P4.4)

_5 to 9 April 2027._

**Know first.** State machines (Walkthrough.md, section 2.2); Lesson 20.

**Why.** An invoice or a spend approval moves through statuses (draft, submitted, checked, approved, and the returns and rejections). A **state machine** is the list of statuses and the moves allowed from each, kept on the server. Four different people act as requester, maker, checker and approver; authority depends on the amount; Reject, Return, Cancel and Override need a reason; the events log is written only by the server and never changed.

**Steps.**

1. Draw the state machine for an invoice: each status, each allowed move, who may make it.
2. The assistant drafts tests for each rule first: a move not allowed, the same person in two parts, an amount above someone's authority, a missing reason, a forged approval, a page claiming to be an import. Read them; they fail.
3. The assistant drafts the workflow code. Read it beside your drawing; the tests pass.
4. The snapshot route scoped to the person's capacities and paged; bank account numbers masked.
5. Push `dev`; try a forged approval from the browser's console on development: refused.

**Check.** P4.4's Verify line: rule tests for each; a forged approval refused.

**Gotcha.** The import flag tells the server a record came from Tally. Never trust it from the page: a person could set it to skip the workflow.

**Note to Memory.** Your state machine table.

---

## Lesson 37, notices, mapping, the bill request queue, publishing status (P4.5 to P4.8)

_12 to 16 April 2027._

**Know first.** Tier 6, items 3 and 4; Lesson 33.

**Why.** A notice recorded as queued is not a notice sent; the outbox records each and the daily job resends failures. Mapping turns what BD publishes into what Accounts needs: payment terms in days, the billing registration, the client's order number. The bill request queue, "Achieved, not yet billed", is computed from what Projects will publish, one request per milestone; until Projects is live, makers raise requests by hand from TF07 and TF22 notices. Accounts then publishes one row per milestone per invoice: `ShareInvoiceStatus` without amounts, for BD, Projects and MIS; `ShareReceivables` with amounts, for BD and MIS only.

**Steps.**

1. P4.5: the outbox and the daily `outbox` job. On development, make a notice fail (a bad address) and watch the next run send it once.
2. P4.6: mapping from `ShareCommercials`, `ShareWorkOrders` and `ShareProjects`; due dates and ageing checked on made-up data.
3. P4.7: the queue with one request per achieved milestone, carrying its `WorkOrderID`. A second run creates none; a Cancelled P-Code creates none.
4. P4.8: after an invoice or receipt is approved, the two share lists are written, keyed on milestone and invoice number. BD's `lib/reconcile.js` compares BD's ledger with them.
5. `npm test`; push `dev`.

**Check.** P4.5 to P4.8's Verify lines.

**Gotcha.** One invoice can cover two milestones, and one milestone can be billed in parts. Hence one share row per milestone per invoice, never one per invoice.

**Note to Memory.** Why one invoice can need two share rows.

### Quiz 18

1. What is a state machine, in one sentence?
2. Why must the approver differ from the maker and the checker?
3. What does idempotent mean, with an example from bill requests?
4. A notice shows Queued for a day. Where do you look?
5. Which Accounts share list carries amounts, and who may read it?

---

## Lesson 38, imports, tests and access (P4.9 to P4.11)

_19 to 23 April 2027._

**Know first.** Lesson 27 (slices within 45 seconds).

**Why.** Tally exports are loaded in batches of 20, inside the 45-second limit. A file's **hash**, a fingerprint of its bytes, refuses the same file twice. Differences from Tally become exceptions for a named owner, never silent overwrites. The draft's 31 checks become tests, with transitions, authority, numbering, scoping, money visibility and share list columns, and run before every publish. "Assignment required" on `Perfact Accounts` means Microsoft's sign-in itself stops anyone not assigned, before the app's own checks.

**Steps.**

1. P4.9: the import with the hash, mapping profile and import log; one company's export loaded on development; the same file again refused.
2. P4.10: the full test suite in the workflow.
3. P4.11: Entra, Enterprise applications, `Perfact Accounts`, Properties: Assignment required, Yes. Users and groups: add the Accounts team, the CSO, the COO and the team heads, one by one. Their `ModuleAccess` rows on production.
4. An unassigned account tries to sign in: Microsoft refuses it.

**Check.** P4.9 to P4.11's Verify lines.

**Gotcha.** Global administrators are let through "Assignment required", so test it with an ordinary account, never your own.

**Note to Memory.** Who is assigned, and the date.

---

## Lesson 39, pilot, parallel run, go-live (P4.12 to P4.14)

_3 to 28 May 2027._

**Know first.** Lessons 22 and 31.

**Why.** A **pilot** proves the workflow with real people on one company. A **parallel run** proves the figures: two weeks of the old way and the new side by side, each difference explained. After go-live, BD stops writing invoice and payment columns, keeping them as history, and closure reads receivables from Accounts. Nothing is merged to `perfact-accounts` in the last three working days of a month or during the March close.

**Steps.**

1. By 23 April the build is complete. Attach `accounts.perfactgroup.in` as in Lesson 31.
2. Pilot, 3 to 7 May, open only to those assigned: one company's Tally exports, one spend approval and one invoice end to end. The Accounts team signs it off.
3. All companies loaded. Parallel run 10 to 21 May: each day, compare with Tally; explain every difference to the Accounts team and the CSO.
4. Week of 24 May: live. BD stops writing the five invoice and payment columns (P4.14); test that no BD route writes them.
5. The quiet periods in the calendar: the last three working days of every month, and the March close.

**Check.** P4.12 to P4.14's Verify lines.

**Gotcha.** A difference explained "later" during a parallel run is a difference not explained. Each one is settled the day it appears.

**Note to Memory.** The go-live date; the quiet periods.

### Quiz 19

1. What does a hash do in the import?
2. Why is "Assignment required" tested with an ordinary account?
3. What does a pilot prove, and what does a parallel run prove?
4. Tally and Accounts disagree on an invoice. What happens?
5. When may nothing be merged to `perfact-accounts`, and why?

---

## Answers, Quizzes 16 to 19

**Quiz 16.** (1) A `WorkOrders` row `PE27nnnn-W02` of kind Additional, its milestones totalling 100 per cent, and its ledger rows. (2) Accounts raises bills against orders and quotes the client's order number, so the model must exist first. (3) A dry run to read what it will do, the real run, then a dry run proving there is nothing left. (4) A successful save; the share row is right after the next nightly run, or at once on the project's next write. (5) `ShareCommercials`, `ShareWorkOrders` and, from Accounts, `ShareReceivables`; only BD, Accounts and MIS. (6) Only provisioning creates lists, so `write` is enough; the permission is deleted and created again, because changing the role in place does not work.

**Quiz 17.** (1) The rules in `accounts-rules.js`, the append-only events, the screens, the batching. (2) It writes on BD's site, and each app writes only its own; Accounts' share lists replace it. (3) Changes must be readable and repeatable; a hand edit to a built file is lost at the next build. (4) Two people saving at once would take the same number from the page; the server's ETag stops that. (5) The scope without amounts, because team heads are kept from money.

**Quiz 18.** (1) A list of statuses with the moves allowed from each. (2) Different people must each agree, so no one raises and approves their own payment or invoice. (3) Running it twice has the effect of once: a second run creates no second bill request for the same milestone. (4) `AccountsOutbox` and the `outbox` job's run. (5) `ShareReceivables`; BD and MIS.

**Quiz 19.** (1) Fingerprints the file, so the same file loaded twice is refused. (2) Global administrators are let through, so your own account proves nothing. (3) A pilot proves the workflow with real people; a parallel run proves the figures against the old way. (4) Tally's figure is stored and the difference becomes an exception for a named owner. (5) The last three working days of a month and during the March close, when the Accounts team cannot absorb a fault.
