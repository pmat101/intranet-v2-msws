# PRD.md, Perfact Intranet

| Control        | Value                                                                                                                                        |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Document       | PG/INT/IT-PRD-001                                                                                                                            |
| Revision       | v1.0, 27-Oct-26. Supersedes PG/BD/IT-PRD-001 v0.3 of 12-Oct-26                                                                               |
| Owner          | IT                                                                                                                                           |
| Approver       | CSO; strategy items COO                                                                                                                      |
| Basis          | IMS Blueprint v2; Tier 3 BD forms note; P13 Project Desk package (September 2026); Accounts module draft (13-Oct-26); decisions of 26-Oct-26 |
| Classification | INTERNAL                                                                                                                                     |

**Changes from v0.3.** The scope widens from the BD Pipeline App to the whole intranet: one portal, one sign-in and one SharePoint site per environment, with sections for BD, Projects (the P13 Project Desk), Accounts, Inventory, Forms and MIS. The BD Pipeline App becomes the BD section. Requirements for the new sections are drawn from the COO's P13 package, the CSO's Accounts draft and the Admin inventory draft, adjusted to the platform decisions of 26 October 2026.

## 1. Context

Perfact Group has about 120 staff in Delhi, Lucknow, Chennai and Vadodara and works under the EIA Notification 2006. It moved from Google Workspace to Microsoft 365 in 2026. The old intranet is a Google Apps Script web app with 87 form pages writing to one Google Sheet: 50 forms work end to end, and 37 are unfinished pages that cannot submit. The forms accept anonymous submissions, route mail by hard-coded addresses and keep approvals only in email.

The BD Pipeline App has run in production since 15 September 2026 and replaces the BD forms. Four more pieces of work are due: the COO's P13 Project Desk for delivery tracking, the CSO's Accounts tracker, the Admin team's asset inventory and the migration of the remaining forms. Management wants the relay visible end to end: BD wins, EIA delivers, the laboratory reports and Accounts bills.

## 2. Problem

The same project facts are typed into Zoho, Apps Script sheets, Word team files, the P13 Excel backend, Tally and personal spreadsheets, and passed on by WhatsApp and memory. No single record of a project exists, so figures differ between teams and review meetings argue about the data rather than the project. Forms do not know who submitted them. Approvals cannot be traced. Mail lists drift because addresses are hard-coded and a third of the name-to-email map is blank.

## 3. Goals

1. One address, one Microsoft sign-in and one look for every internal tool.
2. One record per project, keyed on the P-Code, entered once and read by every team.
3. Each team adds its part of the relay in its own section, and never retypes what the system already holds.
4. Management sees pipeline, delivery and money per P-Code without asking anyone.
5. Every submission and every change to a submitted record is attributed from the sign-in and logged.
6. The Apps Script intranet is switched off by 1 May 2027.
7. Money and personal data reach only the roles that need them, enforced by the server rather than by hiding parts of a page.

## 4. Non-goals

1. The books of account. Tally Cloud remains the books; Accounts in the intranet tracks work around them and loads figures from Tally.
2. Payroll and HR records, which stay in greytHR.
3. A document management system. Files stay in SharePoint libraries; the intranet stores links and its own uploads.
4. Access for clients or anyone outside perfactgroup.in.
5. Paid licences such as Power BI or Power Apps premium.
6. AI features, until the provider decision.
7. Rebuilding forms nobody uses.
8. RESTRICTED data of any kind: salaries, appraisals, site coordinates, pre-public tender figures.

## 5. Users and roles

Every person signs in with their Microsoft account. A person with no row in `UsersRoles` is treated as **Staff**. Module capacities add rights inside one section without changing the person's main role.

| Role                     | Who                             | Sections used                                                      |
| ------------------------ | ------------------------------- | ------------------------------------------------------------------ |
| Staff                    | Anyone at Perfact               | Home, Forms, own Inventory items                                   |
| BD                       | Business development executives | BD, Projects (handover, out-of-scope decisions), MIS               |
| TeamHead                 | Head of a delivery team         | BD (own projects), Projects, Forms                                 |
| EIACoordinator, Delivery | Delivery team members           | Projects (own team), Forms                                         |
| CSuiteOfficer            | C-suite officer on a project    | Projects                                                           |
| LU, TechLead             | Land use and technical leads    | The BD qualification form, opened from a link                      |
| Accounts                 | Accounts team                   | BD (billing start, closure), Accounts, MIS                         |
| Admin                    | IT and Admin team               | Every section; Inventory editing; admin edits of submitted records |
| MIS                      | MIS staff                       | MIS, read-only views                                               |
| CSO, COO                 | Management                      | Every section; approvals and escalations                           |

| Module capacity                                        | Section   | Grants                                                                    |
| ------------------------------------------------------ | --------- | ------------------------------------------------------------------------- |
| Requester, Maker, Checker, Approver, Admin, ViewerMgmt | Accounts  | The steps of each Accounts process, under the three-person rule           |
| AdminHead, GeneralCoordinator, FAE                     | Projects  | Team register upkeep, verification of project identity, study assignments |
| InventoryEditor                                        | Inventory | Adding and changing items and their history                               |

**Money visibility.** Contract values, milestone amounts, invoices, receipts and payables are shown only to BD, Accounts, Admin, MIS, CSO and COO, and to Accounts capacities. Team heads and delivery roles, including EIA Coordinators, FAEs and the General Coordinator, see milestone names, percentages and timelines but never amounts. The BD project view still returns amounts to team heads today; closing that is the first BD fix (ImplementationPlan.md, P0.13). Whether Admin Heads may see billing for their own team's projects is open (README, decision 3).

## 6. Sections and features

### 6.1 Home

1. Greets the signed-in person with their name and Microsoft 365 photo.
2. One search box across forms, resources and, for roles that may see them, projects by P-Code or name.
3. Links to every section the person's role allows, and nothing else.
4. A "My work" panel listing what is waiting for the person in each section: approvals, Monday updates, checks, verifications.

### 6.2 Forms

1. A directory of live forms only, grouped by function, with search. Retired forms are removed from it; forms not yet migrated link to the old form until their batch moves.
2. A form runner that renders any migrated form from its definition, validates in the browser and again on the server with the same rules, and records the author from sign-in.
3. Mail by role alias (for example the logistics working group or a team alias), never by a typed or hard-coded personal address. People are chosen from the directory, not typed.
4. "My submissions" for each person, and a per-form register for the form's owner.
5. Forms replaced by sections are retired rather than rebuilt: BD forms by BD; TF07 and TF22 by "milestone achieved" in Projects; ACC01 to ACC03 by Accounts.
6. Forms move in batches by recent use (Phases.md). Forms with no use in the last 12 months are retired after their owner confirms.

### 6.3 BD

As built (AppFlow.md, section 4): eight derived stages from lead to closure, qualification approvals, the quote ladder, commercials with margin and velocity gates, billing start with tax details, technical handover with billing milestones, closure with after-action review, the lost and reopen paths, document uploads and the four-tab dashboard. To come:

1. The project page shows every form's data, and Admin may edit a submitted record, each change logged field by field with a reason.
2. A management dashboard of all ongoing projects with stage and days in stage.
3. Historical projects from Zoho and Apps Script, to the scope the COO sets.
4. A draft proposal generated from the lead's details.
5. Placeholder references such as "NA" or "-" refused at billing start; long links and terms accepted without error.
6. Separate works within one job, once BD confirms each work's value is known at billing start.

### 6.4 Projects (the P13 Project Desk)

One place for the Monday cycle, verification, regulatory follow-up and billing triggers on every live EIA project. The P13 package of September 2026 is the specification; where its sources disagree, its technical context document is followed.

1. **Delivery register.** A project enters the register when BD files the handover, carrying the P-Code, client, team, EIA Coordinator, category, baseline season, Expert Appraisal Committee and milestones from BD. The team adds the PARIVESH proposal number, schedule entry, committee and file number, cost, land area and regulatory dates. The P-Code and the PARIVESH proposal number are separate fields and can never be swapped or combined.
2. **Admin Head allocation.** A project needs a named Admin Head before it enters the desk; "TBD" is refused.
3. **Verification desk.** The General Coordinator verifies the identity fields of each new project by Wednesday, raises corrections for the Admin Head, and re-verifies when the stage changes. Verification is blocked while a correction is open.
4. **ToR and scope brief.** Within a week of the ToR letter, the Admin Head and EIA Coordinator list each study and mark it in or out of scope.
5. **Out-of-scope studies.** Out-of-scope studies go to the BD representative for a decision within five working days; beyond ten, they are escalated to the COO. An agreed study adds an "Additional" billing milestone.
6. **Monday update.** Saved by 12:00 each Monday (the previous Friday when Monday is a holiday), reviewed by the Admin Head by 14:00; one per project per week. At Risk and Critical require a reason and alert the COO the same day. Projects at EC stage need the MoEFCC status note and the next MoEFCC action with a date.
7. **Liaison tracker.** Every agency interaction, turning red after 30 days open.
8. **Regulatory milestones and committee follow-up.** ToR, public hearing, EIA upload, EC dates, ADS and EDS counts, with the follow-up list produced before each committee meeting.
9. **Milestone achieved.** The team marks a billing milestone achieved with its proof; this raises the bill request in Accounts and replaces TF07 and TF22.
10. **Reminders.** Monday 09:00 reminders and 14:00 missing-update alerts to Admin Heads; daily flags for liaison over 30 days and decisions overdue.
11. **Import and export.** The P13 Excel backend imports with validation; the register exports as a flat file. The team pack format awaits the COO (README, decision 6).

### 6.5 Accounts

A tracker beside Tally Cloud, following the CSO's draft of 13 October 2026. Figures come from Tally or Excel exported from Tally; differences become exceptions, never silent overwrites.

1. **Order to cash.** Achieved milestones become bill requests. Invoices carry the Tally invoice number and pass maker, checker, scope confirmation by the account owner and approver. Receipts are allocated with client TDS. Outstanding is shown by age, with 90-day escalation and a next commitment date for anything 30 days overdue.
2. **Procure to pay.** Spend approval before purchase (ACC03, routed by amount), vendor registration (ACC01), vendor bill booked within the 48-hour clock (ACC02), payables ranked by obligation class, Tuesday and Friday payment runs and the bank upload file.
3. **Facilities.** Loans, overdrafts and cards with a statement of effect, approved by the CSO, or by the Governing Council for new borrowing.
4. **Tally import.** Trial balance, ledgers, bills receivable and payable, loans, bank register and the GST and TDS status sheet, with saved column mappings, duplicate-file refusal and an exception list with owners.
5. **Calendar and controls.** Statutory calendar, routine tasks with evidence and checker, audit findings (ACC05), the three-person check report and the full audit trail.
6. **Dashboards.** Finance MIS, payables, billing and collections, project economics, and the Monday pack.
7. **Rules on the server.** Every number is issued by the server. The three-person rule, the authority matrix by amount and the allowed status changes are enforced by the server. Routing goes to capacities, never to first names. Notices are sent, not just queued.

### 6.6 Inventory

The Admin team's register of every asset, following the Admin inventory draft.

1. Thirty-three categories in seven groups (IT and electronics, connectivity and licences, furniture, appliances, premises and utilities, records, vendors and contacts), with fields Admin can change without code.
2. Each item gets a code of category prefix and running number, such as PC/01, never reused after deletion, and a QR label in three sizes that opens the item.
3. A dated history per item with attachments; creation and every change are recorded automatically.
4. Alerts for warranty, service and renewal dates due within 60 days.
5. Excel template import and Excel download per category or for everything; the Admin team's current workbook is loaded once at launch.
6. Admin and InventoryEditor capacities edit. Staff see their own items and can open any item from its label. Cost and vendor details are shown only to Admin, Accounts and management.
7. Licence keys and Wi-Fi passwords are never stored in the register; they belong in the password manager.

### 6.7 MIS

1. One portfolio per P-Code across the relay: BD stage, delivery stage and status, milestones achieved, billed, received and outstanding.
2. BD: pipeline by stage, days in stage, velocity, win and loss by reason and stage.
3. Delivery: status by team, the Monday tracker, liaison bottlenecks, out-of-scope decisions pending.
4. Money: billed against scheduled, receivables ageing, payables due, for management and Accounts only.
5. Every view prints and downloads to Excel.

## 7. Cross-cutting requirements

1. Microsoft sign-in only; perfactgroup.in accounts only.
2. Every request is checked on the server for identity, role and capacity; responses are shaped to the role.
3. Every write records who and when from the verified sign-in. Every change to a submitted record is logged with old value, new value and reason.
4. Mail goes only after the record is safely stored, from shared mailboxes, with the form code in the subject.
5. Forms validate in the browser and on the server with the same rules, and list every problem before anything is saved. Messages say what happened and what to do next, and never claim nothing was saved unless that is true.
6. Pages work on current Edge, Chrome and Safari, on laptops, iPads and phones.
7. The design follows the corporate design language v2 (Design.md), meets WCAG 2.1 AA and prints on A4 with the classification footer.
8. Indian English; rupees with Indian grouping; lakh and crore; dates in full in prose and dd-mmm-yy in tables.

## 8. Data

1. The P-Code is the join key across every section and is never re-minted.
2. Money is stored as integer paise.
3. Records are retired, not deleted; deletions that are allowed are logged.
4. Reference lists (teams, aliases, dropdowns, authority matrix) are data that Admin maintains under document control, not code.
5. Development and production are separate sites built from the same provisioning files.

## 9. Constraints

1. Licences already paid: Microsoft 365, Azure Static Web Apps Free plan, SharePoint lists, Microsoft Graph. A small pay-per-use Functions app for scheduled jobs is the only addition.
2. A team of two to three developers, alongside Microsoft 365 administration and daily support.
3. No change reaches production without the CSO's sign-off.
4. Plain HTML, CSS and JavaScript, with no build step and no framework.

## 10. Success criteria

1. Every live form runs on the new platform, and the Apps Script intranet is switched off by 1 May 2027.
2. A project's client and contact details are typed once, at the lead, and never again by BD, delivery or Accounts.
3. Ninety per cent of Monday updates are saved by noon within a month of the Projects go-live.
4. Every Accounts invoice is linked to a P-Code and a milestone, and every achieved milestone is invoiced or explained within 21 days.
5. Management reviews the relay from the MIS views, with no spreadsheet prepared for the meeting.
6. No money figure reaches a delivery role, verified by test for every new endpoint.
7. Zero submissions without an identified author.

## 11. Decisions taken

| Date      | Decision                                                                                                                                           |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 04-Aug-26 | Custom screens rather than Microsoft Forms, because computed fields, minting and gates cannot be done there                                        |
| 02-Sep-26 | Eight pipeline stages, derived from evidence                                                                                                       |
| 11-Sep-26 | Management inputs: document uploads, admin-only editing of submitted forms, lost and reopen paths, four dashboard tabs; negotiation rounds dropped |
| 15-Sep-26 | Separate production SharePoint site                                                                                                                |
| 26-Oct-26 | One portal app and one SharePoint site per environment, on the Static Web Apps Free plan; sections hidden and protected by server-side role checks |
| 26-Oct-26 | Accounts is a tracker beside Tally Cloud; figures load from Tally or its Excel exports                                                             |
| 26-Oct-26 | The Admin inventory draft is rebuilt inside the portal on Microsoft sign-in, not deployed as its own server                                        |
| 26-Oct-26 | MIS computes from the lists and keeps no database of its own; scheduled jobs run in a small separate Functions app when needed                     |
| 27-Oct-26 | The P13 package of September 2026 is the current specification for Projects; the design language v2 (2.1) is the basis for Design.md               |
| 27-Oct-26 | The IT Team Lead leads every section, supported by an IT developer                                                                                 |

Decisions still open are in README.md.
