# PRD.md, Perfact BD Pipeline App (IMS Module 1, Tier 3 execution vehicle)

| Control | Value |
| --- | --- |
| Document | PG/BD/IT-PRD-001 |
| Revision | v0.3, 12-Oct-26. Supersedes v0.2 of 19-Jul-26 |
| Owner | IT |
| Approver | CSO; strategy items COO |
| Basis | PG/IMS/BP-002 Rev C (IMS Blueprint v2), PG/IMS/BD/T3-NOTE-001 (Tier 3 BD forms), management inputs of September 2026 |
| Classification | INTERNAL |

**Changes from v0.2.** The pipeline has eight stages, adopted 2 September 2026. The P-Code and ProposalID are described correctly as two identifiers. The form set and stage requirements now describe what is built. Management's inputs of 11 September 2026 are recorded: document uploads, admin-only editing, the lost and reopen paths. Decisions taken are logged in section 12; decisions still open are in README.md.

## 1. Context

Perfact is building its Integrated Management System one module at a time; Business Development is Module 1. Tier 3 holds the forms, trackers, registers, reference masters, dashboards, templates and archives people use at the point of work, and it is built first, forms first. This app is the execution vehicle for Tier 3 on the Microsoft 365 stack the company already licenses.

The blueprint's governing principle holds: **the system is not to be rebuilt; it is to be finished.** The P-Code, the lead confirmation mail and the established mail structure all continue. What changes is that the forms enforce decision-grade capture instead of permitting blind submission.

## 2. Problem statement

The live evidence (FY27 exports) showed a fully adopted intake feeding an almost empty cost engine: 1,557 leads and 526 proposals, every proposal P-Coded, yet margin recorded on 5 per cent of records and base cost on 13 per cent, with no pipeline stage, duration or velocity anywhere. The middle of the funnel was invisible, stale proposals died silently, approvals ran on hand-built token mails, nothing could be corrected after submission, and nothing recorded why a thousand leads went nowhere.

## 3. Goals

1. **Decision-grade capture.** Cost, margin, duration and velocity are computed and mandatory when commercials are recorded; a proposal cannot be saved in a state that blinds the MIS. *Built.*
2. **The eight-stage pipeline.** Lead Identified, Qualification, Proposal Under Preparation, Proposal Under Review, Proposal Sent, Negotiation, Won and Onboarded, Delivered and Closed, with Lost reachable from any stage before Won. Stages are derived from evidence, never set by hand. *Built; clocks and stall alerts pending.*
3. **The SIPOC chain.** Every step has a trigger, a form and an output that triggers the next; no orphan steps. *Built for the BD chain.*
4. **One identity spine.** The P-Code (entity, financial year, serial) and the longer ProposalID are minted together at lead capture from one serial and never re-minted; group, customer and contact are deduplicated against existing records. *Built.*
5. **The standing escalations.** Below the margin floor of 15 per cent or ₹1.5 lakh a month of velocity, commercials cannot be saved without an escalation reason, which reaches top management. *Built.* Every quote approved by the CSO through Outlook, and a flag on proposals pending beyond fifteen days. *Pending.*
6. **Registers, masters and document control.** Registers as the system of record, rows retired rather than deleted, management-controlled masters. *Registers built; masters and document control pending.*
7. **Dashboards and MIS.** A work list ordered by waiting time, a stage board, lost and closed views with loss analysis. *Built.* The fortnightly MIS reading margin and velocity. *Pending.*
8. **AI-ready by design.** Structured fields and clean triggers now; the assist phase is gated.
9. **Zero additional recurring cost.** Existing licences and free tiers, with the ₹500 monthly Azure alert armed. *Holding.*

## 4. Non-goals

The Tier 2 Handbook, the Tier 1 scorecard and the IMS Manual are separate deliverables this app feeds. EHS aspect capture, a client-facing portal, payment collection, and Tally or GreytHR integration are out of scope. The wider TF, ADM, ACC and FQ form migration continues as its own workstream on the shared platform.

## 5. Users and roles

| Role | Who | In the app |
| --- | --- | --- |
| BD | The BD team (Glacier) | Leads, approvals recorded, quote ladder, commercials, billing start, handover, lost and reopen |
| LU, Technical Lead | Land-use reviewers; technical leads by sector | May record qualification decisions |
| CSO | Chief Strategy Officer | Approves quotes and concessions; ratifies masters |
| COO | Chief Operating Officer | Strategy decisions; management review |
| Accounts | Accounts team | Commercials, billing start, closure settlement; sees every money figure |
| Team heads | Heads of the seven delivery pools | File handovers; never see contract values |
| Delivery pools | Fountain, Ocean, Pond, Pool, Reservoir, Spring, Tributary | Receive the handover |
| Operations Council | Delivery leadership | Receives closures and lessons |
| MIS | MIS consumers | Read-only views |
| Admin | IT | Platform, users, data corrections; will hold admin editing |

## 6. The form set

| Live code | Form | Trigger | Output | Status |
| --- | --- | --- | --- | --- |
| BD01A | Lead | Enquiry, EAC minute, referral | Project, P-Code, ProposalID, group, customer, contact | Built |
| (new) | Qualification decision | The lead | Approval, decline or hold, with who decided | Built as a record |
| BD01B | Quote ladder | Approval to pursue | Base cost, floor, opening quote, duration | Built |
| (button) | Proposal sent | Package despatched | Sent date | Built |
| BD02 (a) | Final commercials | Client's response | Cost stack, agreed quote, margin, velocity, gates | Built |
| BD02 (b) | Billing start | Client acceptance | Work order, tax details, ledger commitment | Built |
| BD03 | Technical handover | Billing started | Delivery team, scope, milestones, ledger schedule | Built |
| BD05 | Closure | Delivery complete | Settlement, after-action review, lessons | Built |
| BD04 | Accounts billing counters | Invoices | Replaced by the expense ledger | Retired by design |

## 7. Requirements by stage

**Lead Identified.** BD01A captures the lead with the contact's name, phone and email as separate fields; the app mints both identifiers and deduplicates the company. The lead confirmation mail continues.

**Qualification.** The decision is recorded with the name and capacity of whoever gave it and how it was obtained. A new decision supersedes the last. A decline moves the project to Lost. *Pending: routing the review itself through Outlook, with a seven-day clock.*

**Proposal Under Preparation and Under Review.** The quote ladder records base cost, the floor and the opening quote, refusing arithmetic that cannot be right, such as a floor below cost, and advising on thin pricing. Marking the proposal sent records the date. *Pending: generating the proposal package from templates.*

**Proposal Sent and Negotiation.** Final commercials record the ten-field cost stack and the agreed quote; the server computes margin and velocity and applies both gates. Proposal versions are kept as labelled uploads; negotiation rounds as a separate register were dropped by management. *Pending: the fifteen-day stall flag.*

**Won and Onboarded.** Billing start records how the client accepted, the work order, the client's GST, PAN and TAN with format checks, and the Perfact registration billed from; it opens the ledger. The handover names the project, assigns the delivery team from controlled lists, and sets milestones totalling 100 per cent, each seeded into the ledger. The delivery side never sees contract values.

**Delivered and Closed.** Closure records the settlement, the four-question after-action review and lessons for the Operations Council. *Pending: the delivery bridge, so TF07 and TF22 invoices reach the ledger and TF08 triggers closure.*

**Lost.** Reachable before Won with a reason category, a sentence and, where relevant, the competitor; the quoted value and margin at the point of loss are kept. A lost project can be reopened with everything intact.

## 8. Cross-cutting requirements

Every page and API call requires a Perfact sign-in, and every action is checked against the caller's role on the server. Every submission mails its recipients from the registers' own data. Documents attach to the project. Search narrows the work list by P-Code, name or stage. Pre-public-notice government tenders are RESTRICTED and never enter the app.

## 9. Data

The production site holds live data from 15 September 2026; the development site holds test data only. The legacy BD forms continue in Apps Script until cutover. Historical migration awaits the COO's scope decision.

## 10. Constraints

Existing licences only: Power Automate standard connectors, no premium connectors, free and consumption Azure tiers. The team is the IT lead and two developers. The AI-assist phase is gated on a provider and budget decision and on fixed guardrails: AI drafts, a named person decides.

## 11. Success criteria

| Criterion | Position |
| --- | --- |
| A lead is traceable to closure without any legacy BD form | Met on production |
| Every new proposal carries cost, margin, duration and velocity | Met |
| A below-floor project cannot be saved without a recorded escalation | Met |
| Every loss records why and at which stage | Met |
| The CSO approves quotes from Outlook with recorded identity | Not yet |
| Stalled proposals surface automatically at fifteen days | Not yet |
| The fortnightly MIS reads margin and velocity live | Not yet |
| Role separation holds under test with a real low-privilege account | Partly; tested for team heads on BD03 |
| The Azure bill stays within the ₹500 tripwire | Holding |

## 12. Decisions taken

| Date | Decision | By |
| --- | --- | --- |
| 04-Aug-26 | One P-Code per project, entity as its first segment; sibling projects joined by group and customer | COO and CSO |
| 04-Aug-26 | Custom form screens rather than Microsoft Forms | COO and IT |
| 20-Aug-26 | Money stored as integer paise | IT, noted to the CSO |
| 25-Aug-26 | support@ sends for BD, Accounts and HR; admin@ for the rest | IT |
| 02-Sep-26 | Eight pipeline stages, closing the six-or-eight question | IT |
| 10-Sep-26 | Approvals recorded after the fact, until routing is built | IT |
| 11-Sep-26 | Document uploads per project, with free-text labels; no negotiation-round register | Management |
| 11-Sep-26 | Editing of submitted forms allowed for Admin only | Management |
| 11-Sep-26 | A technical decline moves the project to Lost; any lost project can be reopened, and reopening removes the loss record | Management |
| 15-Sep-26 | Separate production site, `bd-pipeline-prod` | IT |
| 23-Sep-26 | No contract value or milestone amount reaches the delivery side, in mail or on screen | Management |
| 24-Sep-26 | BD03 lists taken verbatim from the legacy configuration, with each person's email | IT |

Decisions still open are listed in README.md.
