# AppFlow.md, screens and the flow from lead to closure

| Control | Value |
| --- | --- |
| Document | PG/BD/IT-FLW-001 |
| Revision | v1.1, 12-Oct-26. Supersedes v1.0 of 19-Jul-26 |
| Owner | IT |
| Approver | CSO |
| Classification | INTERNAL |

How a person moves through the BD Pipeline App as built. Every step has a trigger, a screen and an output that triggers the next step; nothing is an orphan.

## 1. Screens

| Route | Screen | Who uses it |
| --- | --- | --- |
| `/` | BD dashboard, four tabs | BD, team heads, Accounts, management, MIS |
| `/project.html?pcode=` | Project page | As the dashboard |
| `/leads/leads-new.html` | BD01A, new lead | BD, Admin, CSO, COO |
| `/approval/new.html` | Record a qualification decision | BD, LU, Technical Lead, Admin, CSO, COO |
| `/proposal/new.html` | BD01B, quote ladder | BD, Admin, CSO, COO |
| `/commercials/new.html` | BD02a, final commercials | BD, Accounts, Admin, CSO, COO |
| `/billing/start.html` | BD02b, billing start | BD, Accounts, Admin, CSO, COO |
| `/handover/new.html` | BD03, technical handover | BD, team heads, Admin, CSO, COO |
| `/closure/new.html` | BD05, closure | BD, Accounts, Admin, CSO, COO |
| `/forms/` | Directory of all 87 intranet forms | Everyone at Perfact |

Every stage form opens from a project's next action with the P-Code in the address, filled in and locked so it cannot be mistyped. The dashboard moves to `/bd/` when the new intranet homepage takes the site root (Phases.md, related work).

## 2. The dashboard

Four tabs.

**What needs doing** lists active projects, longest waiting first, each with its stage, days in stage, eight progress dots and the single next action as a button. A BD executive sees their own projects by default and can switch to everyone's; management sees all. A search box and a stage filter narrow the list as they type.

**Pipeline board** shows projects in columns by stage.

**Lost** opens with two counts, why projects were lost and at which stage, before the list itself, since "why do we lose and where" is a counting question.

**Closed** lists completed projects with what they settled at and whether lessons were recorded.

## 3. The project page

The header shows the project, its stage and its eight steps, each done or pending with the date and the detail behind it. Below sit the next action, the commercial position and ledger reconciliation (for BD, Accounts and management only), the documents panel, and the project's terminal action: "Mark this project as lost" while it is active, "Bring this project back into the pipeline" while it is lost, nothing once it is closed.

The documents panel uploads PDF, PNG or JPEG files up to 4 MB against a type (proposal, client confirmation, purchase order, work order, correspondence, other) and a free-text label such as "Round 2", and lists everything uploaded so far.

## 4. The flow, stage by stage

| Stage | Trigger | Screen | What it writes | Next action it creates |
| --- | --- | --- | --- | --- |
| 1. Lead Identified | An enquiry, EAC minute or referral | BD01A | Project, with P-Code and ProposalID; group, customer and contact after deduplication | Record the approval to pursue |
| 2. Qualification | The lead | Approval record | The decision, who gave it, how and when | Record the proposal and quote ladder, or the project goes to Lost on a decline |
| 3. Proposal Under Preparation | An approval | BD01B | Base cost, floor, opening quote, duration | Mark the proposal as sent to the client |
| 4. Proposal Under Review | The quote ladder | "Mark as sent" button | The date the package reached the client | Record the final commercials |
| 5. Proposal Sent | The client has the package | BD02a | Cost stack, agreed quote, margin, velocity, gate results | Start billing |
| 6. Negotiation | Agreed commercials | BD02b | Acceptance, work order, tax details, ledger commitment | File the technical handover |
| 7. Won and Onboarded | Acceptance | BD03 | Handover, delivery team, milestones, ledger schedule | File closure and the after-action review |
| 8. Delivered and Closed | Delivery completes | BD05 | Settlement, after-action review, lessons | None |

Each submission mails its recipients (Architecture.md, section 6) and refreshes the project's stage.

### Stage notes

**Lead.** Typing the company name suggests existing companies; choosing one reuses its group and customer. The contact's name, phone and email are captured once here and shown, never retyped, on BD02 and BD03.

**Qualification.** The decision is made in conversation or by mail and recorded here, naming who gave it and in what capacity. A new decision supersedes the last, so a declined project that is reworked can be approved. A decline sends the project to Lost with the reason "declined on technical grounds".

**Quote ladder and commercials.** Costs are entered, and margin and velocity are computed by the server, never typed. Below the margin floor of 15 per cent or the velocity floor of ₹1.5 lakh a month, the form refuses to save without an escalation reason, which goes to top management in the mail.

**Billing start.** The client's company, contact, email and phone appear in a read-only panel from the registers. GST, PAN and TAN are asked as "available, yes or no", then checked against their formats and against each other; for a repeat client they are offered from the last project, marked as carried over. The PG GST registration is chosen here.

**Handover.** The project is named here, since the lead form records only the activity. People are chosen from lists, and choosing a name fills and locks that person's email. "Others" in any list asks what it means. Milestones carry a name, details, timeline and percentage, and must total 100. The delivery team never sees the contract value: not on the form, not on the success screen, not in the mail.

**Lost and reopen.** Any project not yet won can be marked lost from its page, with a reason category, a sentence, and a competitor where relevant; it keeps its stage, so the loss is recorded where it happened. Reopening returns it to the pipeline with everything intact, at the stage its records support.

## 5. States and behaviour

Forms validate in the browser and again on the server with the same rules, listing every problem at the top before anything is saved. A submit button disables while saving and recovers on failure. Errors state what happened and what to do next. Refusals happen before any serial number is allocated, so a refused submission leaves no gap. A repeated submission returns the existing record rather than creating a second.

## 6. Not yet built

Routed Outlook approvals, stall and clock alerts, admin editing of submitted forms, the proposal package generator, the delivery bridge for TF07, TF22 and TF08, and the MIS export. Their order is in Phases.md.
