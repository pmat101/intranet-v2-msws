# Walkthrough, part 8: Projects and MIS (Lessons 56 to 63)

| Control        | Value                     |
| -------------- | ------------------------- |
| Document       | PG/INT/IT-WLK-001, part 8 |
| Revision       | v3.1, 21-Nov-26           |
| Owner          | IT                        |
| Approver       | IT Head                   |
| Classification | INTERNAL                  |

Phases P7 (October 2027 to February 2028) and P8 (March to May 2028), indicative, re-planned in July 2027. Projects is the COO's project desk, built from the P13 package in `perfact-projects`; MIS is management's view across every app's share lists, in `perfact-mis`. Each starts with the foundation of Lessons 13 to 16 for its own app, registration and sites.

---

## Lesson 56, the P13 package

_Reading only; about 5 hours._

**Know first.** Tier 8, item 2; Lesson 9 (P-Codes); Lesson 33 (share lists).

**Why.** P13 is how delivery teams track every live EIA project today: a Monday update per project, a second person's verification, regulatory follow-up, scope and out-of-scope studies, and billing triggers, kept in Word team files and an Excel backend. The COO's package of September 2026 specifies it in detail and includes a working model of the screens. Its Part G proposes an Azure SQL database; our design keeps the six-app pattern instead (SharePoint lists, share lists, no money in Projects), so we take its rules and screens, not its database.

**Steps.**

1. Unzip `P13_app_R1_1_.zip` into `~/Desktop/p13-review`, outside every repository. Six files: the Project Desk Guide and the App Ideas deck, the Technical Context, the June handover document, the Backend Master workbook and the working model.
2. Read the Project Desk Guide deck: the Monday cycle as the COO describes it.
3. Read the Technical Context, Parts A and B: who uses P13, the delivery teams and their colours, and the vocabularies. Mark **B1, the two-ID rule**: the P-Code and the PARIVESH proposal number are different things and never stand in for each other.
4. Part C: the workbook's eight sheets (`PROJECT_REGISTER` with 42 columns, `BD3_FORM`, `SCOPE_BRIEF`, `BILLING_TRACKER`, `LIAISON_TRACKER`, `OOS_STUDIES`, `MIS_DASHBOARD`, `FLAT_EXPORT`). Open `P13_Backend_Master.xlsx` beside it.
5. Part E: the nine business rules (the Monday cadence, the two-ID rule, out-of-scope flagging, the MoEFCC requirement for EC-stage projects, the liaison threshold, verification, the BD3 trigger, dates, Indian numbering). Write each in one line.
6. Part D: the Word team file's seven sections. This becomes the team pack export (P7.9).
7. Open `P13_Project_Desk_Working_Model.html` in the browser and walk through every screen.
8. Part G: the proposed SQL tables. Map each to our lists in BackendSchema.md section 6, and mark what our design leaves out of Projects (fees, amounts, invoices).
9. Part J: the open items as of September 2026. Check each against README.
10. In your notebook: what Projects takes from P13, what it gets from other apps' share lists, and what it publishes.

**Check.** You can explain the Monday cycle, the two-ID rule and how Projects gets milestones without any amounts.

**Gotcha.** The P13 billing tracker holds amounts. Projects holds none: it shows billing status from Accounts' `ShareInvoiceStatus`, without amounts.

**Note to Memory.** The nine rules in short; your map of P13 sheets to our lists.

---

## Lesson 57, the owner's answers, the lists and the intake queue (P7.1 to P7.3)

**Know first.** Lesson 56; Lessons 13 to 16 for the new app.

**Why.** Projects is built only after the COO settles its open rules (README 2, 3, 5, 6, 37, 38). Its lists hold no money, and a test proves it. Work arrives as a **queue**: every handed-over project in BD's `ShareHandovers` without a delivery record waits under "Handed over, not yet taken up". Opening that page writes nothing; the Admin Head's Take up action, or the nightly job, creates the record once.

**Steps.**

1. P7.1: the COO's answers recorded in README and `Memory.md`.
2. `perfact-projects` with its apps, registration and sites, as in Lessons 13 to 16.
3. P7.2: the schema; a test that no column holds a fee, amount, invoice or receipt; `provision.js`; `grants.js` for its reads.
4. P7.3: the queue page and the Take up action, with tests: opening the page creates nothing; each project is taken up once; Cancelled projects are left out.

**Check.** P7.1 to P7.3's Verify lines.

**Gotcha.** A page that creates a record when opened creates duplicates when two people open it. Reads never write.

**Note to Memory.** The COO's answers in short; how the queue works.

### Quiz 28

1. What is the two-ID rule, and why does it matter?
2. Which part of the P13 package does our design not adopt, and why?
3. Why does opening the intake page never create a record?
4. What does Projects show about billing, and from where?

---

## Lesson 58, import and pilot (P7.4, P7.5)

**Know first.** Lessons 32 and 47 (migration practice).

**Why.** The P13 Excel backend, and the Ocean team's interim list if still used (README 38), load into Projects with the working model's checks: P-Code form, duplicates, a PARIVESH number never taken for a P-Code, known team, stage and status. Projects in delivery that BD does not hold go into BD first, with their milestones, and their invoice history into Accounts, so every achieved milestone has a milestone ID. Then a pilot with one team on production.

**Steps.**

1. The checks tested on made-up rows first.
2. Missing BD projects loaded into BD (Lesson 47's script); their history into Accounts.
3. The real rows into `projects-prod`, dry run first; every imported project's milestones appear in `ShareMilestones`.
4. `projects.perfactgroup.in` attached; the Reservoir team only, on production.
5. The Admin Head confirms the register.

**Check.** P7.4 and P7.5's Verify lines.

**Gotcha.** A row the checks reject goes back to its owner with the reason; it is never corrected silently.

**Note to Memory.** Counts loaded; rows sent back and why.

---

## Lesson 59, Monday update, verification, scope and out-of-scope flags (P7.6, P7.7)

**Know first.** Lesson 56, step 5; Lesson 27.

**Why.** Each Monday every project gets one update by noon; a reminder goes at 09:00 IST from admin@, once. A second person verifies, and a project cannot be marked verified while a correction is open. Studies outside scope are flagged in Projects as `ShareOosFlags` and decided in BD (Lesson 44); an agreed one returns as an Additional work order with its milestones, and no fee.

**Steps.**

1. The Monday update and its tests; the reminder job at 09:00 IST (`30 3 * * 1`); a second run sends nothing.
2. The verification desk and corrections, with the blocking rule tested.
3. Scope brief, liaison and regulatory milestones.
4. Out-of-scope flags as a share list; a flagged study decided in BD on development appears back in Projects as an Additional order.

**Check.** P7.6 and P7.7's Verify lines.

**Gotcha.** Working days, not calendar days, for every Projects clock, from the `Holidays` list (README 19).

**Note to Memory.** The reminder time in IST and UTC; the verification rule.

### Quiz 29

1. Why do the import's checks send a bad row back rather than correcting it?
2. Why are missing projects loaded into BD before Projects?
3. Write the GitHub schedule for Mondays at 09:00 IST.
4. How does an out-of-scope study travel from Projects to BD and back?

---

## Lesson 60, milestone achieved and the team pack (P7.8, P7.9)

**Know first.** Lessons 33 and 37.

**Why.** "Milestone achieved", with its proof, is the bridge from delivery to billing. Projects records one per milestone and publishes it as `ShareMilestonesAchieved`; Accounts' queue turns each into a bill request (Lesson 37). Projects shows billing status from Accounts without amounts. The team pack export replaces the Word team files, in the COO's format.

**Steps.**

1. `MilestoneAchievements` with its test: a second achievement for one milestone is refused; no amount in any answer.
2. Publishing to `ShareMilestonesAchieved`; Accounts' queue on development shows the request with the proof link.
3. The team pack export; the COO accepts a sample.

**Check.** P7.8 and P7.9's Verify lines.

**Gotcha.** Proof is a link to a document in Projects' own library. A link to a personal OneDrive breaks when that person leaves.

**Note to Memory.** The date milestone achieved went live; TF07 and TF22 can now retire.

---

## Lesson 61, parallel running and retirement (P7.10)

**Know first.** Lesson 39.

**Why.** Four weeks of P13 and Projects side by side, each difference explained, then the Word team files, the P13 Excel backend and the interim TF07 and TF22 forms retire.

**Steps.**

1. All teams loaded.
2. Four weeks of parallel running; differences settled each week with the Admin Heads.
3. Retire the Word team files, the Excel backend (kept read-only), TF07 and TF22.

**Check.** P7.10's Verify line: four weeks with matching figures.

**Gotcha.** A team that keeps updating the Word file during the parallel run but not Projects makes the comparison meaningless. Each week, both or neither.

**Note to Memory.** The retirement date of each.

### Quiz 30

1. Why is "milestone achieved" the bridge between Projects and Accounts?
2. What stops a milestone being achieved twice?
3. What retires at the end of P7, and what must be true first?

---

## Lesson 62, MIS: lists, access and live views (P8.1 to P8.3)

**Know first.** Lesson 33; Lesson 38, step 3 (assignment required).

**Why.** MIS reads ten share lists and the directory, and writes only its own monthly snapshots; it keeps no live copy of other apps' data. Totals are computed in its Functions and held five minutes; each view shows "as of" the oldest publish time it used. "Assignment required" limits it to the Chairman, CEO, COO, CSO and IT Head. It sends no mail.

**Steps.**

1. `perfact-mis` with its app, registration and sites; `MisSnapshots` and `Settings`; the grants of P8.1; `grants.js --dry-run` finds nothing.
2. Assignment required on `Perfact MIS`, with the five people assigned; `mis.perfactgroup.in` attached.
3. The views: portfolio and pipeline first, then delivery and money; A4 print; Excel download.
4. Figures compared with the BD board and Accounts' registers; management reviews a week from the app.

**Check.** P8.1 to P8.3's Verify lines.

**Gotcha.** A total computed in the browser from rows sent to it sends every row; totals are computed on the server.

**Note to Memory.** Who is assigned; the views and their sources.

---

## Lesson 63, snapshots, the read model and wrap-up (P8.4 to P8.6)

**Know first.** Lesson 27.

**Why.** Trends need last month's figures, which the share lists no longer hold, so a monthly snapshot on the 1st keeps a frozen copy, catching up a missed month. A stored **read model** (totals saved in advance) is added only if a view takes over ten seconds. Then the handbook chapter and the review status of every document, so a successor finds everything.

**Steps.**

1. The snapshot job on the 1st, keyed on month and kind; two runs leave one row.
2. Trend views from the snapshots.
3. Time each view; a read model only where one is over ten seconds.
4. The handbook chapter; README's review status updated for every document.

**Check.** P8.4 to P8.6's Verify lines.

**Gotcha.** A snapshot taken before the month's figures are final freezes wrong numbers. Money views are checked after the March 2028 close.

**Note to Memory.** The handbook's location; the project's close.

### Quiz 31

1. Why does MIS keep no live copy of other apps' data?
2. Why are totals computed on the server?
3. A view is slow. What are the two remedies, in order?
4. What makes a monthly snapshot safe to run twice?

---

## Answers, Quizzes 28 to 31

**Quiz 28.** (1) The P-Code and the PARIVESH proposal number are different identifiers and never stand in for each other; confusing them sends work to the wrong project. (2) The Azure SQL database of Part G; our design keeps each app's data in its own SharePoint site, shares through share lists and keeps money out of Projects. (3) Reads must be safe to repeat; two people opening the page would otherwise create two records. (4) Billing status without amounts, from Accounts' `ShareInvoiceStatus`.

**Quiz 29.** (1) Correcting it would be making the owner's decision for them. (2) So every achieved milestone has a milestone ID that Accounts can bill. (3) `30 3 * * 1`. (4) Flagged in Projects as `ShareOosFlags`; decided in BD; an agreed study returns as an Additional work order with its milestones in `ShareMilestones`.

**Quiz 30.** (1) Accounts turns each published achievement into a bill request, with its proof. (2) One achievement per milestone ID, refused a second time by the server. (3) The Word team files, the P13 Excel backend and the interim TF07 and TF22 forms; four weeks of matching figures first.

**Quiz 31.** (1) A second store drifts from the owners' data and gives management two versions of the truth. (2) Otherwise every row is sent to the browser, money included. (3) First a five-minute cache in the Function; then, only if still slow, a stored read model. (4) It is keyed on month and kind, so a second run finds the row already there.
