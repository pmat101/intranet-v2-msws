# PRD.md, Perfact Intranet

| Control        | Value                                                                                                                                                                                                                                                              |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Document       | PG/INT/IT-PRD-001                                                                                                                                                                                                                                                  |
| Revision       | v3.0, 20-Nov-26. Supersedes v2.1 of 04-Nov-26                                                                                                                                                                                                                      |
| Owner          | IT                                                                                                                                                                                                                                                                 |
| Approver       | IT Head; COO for scope                                                                                                                                                                                                                                             |
| Basis          | Decisions of 03-Nov-26, 04-Nov-26 and 20-Nov-26; BD feature list for management of 05-Nov-26; P13 Project Desk package (September 2026); Accounts draft (13-Oct-26); Admin asset draft (28-Oct-26); the COO's New Joiner Exam (November 2026); design language 2.1 |
| Classification | INTERNAL                                                                                                                                                                                                                                                           |

**Changes from v2.1.** Following the IT Head's decisions of 20 November 2026 and the council's review of the same day. The order of work is now the New Joiner Exam and Assets (the Admin dashboard), then Accounts, then BD's further work, then the rest of the Intranet with the forms, Projects and MIS (section 6, Phases.md). BD's further work grows by the features agreed in principle on 5 November 2026: several work orders under one P-Code, recurring work with renewal alerts, client follow-ups, stalled-proposal alerts, a management dashboard with won-lost by team, and billed and unbilled by team from Accounts (section 6.2). Each app has its own private repository and publishes automatically when its main branch changes (section 9). Separate apps limit the harm of one app's fault but are not a backup, so nightly backups of every app are added (section 7, point 12). The Apps Script switch-off moves to January 2028, subject to the COO.

**Changes from v2.0.** The COO's New Joiner Exam becomes the Intranet's first module and the first thing built (section 6.1.1), so the Intranet app starts in November 2026 rather than after the BD freeze. The order of work after it is BD, Assets, Accounts, the rest of the Intranet with the forms, Projects and MIS, and the dates move with it (Phases.md); the Apps Script switch-off moves from 1 May 2027 to 1 November 2027, subject to the COO (README). TF07 and TF22 are rebuilt as interim forms, since Projects now follows the forms.

**Changes from v1.0.** Version 1.0 described one portal with sections on one Static Web App and one SharePoint site, as planned on 26 October 2026. On 3 November 2026 management decided on separate apps. The intranet is now six apps, each at its own address with its own site: the Intranet (the umbrella, with the homepage, the app launcher, the forms and the directory), BD, Projects, Accounts, Assets (the Admin dashboard, called Inventory in v1.0) and MIS, which becomes an app for top management and shows money. Apps share data only through published share lists, and a handover between apps becomes a queue in the receiving app. Out-of-scope decisions move into BD, BD gains a Cancelled status, and the IT Head owns and approves every app in place of the CSO's sign-off.

## 1. Context

Perfact Group has about 120 staff in four offices and moved from Google Workspace to Microsoft 365 in 2026. The old intranet is a Google Apps Script web app with 87 form pages writing to one Google Sheet: 50 work end to end and 37 cannot submit. The forms accept anonymous submissions, route mail by hard-coded addresses and keep approvals only in email.

The BD Pipeline App has run in production since 15 September 2026 and replaces the BD forms; a homepage and a forms directory exist as drafts inside it. Further work starts from drafts: the COO's P13 Project Desk (September 2026), the CSO's Accounts tracker (13 October 2026) and the Admin team's asset register (28 October 2026), with the remaining forms to migrate. Management wants the relay visible end to end: BD wins, EIA delivers, the laboratory reports and Accounts bills.

On 26 October 2026 IT planned one portal with sections. On 3 November 2026 management decided instead on separate sites for BD, Accounts, Projects (P13), the main Intranet portal, the Admin dashboard and the MIS dashboard, with every database separate and any app able to read another app's data when required. A review covering architecture, security, delivery and data agreed the design that day, and the IT Head accepted it.

## 2. Problem

The same project facts are typed into Zoho, Apps Script sheets, Word team files, the P13 Excel backend, Tally and personal spreadsheets, and passed on by WhatsApp. No single record of a project exists, so figures differ between teams and reviews argue about the data rather than the project. Forms do not know who submitted them, approvals cannot be traced, and mail lists drift because addresses are hard-coded. Work passed from one team to the next, such as a handover or a milestone ready for billing, has no visible state between sending and taking up.

## 3. Goals

1. One Microsoft sign-in and one look across six apps, each at its own address and all reached from the Intranet.
2. One record per project, keyed on the P-Code, entered once in the app that owns it.
3. Each team adds its part of the relay in its own app and never retypes; work handed on waits in a visible queue.
4. Top management sees pipeline, delivery and money per P-Code in MIS without asking anyone.
5. Every submission and every change to a submitted record is attributed from the sign-in and logged.
6. The Apps Script intranet is switched off in January 2028.
7. Money and personal data reach only the roles that need them, enforced by where data is kept and by the server, never by hiding parts of a page.
8. No cost beyond licences and subscriptions already paid.

## 4. Non-goals

1. The books of account. Tally Cloud remains the books; Accounts loads figures from Tally and never posts to it.
2. Payroll and HR records, which stay in greytHR.
3. A document management system; files stay in SharePoint libraries.
4. Access for clients or anyone outside perfactgroup.in.
5. Paid licences such as Power BI or Power Apps premium.
6. AI features, until the provider decision.
7. Rebuilding all 87 legacy forms one for one.
8. Two-way synchronisation with Excel.
9. App-to-app calls for data, or copies of another app's data beyond its share lists and MIS snapshots.
10. RESTRICTED data: salaries, appraisals, site coordinates, pre-public tender figures.

## 5. Users and roles

**Main roles.** Each person has one main role in `UsersRoles`; a person with no row is **Staff**.

| Role                     | Who                             | Apps opened                                                                                                   |
| ------------------------ | ------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Staff                    | Anyone without a row            | Intranet; own items in Assets                                                                                 |
| BD                       | Business development executives | Intranet, BD                                                                                                  |
| TeamHead                 | Head of a delivery team         | Intranet, BD (own projects, no amounts), Projects                                                             |
| EIACoordinator, Delivery | Delivery team members           | Intranet, Projects (own team)                                                                                 |
| CSuiteOfficer            | C-suite officer on a project    | Intranet, Projects                                                                                            |
| LU, TechLead             | Land use and technical leads    | Intranet; the BD qualification form from a link                                                               |
| Accounts                 | Accounts team                   | Intranet, BD (billing start, closure); Accounts by capacity                                                   |
| Admin                    | IT team                         | Intranet, BD (admin edits), Projects, Assets (all items); directory admin through the DirectoryAdmin capacity |
| MIS                      | MIS staff                       | Intranet, BD (views and the management dashboard)                                                             |
| CSO, COO                 | Management                      | Every app; Accounts and MIS through their capacity rows                                                       |

Every role also sees its own items in Assets. BD and Accounts see delivery status in their own apps, from what Projects publishes.

**App access and capacities.** `ModuleAccess` holds one row per person per app or capacity, adding an app or a capacity without changing the main role. Each app admits only the main roles and `ModuleAccess` rows that name it.

| App      | Capacities                                                           | Grants                                                                                                                                                               |
| -------- | -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Intranet | DirectoryAdmin, ExamAdmin                                            | DirectoryAdmin: changing roles, app access and capacities, held by IT only. ExamAdmin: assigning the induction exam, reading results and printing papers, held by HR |
| Accounts | Requester, Maker, Checker, Approver, Admin, ViewerMgmt, AccountOwner | The steps of each Accounts process under the three-person rule; AccountOwner, the project's team head, confirms scope and sees no amounts                            |
| Projects | AdminHead, GeneralCoordinator, FAE                                   | Team register upkeep, verification of project identity, study assignments                                                                                            |
| Assets   | InventoryEditor                                                      | Adding and changing items and their history                                                                                                                          |
| MIS      | Viewer                                                               | Opening MIS                                                                                                                                                          |

Top management (Chairman, CEO, COO, CSO) and the IT Head hold the MIS Viewer row. Accounts and MIS also need each person assigned in Microsoft Entra; anyone else is stopped at sign-in.

**Money visibility.** Contract values, milestone amounts, invoices, receipts, out-of-scope fees and payables reach only BD, Accounts (by capacity), Admin, MIS, the CSO, the COO and top management. Team heads, EIA Coordinators, FAEs, the General Coordinator and delivery roles see milestone names, percentages, timelines and status, never amounts. Whether Admin Heads may see billing for their own team's projects is open (README.md); until decided they see none.

| Data                                                                                                    | Kept in                | Seen by                                                                                   |
| ------------------------------------------------------------------------------------------------------- | ---------------------- | ----------------------------------------------------------------------------------------- |
| Commercials, work order values, client tax numbers, planned milestone amounts, agreed out-of-scope fees | BD                     | BD roles allowed money; Accounts and MIS through `ShareCommercials` and `ShareWorkOrders` |
| Invoice and receipt amounts, outstanding                                                                | Accounts               | Accounts capacities, CSO, COO; BD and MIS through `ShareReceivables`                      |
| Payables, vendors, bank details, payment runs, facilities, audit findings                               | Accounts, never shared | Accounts capacities, CSO, COO                                                             |

Money is kept only on the BD and Accounts sites, in lists only BD, Accounts and MIS may read, and each server shapes its responses to the caller. Projects and the Intranet hold no money.

## 6. The six apps

| App      | Address                  | What it is                                                            | Phase                                 |
| -------- | ------------------------ | --------------------------------------------------------------------- | ------------------------------------- |
| Intranet | intranet.perfactgroup.in | Induction exam, homepage, launcher, forms, people and roles directory | Directory F; exam PE; P3; forms P6    |
| BD       | bd.perfactgroup.in       | The BD Pipeline App, eight stages from lead to closure                | Live; P0a, P0b; work orders in P4; P2 |
| Projects | projects.perfactgroup.in | The COO's P13 Project Desk                                            | P7                                    |
| Accounts | accounts.perfactgroup.in | Tracker beside Tally Cloud                                            | P4                                    |
| Assets   | assets.perfactgroup.in   | The Admin dashboard: asset register                                   | P5                                    |
| MIS      | mis.perfactgroup.in      | Pipeline, delivery and money for management                           | P8                                    |

### 6.1 Intranet

1. **Homepage** with the person's name and photo, and one search across forms, resources, people and, for roles that may see them, projects.
2. **Launcher.** A tile for each app the person may open, and nothing else; the same list forms the Apps menu in every app.
3. **My work.** Form approvals and returned submissions, the person's open BD projects, and a link to each app's own list of work.
4. **People and roles directory**, and **directory admin** for Admin: main role, team, app access and capacities, and deactivating a leaver once, which reaches every app within five minutes. Teams, vocabularies and holidays are kept here as data.
5. **Forms directory** of live forms only, grouped by function, with search; forms not yet migrated link to the old form until their batch moves.
6. **Form runner** that renders a migrated form from its definition, validates it in browser and server, and records the author from sign-in. Mail goes by role alias; people are chosen from the directory.
7. **My submissions** for each person, and a register per form for its owner.
8. **Retirements.** Forms replaced by apps are retired, not rebuilt: BD forms by BD, ACC01 to ACC03 by Accounts. TF07 and TF22 are rebuilt as interim forms on the form runner, because Projects follows the forms, and retire when milestone achieved is live in Projects. Forms unused for 12 months are retired after their owner confirms.
9. **Content pages:** technical guidelines, EIA resources, the accreditation hub.
10. **Induction exam** (section 6.1.1), the first module built.

### 6.1.1 The induction exam

Every new joiner sits the COO's New Joiner Exam at the end of the first week, and again for probation confirmation. The questions, the ten papers and the screens come from the COO's package of November 2026; what changes is where the trusted work is done.

1. **Bank and papers.** A bank of 240 questions on the chapters of the New Joiner Guide, from which ten papers of 18 questions are built (3 easy, 6 moderate, 6 hard, 3 very hard), using 180 of them. HR keeps the master bank and the answer key; IT loads the bank into the Intranet site with a script, and it changes only by a new load.
2. **Assignment.** HR assigns the exam to a joiner by email, with name, team and purpose (end of week 1, or probation confirmation). The server picks a paper the person has never sat, or HR names one they have not sat. One open sitting per person.
3. **Sitting.** The joiner signs in with their Microsoft account; name and email come from the sign-in, never from typing. The paper arrives without answers, questions and options in an order the server set for that sitting. Each answer is saved on the server as it is chosen, so a refresh or another device resumes the sitting. The timer counts down to a deadline the server set at the start (40 minutes); answers after it are refused.
4. **Marking.** Only the server marks, on submit or when HR closes a sitting whose time ran out. The joiner sees the result, the score by level and the chapters to revise, never the correct answers. The pass mark (14 of 18) and the time allowed are settings.
5. **HR.** The ExamAdmin capacity assigns sittings, reads the register and each result, cancels a sitting that failed for a technical reason, closes a sitting whose time ran out, assigns a retake on a different paper, and prints a paper with its key. HR is mailed each result from support@perfactgroup.in.
6. **What never happens.** The correct answers never reach a joiner's browser; a score is never accepted from the browser; the bank, the key and the results are never in the repository or any hosted folder.

### 6.2 BD

As built: eight derived stages, approvals, the quote ladder, commercials with margin and velocity gates, billing start, handover with billing milestones, closure, lost and reopen, documents and the four-tab dashboard; the delivery teams Canal, Delta and Estuary were added on 19 November 2026. To come:

1. **Safety (P0a, by 4 December 2026).** Amounts kept from team heads in the server's responses; documents and group search limited by role; long links accepted; the legacy page that can issue duplicate P-Codes stopped; a personal address removed from a mail.
2. **Safety (P0b, January 2027).** Filter values escaped and long lists read in full; half-written records completed on a repeat; placeholder references refused; one team list, with "delivery team" in place of "delivery pool".
3. **Work orders (P4, by 19 March 2027, before Accounts).** A P-Code holds one or more work orders: the original, additional studies, later orders and renewals. Each has its own client order number, date, value, payment terms and billing milestones, and starts its own billing. Existing projects keep their one order. Share lists `ShareProjects`, `ShareHandovers`, `ShareMilestones`, `ShareCommercials` and `ShareWorkOrders` are rebuilt after every write and each night.
4. BD onto the shared code and the Intranet's directory, at bd.perfactgroup.in (P2).
5. **Project page.** Every form's data on one page; Admin may edit a submitted record except the P-Code and other identity fields, each change logged with old value, new value and reason; a change to money re-runs the gates. **Cancelled**, with a reason, for a won project the client withdraws; allowed only after Won and Onboarded, where Lost stays refused.
6. **Management dashboard.** Every ongoing project with stage, days in stage, owner, team and work order date; won-lost by team and period with reasons for losses.
7. **Client follow-ups.** A dated log per client or project of who was contacted, how, what was discussed and the next date, with a daily mail to each owner of follow-ups due.
8. **Stalled proposals.** A project longer in its stage than that stage allows (Negotiation 15 days; other stages as BD decides) is flagged on screen and listed to its owner and the BD head each Monday.
9. **Several work orders on screen.** Add an Additional or FollowOn order from the project page. **Out-of-scope decisions:** studies flagged in Projects arrive in a BD queue; the BD representative records Pending, In Discussion, Agreed or Declined within five working days; Agreed needs the fee and the client's additional order reference and creates an Additional work order. The fee stays in BD and Accounts.
10. **Recurring work.** CTE, CTO, dust audit and compliance orders carry the date their cover ends; renewal alerts go to the project owner and the BD mailbox from a set number of days before it, weekly until the order is quoted, renewed or marked not renewing; Renew creates a new order under the same P-Code that starts new billing.
11. **Billed and unbilled by team** (from 26 July 2027), with work order, invoice and payment dates, from what Accounts publishes; team heads see dates and status without amounts. Milestone status (Planned, Achieved, Invoiced, Paid) comes from Projects and Accounts. Once Accounts is live, BD stops writing invoice details and keeps those it holds as history; closure reads receivables from Accounts.
12. **Historical projects** from Zoho and Apps Script to the COO's scope, with old P-Codes checked against new, loaded last (P2.8).
13. Proposal drafts from BD01A wait until BD agrees a template (README 36).

### 6.3 Projects (the P13 Project Desk)

The Monday cycle, verification, regulatory follow-up and billing triggers for every live EIA project, specified by the P13 package of September 2026 (its technical context document where sources disagree).

1. **Intake.** Each handover BD publishes waits in "Handed over, not yet taken up" until it becomes a delivery register entry with what BD knows: P-Code, client, team, EIA Coordinator, category, baseline season, Expert Appraisal Committee, milestones. The team adds the PARIVESH proposal number, committee, file number, project cost (the proponent's capital cost, not a Perfact fee) and regulatory dates. The P-Code and the PARIVESH proposal number are never swapped or combined.
2. **Admin Head.** A project shows "Awaiting Admin Head" until a named person is set; a placeholder name is refused.
3. **Verification desk.** The General Coordinator verifies identity fields by Wednesday, raises corrections for the Admin Head, and re-verifies after a stage change.
4. **ToR and scope brief.** Within a week of the ToR letter, each study is listed and marked in or out of the original scope.
5. **Out-of-scope flags** go to BD for a decision; one undecided after ten working days appears on the COO's view.
6. **Monday update** by 12:00 (Friday when Monday is a holiday), reviewed by the Admin Head by 14:00. At Risk and Critical need a reason and alert the COO the same day; EC-stage projects need the MoEFCC status and next action.
7. **Liaison tracker**, each agency interaction turning red after 30 days open.
8. **Regulatory milestones** and the committee follow-up list before each meeting.
9. **Milestone achieved** with the date and a link to the proof, taken up by Accounts for billing. Each milestone shows its status without amounts. Replaces TF07 and TF22.
10. **Cancelled projects** are shown as such and leave the queues.
11. **Reminders.** A Monday 09:00 mail to EIA Coordinators of projects not yet updated; missing updates, old liaison items and overdue decisions flagged on screen.
12. **Import** of the P13 Excel backend with validation, and a flat export.
13. Publishes `ShareDelivery`, `ShareMilestonesAchieved` and `ShareOosFlags`; holds no fee, milestone amount, invoice or receipt.

### 6.4 Accounts

A tracker beside Tally Cloud, following the CSO's draft of 13 October 2026. Figures come from Tally or its Excel exports; differences become exceptions, never silent overwrites.

1. **Order to cash.** Achieved milestones wait in "Achieved, not yet billed" and become bill requests, with the planned amount and the client's order number from BD's `ShareWorkOrders`; until Projects is live they are raised by hand. Invoices carry the Tally number and pass maker, checker, the account owner's scope confirmation (the project's team head, who sees no amounts) and approver. Receipts are allocated with client TDS; outstanding is shown by age, with 90-day escalation.
2. **Procure to pay.** Spend approval (ACC03), vendor registration (ACC01), vendor bill within the 48-hour clock (ACC02), payables by obligation class, Tuesday and Friday payment runs.
3. **Facilities** (loans, overdrafts, cards), approved by the CSO, or by the Governing Council for new borrowing.
4. **Tally import** with saved mappings, duplicate-file refusal and an exception list with owners.
5. **Calendar and controls**, audit findings (ACC05), the three-person check report and the audit trail; dashboards and the Monday pack.
6. **Rules on the server.** Numbers issued by the server; the three-person rule, the authority matrix and allowed status changes enforced there; routing to capacities, never first names; notices sent, not just queued.
7. **Shares.** `ShareInvoiceStatus` (no amounts) for BD, Projects and MIS; `ShareReceivables` (amounts) for BD and MIS; one row per milestone per invoice, each naming its work order. Accounts writes nothing in BD.
8. **Timing.** Built while the Accounts team closes March 2027, with no demand on their time until the pilot in May; live in the week of 24 May 2027.

### 6.5 Assets (the Admin dashboard)

Rebuilt from the Admin draft of 28 October 2026 on Microsoft sign-in, the first app after the exam; live in one office from 22 February 2027 and in all by 5 March 2027.

1. Thirty-three categories in seven groups, with fields Admin can change without code.
2. Item codes such as PC/01, never reused, with a QR label in three sizes that opens the item.
3. A dated history per item with attachments; changes recorded automatically.
4. Warranty, service and renewal dates due within 60 days, on the dashboard and in a daily mail to Admin.
5. Excel template import and Excel download; the Admin workbook loaded once at launch, labels printed for one office first.
6. Admin and InventoryEditor edit; the office Admin team works through InventoryEditor. Every member of staff sees the items assigned to them. Cost and vendor are shown only inside Assets, to Admin, the Accounts role, the CSO and the COO.
7. No licence keys, Wi-Fi passwords or other passwords are stored.

### 6.6 MIS

1. One portfolio per P-Code across the relay, with its work orders: BD stage, delivery stage and status, Monday update status, milestones achieved, billed, received and outstanding.
2. Pipeline by stage, days in stage, velocity, win and loss by reason.
3. Delivery status by team, the Monday tracker, regulatory follow-up, out-of-scope studies flagged.
4. Money: contract value, billed against scheduled, received, outstanding and ageing, per P-Code and in total.
5. Month-on-month trends from snapshots taken on the 1st of each month.
6. Every view shows "as of" the oldest publication time it used, prints on A4 and downloads to Excel. MIS sends no mail.

## 7. Cross-cutting requirements

1. **One sign-in.** Microsoft sign-in, perfactgroup.in accounts only. A person signed in to one app is not asked for a password in the next, on laptops, iPads and phones.
2. **One directory.** People, roles, app access, teams, vocabularies and holidays are kept once, on the Intranet site, and read by every app.
3. **Three data rules.** Each app writes only to its own site. Each app shares by publishing share lists on its own site, with only the columns others may read, refreshed after every write and each night. An app reads another's data only from those lists, where the sharing register approved by the IT Head allows it.
4. **Queues and checks.** "Sent but not yet taken up" is a visible state. A nightly report from the Intranet tells the IT Head of projects still awaiting an Admin Head two working days after handover, achieved milestones not billed after five, records for an unknown or Cancelled P-Code, invoices for an unknown milestone, share lists not refreshed in 26 hours, and changes to Accounts or MIS access.
5. **Server checks.** Identity, role and capacity are checked on every request, and a sign-in issued for one app is refused by another.
6. **Audit.** Every write records who and when; every change to a submitted record is logged with old value, new value and reason.
7. **Mail** goes after the record is stored, from shared mailboxes to role aliases, with the app or form code first in the subject: support@perfactgroup.in for BD, Accounts and HR forms, admin@perfactgroup.in for the rest.
8. **Forms** validate the same way in browser and server and list every problem before saving; messages say what happened and what to do next.
9. **Data from another app** shows when it was published; a page still works when that data cannot be read.
10. Current Edge, Chrome and Safari on laptops, iPads and phones; the design language 2.1 (Design.md); WCAG 2.1 AA; A4 print with the classification footer.
11. Indian English; rupees with Indian grouping; lakh and crore; dates in full in prose and dd-mmm-yy in tables.
12. **Backups.** Separate apps keep one app's fault from reaching the others, but each record still exists once and a wrong entry reaches every reader by the next morning. Every app therefore backs up its own lists each night (35 daily and 12 month-end copies), production is exported weekly to a separate place, one list can be restored without touching the rest, and a restore is practised every quarter. A wrong entry is put right through the app's own edit, from its change log.

## 8. Data

1. The P-Code is the join key across every app and is never re-minted; only BD's `ProjectRegister` issues it.
2. Each app's data sits on its own SharePoint site, with development and production built from the same files. IT alone owns the sites; staff reach data only through the apps.
3. Share rows carry their publication time. The sharing register records each share list's owner, readers, columns, money, approval and review date.
4. Money is integer paise, kept only on the BD and Accounts sites.
5. Records are retired, not deleted; allowed deletions are logged.
6. Reference lists are data that Admin maintains under document control, not code.
7. MIS stores only a frozen monthly copy of portfolio and money totals.

## 9. Constraints

1. Nil extra cost: Microsoft 365, the Static Web Apps Free plan, SharePoint and GitHub Free. Azure spend stays within the ₹500 a month budget, alerting at 50, 90 and 100 per cent.
2. The Free plan has no uptime commitment, including for Accounts at the March close.
3. Each request finishes within 45 seconds; bulk work goes in batches of at most 20 items.
4. A team of three in IT, alongside Microsoft 365 administration and daily support.
5. The IT Head owns every app, approves every change, and asks the COO when in doubt. Only a change pushed by the IT Head publishes to production.
6. Seven private repositories in the IT Head's GitHub account, one shared and one per app, each publishing its app automatically when its main branch changes, after its tests and checks pass. Three people push; the IT Head reviews their work.
7. Plain HTML, CSS and JavaScript, no framework and no build step; shared code is copied into each app at a pinned version.
8. Scheduled jobs may run late or be skipped, so each is safe to repeat.

## 10. Success criteria

1. Every member of staff signs in at intranet.perfactgroup.in and sees only the apps they may open.
2. Every live form runs on the Intranet, and the Apps Script intranet is switched off in January 2028.
3. Client and contact details are typed once, at the lead, and never again.
4. Handovers are taken up within two working days, and achieved milestones billed within five.
5. Ninety per cent of Monday updates are saved by noon within a month of the Projects go-live.
6. Every invoice is linked to a P-Code and a milestone, and every achieved milestone is invoiced or explained within 21 days.
7. Management reviews from MIS with no spreadsheet prepared.
8. No money figure reaches a delivery role, tested for every new endpoint; a write by one app to another's site is refused.
9. A leaver loses every app within five minutes of deactivation.
10. Zero submissions without an identified author, and Azure spend within ₹500 a month.
11. Every new joiner from 18 January 2027 sits the induction exam on the Intranet, and HR finds every result in its register.
12. Assets is used by the Admin team in every office from 5 March 2027, and Accounts is live from the week of 24 May 2027.
13. Every work order, renewal and follow-up under a P-Code is visible on its BD project page, and no renewal passes its cover date without an alert.
14. A deleted or damaged list can be restored from the previous night's backup, shown by a quarterly test.

## 11. Decisions taken

| Date      | Decision                                                                                                                                                                                           |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 04-Aug-26 | Custom screens rather than Microsoft Forms, which cannot compute fields, mint numbers or apply gates                                                                                               |
| 02-Sep-26 | Eight pipeline stages, derived from evidence                                                                                                                                                       |
| 11-Sep-26 | Document uploads, admin-only editing, lost and reopen paths, four dashboard tabs                                                                                                                   |
| 15-Sep-26 | Separate production SharePoint site                                                                                                                                                                |
| 26-Oct-26 | One portal app and one SharePoint site per environment, with sections. Superseded on 03-Nov-26                                                                                                     |
| 26-Oct-26 | Accounts is a tracker beside Tally Cloud, loading figures from Tally                                                                                                                               |
| 26-Oct-26 | The Admin draft is rebuilt on Microsoft sign-in; it becomes Assets                                                                                                                                 |
| 27-Oct-26 | The P13 package specifies Projects; the design language 2.1 is the basis for Design.md                                                                                                             |
| 03-Nov-26 | Six separate apps, each with its own address, site and database; the Intranet is the umbrella; any app may read another's data when required                                                       |
| 03-Nov-26 | Each app writes only to its own site and shares through registered share lists; money stays in BD and Accounts; handovers are queues                                                               |
| 03-Nov-26 | MIS is for top management and shows money; out-of-scope decisions move to BD; BD gains Cancelled                                                                                                   |
| 03-Nov-26 | The IT Head owns and approves every app and alone releases to production                                                                                                                           |
| 03-Nov-26 | Nil extra cost within the ₹500 Azure budget; the code stays private in the IT Head's GitHub account                                                                                                |
| 04-Nov-26 | The COO's New Joiner Exam goes on the Intranet, built first, with marking and timing on the server and no answers in the browser                                                                   |
| 04-Nov-26 | Order of work: the exam, BD, Assets, Accounts, the rest of the Intranet with the forms, Projects, MIS. Superseded on 20-Nov-26                                                                     |
| 05-Nov-26 | BD's further work agreed in principle: management dashboard, migration, project page with edit, stall alerts, follow-ups, several and recurring work orders, won-lost, billed and unbilled by team |
| 20-Nov-26 | Order of work: the exam and Assets, then Accounts, then BD's further work, then the rest. BD's work-order model is built before Accounts, which bills by it                                        |
| 20-Nov-26 | One private repository per app plus a shared one, each started with fresh history; the old repository retired                                                                                      |
| 20-Nov-26 | Every app publishes automatically when its main branch changes; pull-request previews stay off; only the IT Head's pushes publish                                                                  |
| 20-Nov-26 | Development apps only for BD, the Intranet and Accounts, in the one subscription; nightly backups for every app                                                                                    |

Decisions still open are in README.md.
