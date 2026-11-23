# AppFlow.md, apps, screens and navigation

| Control        | Value                                         |
| -------------- | --------------------------------------------- |
| Document       | PG/INT/IT-FLW-001                             |
| Revision       | v3.0, 20-Nov-26. Supersedes v2.1 of 04-Nov-26 |
| Owner          | IT                                            |
| Approver       | IT Head; COO for scope                        |
| Classification | INTERNAL                                      |

**Changes from v2.1.** Following the decisions of 20 November 2026: BD's further work is set out screen by screen (section 2.2 and section 5, points 10 to 14): several work orders under one P-Code, renewal of recurring work with alerts, client follow-ups, stalled-proposal flags, and the management dashboard with won-lost and, from Accounts, billed and unbilled by team. Accounts takes the planned amount and the client's order from the work order (section 3). The exam's unsubmitted sittings are closed by the nightly job from P5.1, and the new BD digests are added to section 12. Accounts now goes live before BD's further work, in the week of 24 May 2027.

**Changes from v2.0.** The Intranet's first screens are the induction exam and its HR pages (sections 2.1 and 4.1), live from December 2026 at the Intranet's default address, with a plain root page until the homepage of P3. The exam's result mail is added to section 12.

**Changes from v1.0.** Following the decision of 3 November 2026, sections under one address become six apps at their own addresses. The Intranet carries the homepage, launcher, forms and directory; every app has a common header whose Apps menu leads to the Intranet and the other apps the person may open. BD stays at the root of its address instead of moving under `/bd/`. Handovers become queues in the receiving app, out-of-scope decisions move into BD, Cancelled is added, and data from another app shows when it was published.

The sections below give where each screen lives, who reaches it, and what each step hands to the next.

## 1. Navigation across apps

| App      | Address                  | Who opens it                                                                                                          |
| -------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| Intranet | intranet.perfactgroup.in | Everyone                                                                                                              |
| BD       | bd.perfactgroup.in       | BD, TeamHead (own projects), Accounts, Admin, MIS role, CSO, COO; LU and TechLead reach the approval form from a link |
| Projects | projects.perfactgroup.in | TeamHead, EIACoordinator, Delivery, CSuiteOfficer, Admin, CSO, COO, Projects capacities                               |
| Accounts | accounts.perfactgroup.in | Accounts capacities, CSO, COO, each assigned in Entra                                                                 |
| Assets   | assets.perfactgroup.in   | Everyone (own items); Admin and InventoryEditor (all items)                                                           |
| MIS      | mis.perfactgroup.in      | MIS Viewers (top management, IT Head), each assigned in Entra                                                         |

1. **Launcher.** Everyone lands on the Intranet homepage after Microsoft sign-in. Below the greeting and search, the launcher shows a tile for each app the person may open, and nothing else; Staff see Assets as "My items".
2. **Common header.** Every app carries the same header: the Perfact logo, which returns to the Intranet; the app's name and sections; the **Apps** menu; and the person's menu (theme, sign out). The Apps menu lists the Intranet, then the other apps the person may open, built by each app's server from the directory, with the current app marked "You are here". Search and My work are on the Intranet only.
3. **Links.** Mails link to the record's page in the app that owns it. A person signed in to any app is not asked for a password again. BD keeps every path it has, and its current azurestaticapps.net address keeps working, so links in old mails still open.

## 2. Screens per app

### 2.1 Intranet

The exam pages come first (PE). The homepage draft is kept in `perfact-intranet/reference/home-draft/` and the forms directory is still served by BD; both move here in P3, and the forms themselves in P6. Until P3.3 the root is a plain page linking to the exam and to BD, at the Intranet's azurestaticapps.net address, which keeps working once intranet.perfactgroup.in is attached.

| Screen            | Path                         | Who                 | Purpose                                                                                    |
| ----------------- | ---------------------------- | ------------------- | ------------------------------------------------------------------------------------------ |
| Homepage          | `/`                          | Everyone            | Greeting, search, launcher, My work                                                        |
| Induction exam    | `/exam/`                     | The person assigned | Instructions, the questions with navigator, flags and timer, and the result                |
| Exam register     | `/exam/hr/`                  | ExamAdmin           | Assign a sitting; every sitting with its status and result; cancel, close, assign a retake |
| A sitting         | `/exam/hr/attempt.html?id=`  | ExamAdmin           | One sitting, question by question                                                          |
| Print a paper     | `/exam/hr/paper.html?code=`  | ExamAdmin           | One paper with its key, for printing                                                       |
| Forms directory   | `/forms/`                    | Everyone            | Live forms by function, with search                                                        |
| Form runner       | `/forms/form.html?code=`     | Everyone            | Fill and submit a migrated form                                                            |
| My submissions    | `/forms/mine.html`           | Everyone            | Own submissions and their status                                                           |
| A form's register | `/forms/register.html?code=` | Form owner, Admin   | Every submission of one form, with decisions                                               |
| Content pages     | `/forms/pages/`              | Everyone            | Technical guidelines, EIA resources, accreditation hub                                     |
| Directory         | `/directory/`                | Everyone            | People with team and role; teams with aliases                                              |
| Directory admin   | `/directory/admin.html`      | Admin               | Roles, app access, capacities, leavers, reference lists                                    |

### 2.2 BD

Built and live; planned items are marked.

| Screen                | Path                                                                                                                                                           | Who                                              | Purpose                                                                                                                                                                                                    |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dashboard             | `/`                                                                                                                                                            | BD roles                                         | What needs doing, Pipeline board, Lost, Closed; planned (P2): stall flags, follow-ups due, renewals due, out-of-scope studies to decide                                                                    |
| Project page          | `/project.html?pcode=`                                                                                                                                         | BD roles                                         | The chain, money, documents, lost and reopen; planned (P2): every form's record, Admin edit with its change history, Cancelled, work orders with their milestones, follow-ups, delivery and billing status |
| Stage forms           | `/leads/leads-new.html`, `/approval/new.html`, `/proposal/new.html`, `/commercials/new.html`, `/billing/start.html`, `/handover/new.html`, `/closure/new.html` | By stage; Accounts for billing start and closure | BD01A, approval, BD01B, BD02a, BD02b, BD03, BD05                                                                                                                                                           |
| Add work order        | `/workorders/new.html?pcode=`                                                                                                                                  | BD                                               | Planned (P2.5): an Additional or FollowOn order with its value, dates and milestones                                                                                                                       |
| Renew                 | `/workorders/renew.html?wo=`                                                                                                                                   | BD                                               | Planned (P2.6): a Renewal order for recurring work, linked to the order it renews                                                                                                                          |
| Follow-ups            | `/followups/`                                                                                                                                                  | BD roles                                         | Planned (P2.4): own follow-ups due and overdue; log one here or from the project page                                                                                                                      |
| Out-of-scope decision | `/oos/decision.html?oos=`                                                                                                                                      | BD                                               | Planned (P2.5): decide a study flagged in Projects                                                                                                                                                         |
| Management view       | `/management.html`                                                                                                                                             | Admin, MIS role, CSO, COO, BD head               | Planned (P2.3): ongoing projects with stage, days in stage, stall flag, owner, team and work order date; won-lost by team and period; billed and unbilled by team from 26-Jul-27 (P2.7)                    |

### 2.3 Projects

Planned for P7, from the P13 working model. Its billing view becomes milestone status without amounts; its management dashboard moves to MIS.

| Screen                 | Path                   | Who                               | Purpose                                                             |
| ---------------------- | ---------------------- | --------------------------------- | ------------------------------------------------------------------- |
| Delivery register      | `/`                    | Projects roles                    | Projects by team, with "Handed over, not yet taken up" at the top   |
| Project page           | `/project.html?pcode=` | Projects roles                    | Identity, team, latest update, liaison, studies, milestones         |
| Monday update          | `/monday.html`         | EIA Coordinators, Admin Heads     | The week's update per active project                                |
| Verification desk      | `/verification.html`   | General Coordinators, Admin Heads | Pending checks, corrections, stage changes                          |
| Liaison tracker        | `/liaison.html`        | Admin Heads, EIA Coordinators     | Agency interactions and their age                                   |
| Scope and out-of-scope | `/oos.html`            | Admin Heads, EIA Coordinators     | Studies, flags and BD's decisions                                   |
| COO's view             | `/overview.html`       | COO, CSO, Admin                   | Workload, Monday tracker, old liaison, overdue decisions, dates due |
| Import                 | `/import.html`         | Admin                             | P13 Excel import with validation; flat export                       |

### 2.4 Accounts

One page from the CSO's draft, hardened in P4; each screen is chosen from its menu at `/`. The draft's demonstration mode is not available in production.

| Screen                                  | Path      | Who                                    | Purpose                                                 |
| --------------------------------------- | --------- | -------------------------------------- | ------------------------------------------------------- |
| What needs doing                        | `/`       | Accounts capacities                    | Each person's next steps                                |
| Billing and receivables (REG-02)        | `/`, menu | Maker, Checker, Approver, ViewerMgmt   | "Achieved, not yet billed", invoices, receipts, ageing  |
| Scope confirmation                      | `/`, menu | AccountOwner (the project's team head) | Confirm an invoice's scope; no amounts shown            |
| Procure to pay (ACC01 to ACC04, REG-01) | `/`, menu | Requester, Maker, Checker, Approver    | Vendors, spend approvals, bills, payables, payment runs |
| Tally import, exceptions                | `/`, menu | Maker, Accounts Admin                  | Load Tally exports; exceptions with owners              |
| Calendar, controls, dashboards          | `/`, menu | Accounts capacities, CSO, COO          | Month-end, audit findings, Monday pack                  |
| Audit trail, Admin                      | `/`, menu | Accounts Admin                         | Every event; reference tabs                             |

### 2.5 Assets

Planned for P5, rebuilt from the Admin draft.

| Screen    | Path                | Who                                           | Purpose                                             |
| --------- | ------------------- | --------------------------------------------- | --------------------------------------------------- |
| Dashboard | `/`                 | Admin, InventoryEditor; others see "My items" | Counts, items due within 60 days, search            |
| Category  | `/category.html?c=` | Admin, InventoryEditor                        | Items, Excel import and download, labels            |
| Item page | `/i.html?code=`     | Admin, InventoryEditor; the assignee          | Status, location, history; target of every QR label |
| Scan      | `/scan.html`        | Everyone                                      | Opens an item from its label                        |

### 2.6 MIS

Planned for P8: one page at `/` for MIS Viewers, with tabs for Portfolio (one row per live P-Code across the relay), Pipeline, Delivery, Money and Trends (from the monthly snapshots).

## 3. The relay across apps

```mermaid
flowchart LR
  subgraph BD
    WO[Work orders]
    H[BD03 handover]
    OD[Out-of-scope decision]
    CL[BD05 closure]
  end
  subgraph Projects
    Q1["Handed over, not yet taken up"] --> R[Delivery register]
    R --> MA[Milestone achieved]
    R --> OF[Out-of-scope flag]
  end
  subgraph Accounts
    Q2["Achieved, not yet billed"] --> BR[Bill request] --> INV[Invoice and receipt]
  end
  H -->|ShareHandovers, ShareMilestones| Q1
  WO -->|ShareWorkOrders| Q2
  MA -->|ShareMilestonesAchieved| Q2
  OF -->|ShareOosFlags| OD
  OD -->|ShareOosDecisions| R
  INV -->|ShareInvoiceStatus, ShareReceivables| CL
```

Every arrow is a share list the receiving app reads. Nothing is pushed into another app, and the P-Code carries through every step.

0. **Work orders.** A P-Code holds one or more work orders, each with its own value, dates and milestones. Milestones keep their TermID across apps and carry their work order, so Projects groups them by order and Accounts quotes the client's order on the invoice.
1. **BD to Projects.** BD files the handover and publishes `ShareHandovers` and `ShareMilestones`. The Projects register lists each published handover with no register entry as "Handed over, not yet taken up"; the Admin Head's Take up action, or the nightly job, creates the entry, which waits as "Awaiting Admin Head" until a person is named.
2. **Projects to Accounts.** Projects records a milestone achieved and publishes `ShareMilestonesAchieved`. Accounts creates one bill request for each achieved milestone that has none, with the planned amount and the client's order number from `ShareWorkOrders`. Until then it waits in "Achieved, not yet billed".
3. **Out-of-scope study.** Projects flags it in `ShareOosFlags`; BD decides, with the fee, and publishes `ShareOosDecisions` without the fee. An agreed decision creates an Additional work order in BD, whose milestones reach Projects through `ShareMilestones` and follow steps 1 and 2.
4. **Accounts back.** Accounts publishes `ShareInvoiceStatus` (no amounts) and `ShareReceivables` (amounts). BD's closure reads receivables; Projects shows each milestone as Planned, Achieved, Invoiced or Paid.
5. **Cancelled.** A won project the client withdraws is marked Cancelled in BD with a reason; Projects and Accounts show it and stop their queues for it.
6. **Integrity check.** Each night the Intranet mails the IT Head what is stuck or inconsistent: projects still awaiting an Admin Head two working days after handover, milestones not billed after five working days, records for an unknown or Cancelled P-Code, invoices for an unknown milestone, share lists not republished in 26 hours, and changes to Accounts or MIS access.
7. **MIS** reads every share list live and shows "as of" the oldest publication time it used.

## 4. Intranet: sign-in and directory

1. A person signs in at intranet.perfactgroup.in and sees the tiles their access allows; a tile opens another app without a password.
2. A DirectoryAdmin holder in IT adds a joiner in directory admin with main role, team, app and capacity rows; for Accounts and MIS, IT also assigns the person in Entra.
3. IT deactivates a leaver once; within five minutes every app refuses them.

### 4.1 The induction exam

1. **Assign.** In the exam register, HR enters the joiner's email, name, team and purpose (end of week 1, or probation confirmation). The server picks a paper the person has never sat, or accepts HR's choice if it is one they have not sat. HR sends the joiner the exam's address. One open sitting per person.
2. **Start.** The joiner signs in with their Microsoft account and opens `/exam/`. With no sitting assigned, the page says so and names HR. With one, the page shows the instructions: 18 questions, 40 minutes, the pass mark, the rules. Start fixes the deadline and the order of questions and options on the server.
3. **Sit.** One question at a time, with a navigator, flags and keyboard keys A to D. Each choice is saved on the server at once; the page shows "Saved" or, if the connection drops, "Not saved, trying again". A refresh, or the same account on another device, opens the same sitting at the same question with the same time left. The timer counts to the server's deadline and turns amber in the last five minutes.
4. **Submit.** Submit asks to confirm, naming any unanswered questions. At zero the page submits by itself. Answers chosen after the deadline and its grace period are not saved, and the page says so.
5. **Result.** Passed or Not passed yet, the score and pass mark, the score by level, and the chapters to revise with the number missed in each; never the correct answers. The page can be printed. HR is mailed the result.
6. **Time up, not submitted.** If the joiner closed the page before the end, the register shows "Time up, not marked"; HR's Close marks it from the answers saved in time, and from P5.1 the nightly job does so. The joiner sees the result when they next open the page.
7. **Retake and cancel.** A joiner who has not passed gets a new sitting from HR, on a paper they have not sat. HR cancels a sitting that failed for a technical reason, with a reason, and assigns another.

## 5. BD

Eight stages, derived from which records exist and never set by hand.

| Stage                         | Trigger                               | Screen         | Writes                                                                           | Next                                 |
| ----------------------------- | ------------------------------------- | -------------- | -------------------------------------------------------------------------------- | ------------------------------------ |
| 1. Lead Identified            | Enquiry, committee minute or referral | BD01A          | Project with P-Code and ProposalID; group, customer, contact after deduplication | Approval to pursue                   |
| 2. Qualification              | The lead                              | Approval       | Decision, who, how, when                                                         | Quote ladder; a decline goes to Lost |
| 3. Proposal Under Preparation | An approval                           | BD01B          | Base cost, floor, opening quote, duration in months                              | Mark as sent                         |
| 4. Proposal Under Review      | The quote ladder                      | "Mark as sent" | Date the package reached the client                                              | Final commercials                    |
| 5. Proposal Sent              | Client has the package                | BD02a          | Cost stack, agreed quote, margin, velocity, gates                                | Start billing                        |
| 6. Negotiation                | Agreed commercials                    | BD02b          | Acceptance, references, tax details, ledger commitment                           | Handover                             |
| 7. Won and Onboarded          | Acceptance                            | BD03           | Handover, team, people, milestones; published for Projects                       | Projects takes it up                 |
| 8. Delivered and Closed       | Delivery completes                    | BD05           | Settlement, after-action review, lessons                                         | None                                 |

1. **Gates.** Below the 15 per cent margin floor or the ₹1.5 lakh a month velocity floor, the form refuses to save without an escalation reason, which goes to top management.
2. **Client details** on BD02 and BD03 come from the registers and are never retyped; a repeat client's tax numbers are offered from the last project.
3. **Handover and money.** The handover form and its mail show milestone names, timelines and percentages, never amounts.
4. **Lost and reopen.** A project not yet won can be marked lost with a category and reason; reopening returns it with every record intact.
5. **Cancelled.** A Won and Onboarded project the client withdraws is marked Cancelled from its page, with a reason.
6. **Out-of-scope decisions.** Flagged studies appear on the dashboard. The BD representative records Pending, In Discussion, Agreed or Declined; Agreed requires the fee and the additional order reference and creates an Additional work order with its milestones.
7. **Other apps.** The project page shows delivery status from Projects and milestone status from Projects and Accounts, each with its "as of" time.
8. **Admin edit (planned).** Admin changes fields of a submitted record with a reason, each change logged with old and new values. Identity fields stay locked; a change to money re-runs the gates; nothing changes once Closed, Lost or Cancelled.
9. Every write rebuilds the project's rows in BD's share lists, and a nightly job republishes everything.
10. **Several work orders (planned).** From the project page, "Add work order" records an Additional or FollowOn order with its value, dates and milestones totalling 100 per cent; it starts its own billing. Until P2.5 each project shows its one order, `-W01`.
11. **Recurring work (planned).** An order for CTE, CTO, dust audit or compliance carries the date its cover ends. From the lead time before that date, the nightly job mails the project owner and the BD mailbox once a week until the order is marked Quoted, Renewed or Not renewing. "Renew" creates a Renewal order under the same P-Code, linked to the one it renews.
12. **Follow-ups (planned).** A follow-up records the client, the project if any, the date, the channel, what was discussed and the next date. Logging a new one closes the previous open one. Each morning the owner gets one mail of follow-ups due or overdue.
13. **Stalled proposals (planned).** A project that has stayed in its stage longer than that stage's stall days (Negotiation 15, others as BD decides) is flagged on the work list and the dashboard, and listed in a Monday mail to owners and the BD head. A follow-up does not clear the flag; moving the stage does.
14. **Management dashboard (planned).** Every ongoing project with stage, days in stage, stall flag, owner, team, work order date and value for those who may see it; won-lost by team and period with reasons for losses; from 26 July 2027 billed and unbilled by team and work order, with invoice and payment dates from Accounts. Team heads see dates and statuses without amounts. Every view prints on A4.

## 6. Projects

1. **Intake.** A handover in the intake queue becomes a register entry, by the Admin Head's Take up action or the nightly job, with what BD knows, shown as "Awaiting Admin Head" until a named Admin Head is set.
2. **Verification.** The General Coordinator checks the identity fields (P-Code, PARIVESH proposal number, committee, category, sector, team) and verifies or raises a correction to the Admin Head. A stage change flags re-verification; ageing turns red from three working days.
3. **ToR and scope brief.** When the ToR letter arrives, the team records its date and lists every study, in or out of the original scope.
4. **Out-of-scope flags.** A special study out of scope is flagged to BD; BD's decision shows on its row once published. One undecided after ten working days appears on the COO's view.
5. **Monday cycle.** The screen lists the team's active projects, ticking those updated this week. Each update pre-fills from the last; work done starts blank. Saving moves to the next project not yet updated. At Risk or Critical needs a reason and alerts the COO the same day.
6. **Liaison and regulatory dates.** Each agency interaction turns red after 30 days open; regulatory dates are recorded as they happen.
7. **Milestone achieved.** A team member marks a billing milestone achieved, with the date and a link to the proof; it is published for Accounts.
8. **Cancelled and closed.** A Cancelled project leaves the queues; a project closed in BD shows the closure.

## 7. Accounts

Each step names a capacity; the server checks the person holds it and has not already acted on the record.

1. **Order to cash.** Accounts takes up an item from "Achieved, not yet billed" as a bill request; the maker raises the invoice in Tally and enters its number; the checker checks it; the account owner (the project's team head, who sees no amounts) confirms scope; the approver approves; the cover mail goes to the client. Receipts are allocated with client TDS. Each change republishes `ShareInvoiceStatus` and `ShareReceivables`.
2. **Procure to pay.** Spend approval, vendor registration, the vendor bill booked within the clock, payables, and Tuesday and Friday payment runs with the bank upload file.
3. **Tally import.** Choose the report, company and date; map columns once; review exceptions. A repeated file is refused.
4. **Month-end and controls.** Calendar tasks with evidence, audit findings, the three-person check report and the audit trail.

## 8. Assets

1. Admin adds an item; the server issues its code, such as PC/01; Admin prints its QR label.
2. Scanning the label opens the item after sign-in. Admin and InventoryEditor see everything and add history; the assignee sees the item and its history; anyone else is told the item is not assigned to them and to contact Admin.
3. Every issue, return, repair or service is a dated history entry; field changes are logged automatically.
4. Items due within 60 days appear on the dashboard and in a daily mail to Admin.

## 9. Forms on the Intranet

1. The directory lists live forms by function. A migrated form opens in the runner with name and email from sign-in; a legacy form opens the old page until its batch moves.
2. Submitting validates in browser and server, stores the submission, mails the recipients by alias and shows a reference number.
3. The submitter sees it under My submissions; the owner sees it in the form's register and records any decision there.

## 10. MIS

MIS opens on the portfolio: one row per live P-Code with BD stage, delivery stage and status, Monday update, milestones achieved, and contract value, billed, received and outstanding, "as of" the oldest publication time read. Every view prints on A4 and downloads to Excel.

## 11. States and behaviour

1. **Loading.** A one-line status names what is loading; tables show their header at once.
2. **Empty.** A list says what will appear and how to add the first item; an empty queue says so: "Nothing handed over is waiting."
3. **Refused.** A person who opens an app they may not use sees a page naming the app, saying access is requested from the IT Head, with a link back to the Intranet. For Accounts and MIS, Microsoft sign-in stops anyone not assigned.
4. **As of.** Every panel built from another app's data shows its publication time: "Delivery status from Projects, as of 03-Nov-26 02:15".
5. **Another app's data unavailable.** The page opens with its own data; the panel says which app's data could not be read and offers to try again. No figure is shown as zero in its place.
6. **Waiting work** shows "sent, not yet taken up" with the date sent, in both apps.
7. **Cancelled** projects carry a "Cancelled" lozenge and accept no new work.
8. **Saves.** Forms list every problem before saving; the save button disables while saving; a repeated submission returns the existing record; after a partial save the message says so and the next attempt completes it.

## 12. Mail on each event

Development apps send every message to one test address. MIS sends no mail.

| Event                              | App      | Sender                               | To                                       | Copy                                                                                                                |
| ---------------------------------- | -------- | ------------------------------------ | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Lead created (BD01A)               | BD       | support@                             | Glacier, submitter                       | Info                                                                                                                |
| Approval recorded                  | BD       | support@                             | Glacier, submitter                       | The approver                                                                                                        |
| Quote ladder (BD01B)               | BD       | support@                             | Top management, submitter                | Glacier                                                                                                             |
| Proposal sent                      | BD       | support@                             | Submitter                                | Top management, Glacier                                                                                             |
| Commercials (BD02a)                | BD       | support@                             | Glacier, Accounts, submitter             | Arctic, Info; top management when escalated                                                                         |
| Billing start (BD02b)              | BD       | support@                             | Accounts, submitter                      | Glacier, Info                                                                                                       |
| Handover (BD03)                    | BD       | support@                             | Glacier, submitter, the delivery team    | C-suite officer, EIA Coordinator, team head, top management, Accounts, Info, Operations Council, other named people |
| Closure (BD05)                     | BD       | support@                             | Operations Council, submitter            | Accounts, top management, Info                                                                                      |
| Work order added or renewed        | BD       | support@                             | Accounts, submitter                      | Glacier, the delivery team                                                                                          |
| Renewal due, weekly until answered | BD       | support@                             | Project owner                            | BD mailbox                                                                                                          |
| Follow-ups due, daily              | BD       | support@                             | Each owner with entries due              |                                                                                                                     |
| Stalled proposals, Mondays         | BD       | support@                             | Each owner with stalled projects         | BD head                                                                                                             |
| Lost, reopened                     | BD       | support@                             | Top management, submitter                | Glacier, Info                                                                                                       |
| Project taken up into the register | Projects | admin@                               | Admin Head, EIA Coordinator              | General Coordinator                                                                                                 |
| Correction raised                  | Projects | admin@                               | Admin Head                               | General Coordinator                                                                                                 |
| Monday reminder, 09:00 IST         | Projects | admin@                               | EIA Coordinators of projects not updated |                                                                                                                     |
| At Risk or Critical                | Projects | admin@                               | COO                                      | Admin Head                                                                                                          |
| Out-of-scope study flagged         | Projects | admin@                               | BD representative                        | Admin Head                                                                                                          |
| Milestone achieved                 | Projects | admin@                               | Accounts                                 | Admin Head                                                                                                          |
| Accounts steps                     | Accounts | support@                             | Next capacity holder                     | Requester, where relevant                                                                                           |
| Exam result                        | Intranet | support@                             | HR (`ExamResultTo`)                      |                                                                                                                     |
| Form submitted                     | Intranet | support@ (HR forms), admin@ (others) | Recipients by alias                      | Submitter                                                                                                           |
| Integrity report, nightly          | Intranet | admin@                               | IT Head                                  |                                                                                                                     |
| Item due within 60 days, daily     | Assets   | admin@                               | Admin                                    |                                                                                                                     |

Both mailboxes are at perfactgroup.in. The app or form code starts each subject.
