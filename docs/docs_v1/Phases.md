# Phases.md, BD Pipeline build plan

| Control | Value |
| --- | --- |
| Document | PG/BD/IT-PHS-001 |
| Revision | v0.3, 12-Oct-26. Supersedes v0.2 of 19-Jul-26 |
| Owner | IT |
| Approver | CSO; B14 and the Zoho question COO |
| Classification | INTERNAL |

**Changes from v0.2.** Records where each phase stands, adds a hardening track to run now, and adds phase B14, the P13 delivery module. Phases keep their B numbers; within the whole-intranet migration this project is Phase 8.

## 1. Where each phase stands

| Phase | Scope | Status |
| --- | --- | --- |
| B0 | Foundations: subscription, Static Web App, health check, development site | Done |
| B1 | Authentication: MSAL, token verification, roles | Done |
| B2 | Provisioning | Done for nineteen lists on both sites. Reference masters and document control not built; list-level permissions not needed, since staff have no site access |
| B3 | Identity spine: P-Code, ProposalID, deduplication | Done; 50 live rows replay byte for byte |
| B4 | Lead (BD01A) | Done |
| B5 | Qualification | Partly. Decisions recorded, superseding, decline to Lost, lost and reopen paths done. Routed Outlook approvals and the clock sweep not started |
| B6 | Commercials and the twin gates | Done. CSO approval through Outlook not started |
| B7 | Proposal package from templates | Not started. The sent action is done; proposal versions are kept as uploads |
| B8 | Negotiation | Round register dropped by management, 11 September 2026. The fifteen-day stall flag moves to phase B5b |
| B9 | Won and onboarded: billing start, handover, milestones | Done, including tax details and the client panel. Separate works within one job pending (H3) |
| B10 | Delivery bridge and closure | Closure done. The TF07, TF22 and TF08 bridge not started |
| B11 | Dashboards and MIS | Work list, stage board, lost and closed views, search done. Fortnightly MIS not started |
| B12 | UAT, migration, cutover | Production site live from 15 September 2026 and in use by BD. Historical migration and the handbook chapter not started |
| B13 | AI assist | Gated on the provider decision |

## 2. What comes next, in order

### Hardening (H), now, about three weeks

Close the gaps found in the first month of real use before adding scope.

| Step | Work |
| --- | --- |
| H1 | Security: rotate the client secret exposed on 1 October 2026; create a development-only app registration with rights on the development site alone; add the empty-site guard to every script; remove the broad `Mail.Send` consent once mail is proved through Exchange RBAC alone |
| H2 | BD and Accounts feedback: deploy and confirm the October fixes; refuse placeholder references such as "NA" at billing start; restrict PG GST to the project's entity once PAWSPL is placed; label PR modes in words once Accounts explains them; pass the four unmailed billing starts to Accounts |
| H3 | Separate works within one job, each with its value and its own milestones totalling 100 per cent; values entered at billing start so the delivery side never sees them. Waits on BD's answer (README, decision 8) |
| H4 | Sender identity: one "BD Pipeline" shared mailbox, form codes in subjects, replies to the person who filed. Waits on decision 9 |
| H5 | Admin editing of submitted forms, recorded field by field in `ChangeLog`, with identity fields locked, gates re-run on any money change, and nothing editable once Closed or Lost |
| H6 | Operations: fix `AzureWebJobsStorage`; add `PipelineStages` to the provisioning files; settle the ledger source values; confirm the production P-Code counter is clear of the legacy range; confirm the mail redirect is absent in production |

### B5b, clocks and routed approvals

Timer Functions for days-in-stage, the fifteen-day stall flag and per-stage clock breaches, mailing the owner and the CSO on repeat. Routed approvals through Power Automate with standard connectors: qualification reviews to the land-use and technical leads, and the CSO's quote approval, written back to the record that triggered them. Depends on H6.

### B14, the P13 delivery module (proposed)

The COO's P13 Project Desk, built inside this app rather than as a separate system, since the project register, P-Code, handover and billing ledger already exist here; a separate system would mean every handover entered twice and two billing records drifting apart. New: the Monday update, GC verification with its correction log, liaison and out-of-scope trackers, and the MIS views. Proposed on 29 September 2026; awaiting the COO's agreement.

| Weeks | Work |
| --- | --- |
| 1 to 3 | Reservoir team pilots the COO's working model for the workflow only, with billing left in this app |
| 2 to 4 | New registers: weekly updates, GC verifications and corrections, liaison items, out-of-scope studies |
| 4 to 10 | Screens, MIS views, Admin Head and GC roles, reminders |
| 10 to 12 | Migration of the pilot data and the Excel backend |
| Then | Four weeks of parallel running before the Word files retire |

These are estimates, to be confirmed after the pilot.

### Then, in this order

| Phase | Why this position |
| --- | --- |
| B10, delivery bridge | Until it exists, the ledger shows what was agreed and scheduled but not what was invoiced, so reconciliation cannot fail |
| B11, MIS | Reads margin, velocity and ageing, which are all now captured |
| B7, proposal package | Valuable but not blocking; uploads cover the gap |
| B12, historical migration and handbook | Needs the COO's scope decision |
| B13, AI assist | Gated |

## 3. Related work in the same repository

**Intranet portal.** The forms directory exists. Next: move the new homepage to the site root and the BD dashboard to `/bd/`, updating every "back to the pipeline" link in the same change; fill in the homepage's remaining links; attach the custom domain `intranet.perfactgroup.in`, adding it as a sign-in redirect address before the DNS changes.

**Design system.** Move the app chrome onto the corporate Design System 2.1 tokens after the Governing Council's typeface decision (Design.md, section 9).

**Zoho CRM.** The BD app now covers the pipeline a CRM would: companies, contacts, leads, stages, quotes, outcomes. Recommended: make this app the single place leads are recorded, so BD stops entering them twice; audit what BD still uses in Zoho; decide at the next renewal, after a full export. Running both with a sync is the option to avoid.
