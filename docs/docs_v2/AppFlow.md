# AppFlow.md, features, screens and navigation

| Control        | Value                                                          |
| -------------- | -------------------------------------------------------------- |
| Document       | PG/INT/IT-FLW-001                                              |
| Revision       | v1.0, 27-Oct-26. Supersedes PG/BD/IT-FLW-001 v1.1 of 12-Oct-26 |
| Owner          | IT                                                             |
| Approver       | CSO                                                            |
| Classification | INTERNAL                                                       |

How a person moves through the intranet: where each screen lives, who reaches it, and what each step hands to the next. Every step has a trigger, a screen and an output that triggers another step; nothing is an orphan. Screens marked "planned" are not built yet.

## 1. Navigation

Everyone lands on the homepage after Microsoft sign-in. The top bar carries the Perfact logo, search, "My work", the person's photo and the sections their role allows; sections they cannot use are not shown, and the server refuses them anyway.

| Section   | Address       | Shown to                                                                                                  |
| --------- | ------------- | --------------------------------------------------------------------------------------------------------- |
| Home      | `/`           | Everyone                                                                                                  |
| Forms     | `/forms/`     | Everyone                                                                                                  |
| BD        | `/bd/`        | BD, TeamHead, Accounts, Admin, MIS, CSO, COO; LU and TechLead reach the approval form from a link         |
| Projects  | `/projects/`  | TeamHead, EIACoordinator, Delivery, CSuiteOfficer, BD, Accounts, Admin, CSO, COO, and Projects capacities |
| Accounts  | `/accounts/`  | Accounts capacities, Admin, CSO, COO                                                                      |
| Inventory | `/inventory/` | Everyone (own items); Admin and InventoryEditor (all items, editing)                                      |
| MIS       | `/mis/`       | MIS, CSO, COO, Admin; BD, Accounts and Admin Heads see their own slices                                   |

The BD dashboard moves from `/` to `/bd/` when the homepage takes the site root. Small pages left at the old addresses, such as `/project.html?pcode=`, forward to `/bd/project.html?pcode=` with the query string, so links in mails already sent keep working.

## 2. Screens

| Address                                        | Screen                                                       | Who                                      | Status                                       |
| ---------------------------------------------- | ------------------------------------------------------------ | ---------------------------------------- | -------------------------------------------- |
| `/`                                            | Homepage: greeting, search, section tiles, My work           | Everyone                                 | Draft built; moves to root                   |
| `/forms/`                                      | Forms directory                                              | Everyone                                 | Built, links to legacy forms                 |
| `/forms/form.html?code=`                       | Form runner                                                  | Everyone                                 | Planned                                      |
| `/forms/mine.html`                             | My submissions                                               | Everyone                                 | Planned                                      |
| `/forms/register.html?code=`                   | A form's register                                            | The form's owner, Admin                  | Planned                                      |
| `/bd/`                                         | BD dashboard: What needs doing, Pipeline board, Lost, Closed | BD roles                                 | Built (today at `/`)                         |
| `/bd/project.html?pcode=`                      | Project page                                                 | BD roles                                 | Built; all-forms view and admin edit planned |
| `/bd/leads/leads-new.html` and the stage forms | BD01A, approval, BD01B, BD02a, BD02b, BD03, BD05             | By stage (TRD.md, section 3.1)           | Built                                        |
| `/projects/`                                   | Delivery register by team                                    | Projects roles                           | Planned                                      |
| `/projects/project.html?pcode=`                | Delivery project page                                        | Projects roles                           | Planned                                      |
| `/projects/monday.html`                        | Monday update                                                | EIA Coordinators, Admin Heads            | Planned                                      |
| `/projects/verify.html`                        | Verification desk                                            | General Coordinators, Admin Heads        | Planned                                      |
| `/projects/liaison.html`, `/projects/oos.html` | Liaison tracker, out-of-scope studies                        | Admin Heads, BD (out-of-scope decisions) | Planned                                      |
| `/accounts/`                                   | What needs doing, and every Accounts screen                  | Accounts capacities                      | Drafted by the CSO; to be hardened           |
| `/inventory/`                                  | Dashboard, categories, items, history, scan                  | Everyone (own items); Admin              | Drafted; to be rebuilt                       |
| `/inventory/i.html?code=`                      | Item page, the target of every QR label                      | Everyone                                 | Planned                                      |
| `/mis/`                                        | Portfolio, pipeline, delivery, money                         | MIS and management                       | Planned                                      |

## 3. The relay

```mermaid
flowchart LR
  L[BD01A lead] --> Q[Qualification] --> P[Quote ladder] --> S[Proposal sent]
  S --> C[Commercials] --> B[Billing start]
  B --> H[BD03 handover]
  H --> R[Delivery register]
  R --> V[Verification desk]
  R --> M[Monday updates]
  R --> T[ToR and scope brief] --> O[Out-of-scope studies] --> BD[BD decision]
  M --> A[Milestone achieved]
  A --> BR[Accounts bill request] --> I[Invoice with Tally number] --> RC[Receipt and allocation]
  BD -- agreed --> AM[Additional milestone]
  AM --> A
  R --> CL[BD05 closure]
```

Every arrow is a screen action that writes a record the next screen reads. The P-Code carries through every step.

## 4. BD

Eight stages, derived from which records exist and never set by hand.

| Stage                         | Trigger                                      | Screen          | Writes                                                                                           | Next action                                                  |
| ----------------------------- | -------------------------------------------- | --------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 1. Lead Identified            | An enquiry, a committee minute or a referral | BD01A           | Project with P-Code and ProposalID; group, customer and contact after deduplication              | Record the approval to pursue                                |
| 2. Qualification              | The lead                                     | Approval record | Decision, who gave it, how and when                                                              | Record the quote ladder; a decline sends the project to Lost |
| 3. Proposal Under Preparation | An approval                                  | BD01B           | Base cost, floor, opening quote, duration in months (fractions allowed, such as 0.25 for a week) | Mark the proposal sent                                       |
| 4. Proposal Under Review      | The quote ladder                             | "Mark as sent"  | The date the package reached the client                                                          | Record the final commercials                                 |
| 5. Proposal Sent              | The client has the package                   | BD02a           | Cost stack, agreed quote, margin, velocity, gate results                                         | Start billing                                                |
| 6. Negotiation                | Agreed commercials                           | BD02b           | Acceptance, references, tax details, ledger commitment                                           | File the handover                                            |
| 7. Won and Onboarded          | Acceptance                                   | BD03            | Handover, team, people, milestones, ledger schedule; creates the delivery register entry         | Delivery begins in Projects; closure when done               |
| 8. Delivered and Closed       | Delivery completes                           | BD05            | Settlement, after-action review, lessons                                                         | None                                                         |

1. **Margin and velocity gates.** Below the 15 per cent margin floor or the ₹1.5 lakh a month velocity floor, the form refuses to save without an escalation reason, which goes to top management.
2. **Client details.** The client panel on BD02 and BD03 shows company, contact, email and phone from the registers; nothing is retyped. Tax numbers for a repeat client are offered from the last project, marked as carried over.
3. **Handover and money.** The handover form, its success screen and its mail show milestone names, details, timelines and percentages, never amounts.
4. **Lost and reopen.** Any project not yet won can be marked lost from its page with a category and reason; reopening returns it with every record intact.
5. **Admin edit (planned).** Admin opens a submitted record from the project page, changes fields with a reason, and each change is logged with old and new values. Identity fields stay locked; a change to money re-runs the gates; nothing changes once Closed or Lost.

## 5. Projects

1. **Entry.** Filing BD03 creates the project's delivery register entry with what BD knows: team, EIA Coordinator, category, baseline season, Expert Appraisal Committee, milestones. It appears in the team's register as "Awaiting Admin Head" until a named Admin Head is set.
2. **Verification.** The project joins the General Coordinator's queue. The General Coordinator checks the identity fields (P-Code, PARIVESH proposal number, committee, category, sector and schedule entry, team) and either verifies or raises a correction to the Admin Head. The Admin Head marks it corrected, and it returns to the queue. A stage change after verification flags it for re-verification. Ageing turns red from three working days.
3. **ToR and scope brief.** When the ToR letter arrives, the Admin Head and EIA Coordinator record the ToR date and list every study, generic or special, in or out of the original scope.
4. **Out-of-scope studies.** A special study out of scope is flagged to the BD representative, who decides within five working days: include, negotiate or decline. An agreement records the fee and the additional order reference and adds an "Additional" billing milestone. A pending decision beyond ten working days appears on the COO's view.
5. **Monday cycle.** The Monday screen lists the team's active projects with a tick for those updated this week. Each update pre-fills stage, status, priority, next action and the pending boxes from the last one; work done starts blank. EC-stage projects add the MoEFCC status note and the next MoEFCC action. Saving moves to the next project not yet updated. At Risk or Critical needs a reason and alerts the COO the same day. The Admin Head reviews the team by 14:00.
6. **Liaison and regulatory follow-up.** Each agency interaction is logged and turns red after 30 days open. Regulatory dates (ToR, public hearing, EIA upload, EC, ADS and EDS) are recorded as they happen, and the committee follow-up list is produced before each meeting.
7. **Milestone achieved.** On the project page, a team member marks a billing milestone achieved, with the date and a link to the proof. This raises the bill request in Accounts and records a billable entry in the ledger. It replaces TF07 and TF22.
8. **Closure.** When delivery completes, BD05 closes the project in BD and the register shows it as Completed.

## 6. Accounts

The screens follow the CSO's draft: What needs doing, the ACC forms, the registers, the calendar, imports, exceptions and dashboards. Each step names a capacity, and the server checks that the person holds it and has not already acted on the same record.

1. **Order to cash.** Milestone achieved, then a bill request; the maker prepares the invoice in Tally and enters its number; the checker checks entitlement and amount; the account owner confirms scope; the approver approves. The cover mail goes to the client, and the invoice joins the billing register and the ledger. Receipts are allocated to invoices with client TDS. Ageing, escalation at 90 days and commitment dates follow.
2. **Procure to pay.** Spend approval (ACC03), routed by amount; vendor registration (ACC01) for a new vendor; the vendor bill (ACC02) quoting the approval, booked in Tally within the clock, checked and approved into payables. Tuesday and Friday payment runs decide pay, defer or escalate for each line, produce the bank upload file and mark lines paid.
3. **Tally import.** Choose the report type, Tally company, mode and export date; map columns once and save the mapping; review exceptions, each with a suggested owner. Re-importing the same file is refused.
4. **Month-end and controls.** Calendar items and routine tasks with evidence, assigned tasks, audit findings, the three-person check report and the audit trail.

## 7. Inventory

1. Admin adds an item to a category; the server issues its code, such as PC/01.
2. Admin prints its QR label, in one of three sizes, and fixes it to the item.
3. Scanning the label with a phone camera opens the item page after sign-in. Staff see the item, its status, location and assignee; Admin sees everything and can add history.
4. Every issue, return, repair, service or reading is a dated history entry with attachments. Field and status changes are logged automatically.
5. Items due for warranty, service or renewal within 60 days appear on the dashboard and in Admin's My work.
6. Each category downloads to Excel, and new items load from the category's Excel template.

## 8. Forms

1. The directory lists live forms by function, with search.
2. A migrated form opens in the form runner with the person's name and email filled from sign-in. A legacy form opens the old page until its batch moves.
3. Submitting validates in the browser and on the server, stores the submission, mails the form's recipients by role alias and shows a reference number.
4. The person sees it under My submissions; the form's owner sees it in the form's register.

## 9. MIS

Views open on the portfolio: one row per live P-Code with BD stage, delivery stage and status, Monday update status, milestones achieved, and billed, received and outstanding for roles that may see money. Tabs give the pipeline, delivery and money views. Every view prints on A4 with the classification footer and downloads to Excel.

## 10. States and behaviour

1. Forms list every problem at the top before anything is saved, and mark each field.
2. The save button disables while saving and recovers on failure.
3. A repeated submission returns the existing record instead of creating a second.
4. Errors say what happened and what to do next. When a failure comes after part of a submission was stored, the message says so and the next attempt completes it rather than duplicating it.
5. Empty lists explain what will appear there and how to add the first item.
6. Numbers are refused before any serial is issued, so a refused submission leaves no gap.

## 11. Mail on each event

| Event                         | To                                           | Copy                          |
| ----------------------------- | -------------------------------------------- | ----------------------------- |
| BD stages                     | As built (Architecture.md, section 9)        |                               |
| Project enters the register   | The team's Admin Head and EIA Coordinator    | General Coordinator           |
| Correction raised             | Admin Head                                   | General Coordinator           |
| Monday reminder, 09:00        | EIA Coordinators of projects not yet updated |                               |
| Missing updates, 14:00        | Admin Head                                   |                               |
| At Risk or Critical           | COO                                          | Admin Head                    |
| Out-of-scope study flagged    | BD representative                            | Admin Head                    |
| Out-of-scope decision overdue | COO                                          | BD Head, Admin Head           |
| Liaison open 30 days          | Admin Head, weekly                           | COO in the weekly digest      |
| Milestone achieved            | Accounts                                     | Admin Head                    |
| Accounts steps                | The next capacity holder                     | The requester, where relevant |
| Receivable over 90 days       | C-suite officer on the project               | Accounts                      |
| Form submitted                | The form's recipients by alias               | The submitter                 |
| Inventory item due            | Admin                                        |                               |
