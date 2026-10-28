# Phases.md, intranet build plan, November 2026 to April 2027

| Control        | Value                                                          |
| -------------- | -------------------------------------------------------------- |
| Document       | PG/INT/IT-PHS-001                                              |
| Revision       | v1.0, 27-Oct-26. Supersedes PG/BD/IT-PHS-001 v0.3 of 12-Oct-26 |
| Owner          | IT                                                             |
| Approver       | CSO; Projects scope and migration scope COO                    |
| Classification | INTERNAL                                                       |

**Changes from v0.3.** The plan now covers the whole intranet in eight phases, P0 to P7, and follows the timeline shown to management on 15 October 2026, with BD completion moved into November. Earlier B phases map into these: clocks and routed approvals (B5b) into P6 and the jobs app, the proposal package (B7) and migration (B12) into P1, the delivery bridge (B10) and the P13 module (B14) into P6, MIS (B11) into P7. AI assist (B13) stays gated on the provider decision.

## 1. Where things stand on 27 October 2026

| Area                                        | State                                                                                                                                                                                         |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| BD                                          | In production since 15-Sep-26 and used daily: eight stages, approvals, quote ladder, commercials with gates, billing start, handover, closure, lost and reopen, documents, four-tab dashboard |
| BD items planned for 12-Oct-26 to 24-Oct-26 | Management dashboard, all-forms project page with editing, migration preparation: not started, so they move into November                                                                     |
| Homepage and forms directory                | Built; the directory links to the legacy Apps Script forms; the homepage is a draft not yet at the site root                                                                                  |
| Accounts                                    | The CSO's draft of 13-Oct-26, not yet provisioned; needs hardening before any data goes in (Architecture.md, section 12)                                                                      |
| Inventory                                   | The Admin draft, a standalone server committed on 26-Oct-26; to be rebuilt inside the portal                                                                                                  |
| Projects                                    | The COO's working model and Excel backend; specification current as of September 2026                                                                                                         |
| Forms                                       | 87 legacy pages: 50 work, 37 cannot submit. Ten forms carry 65 per cent of recent non-BD use                                                                                                  |
| Security                                    | Repository public with a data file in its history; client secret rotation outstanding                                                                                                         |

## 2. Phases

| Phase            | Dates                  | Scope                                                                                                                                                                                                                                                                                                                                           | Done when                                                                  |
| ---------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| P0 Hardening     | 27-Oct-26 to 07-Nov-26 | Repository private and history purged; secret rotated; development and provisioning app registrations; a development web app; long links fixed on every BD form; amounts kept from team heads; ledger sources settled; `PipelineStages` in the schema; Staff role; script guards; legacy BD pages closed; security headers; documents committed | Every item in ImplementationPlan.md, P0, verified on production            |
| P1 BD completion | 02-Nov-26 to 28-Nov-26 | Admin edit with change log; all-forms project page; management dashboard; placeholder references refused; historical migration to the COO's scope; draft proposal from the lead                                                                                                                                                                 | BD team signs off; new BD features frozen from 01-Dec-26, fixes only       |
| P2 Portal shell  | 09-Nov-26 to 04-Dec-26 | Homepage at the root; BD moved to `/bd/` with redirects; design language applied to the shell and BD pages; navigation by role; theme choice; `intranet.perfactgroup.in`                                                                                                                                                                        | Every member of staff signs in at one address and sees only their sections |
| P3 Accounts      | 16-Nov-26 to 08-Jan-27 | Hardened draft on the development site; pilot with one company's Tally data; invoices linked to milestones; all companies loaded; parallel run; CSO sign-off                                                                                                                                                                                    | Live in the week of 04-Jan-27, settled before the March close              |
| P4 Inventory     | 16-Nov-26 to 18-Dec-26 | Rebuild inside the portal; Admin workbook loaded; labels printed for one office first                                                                                                                                                                                                                                                           | Admin team works from it and the standalone draft is retired               |
| P5 Forms         | 07-Dec-26 to 30-Apr-27 | Form runner and live-only directory; TF01 pilot; four batches by use; retirement of unused forms after owners confirm                                                                                                                                                                                                                           | Every live form runs on the portal; Apps Script switched off 01-May-27     |
| P6 Projects      | 11-Jan-27 to 24-Apr-27 | Delivery register, verification desk, Monday update, scope brief, out-of-scope studies, liaison, regulatory milestones, milestone achieved feeding Accounts, the jobs app for reminders, Excel migration, four weeks of parallel running                                                                                                        | The Word team files and the P13 Excel backend retire                       |
| P7 MIS           | 01-Mar-27 to 01-May-27 | Portfolio per P-Code across the relay; pipeline, delivery and money views                                                                                                                                                                                                                                                                       | Management reviews from the portal with no spreadsheet prepared            |

## 3. Month by month

| Month         | BD and portal                                                                               | Accounts                                                                                             | Inventory                       | Projects                                                                           | Forms                                                    | MIS                                                           |
| ------------- | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------- |
| November 2026 | P0 hardening; P1 BD completion; P2 shell begins. Diwali week (09-Nov-26 to 13-Nov-26) light | Draft hardened; development site; Accounts team set up with capacities; pilot 23-Nov-26 to 28-Nov-26 | Lists, screens and import built | Decisions requested from the COO (README)                                          |                                                          |                                                               |
| December 2026 | P2 finishes; BD fixes only                                                                  | All companies loaded; parallel run; CSO sign-off before Christmas                                    | Live by 18-Dec-26               |                                                                                    | Form runner; TF01 pilot (07-Dec-26 to 12-Dec-26)         |                                                               |
| January 2027  |                                                                                             | Live in the first week                                                                               |                                 | Pilot with the Reservoir team; registers built                                     | Batch 1 begins                                           |                                                               |
| February 2027 |                                                                                             |                                                                                                      |                                 | Monday update; verification desk                                                   | Batch 1 completes; batch 2                               |                                                               |
| March 2027    |                                                                                             | Bill requests arrive from Projects                                                                   |                                 | Liaison, out-of-scope, milestone achieved; jobs app and reminders; Excel migration | Batch 2 completes, including the questionnaires; batch 3 | Portfolio and pipeline views                                  |
| April 2027    |                                                                                             |                                                                                                      |                                 | Parallel running to 24-Apr-27; Word files retire                                   | Batch 4; retirements; Apps Script off on 01-May-27       | Delivery and money views; wrap-up week 26-Apr-27 to 01-May-27 |

## 4. Forms batches

Ordered by records in each form's main sheet of the legacy database for the six months to 27 October 2026.

| Batch                             | Forms                                                                                                                                                          | Recent submissions                             |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Replaced by sections, not rebuilt | BD00 to BD05 (BD), TF07 and TF22 (milestone achieved in Projects), ACC01 to ACC03 (Accounts)                                                                   |                                                |
| 1                                 | ADM03, TF12 with TF13, TF16 with TF17, TF05, TF02, TF01                                                                                                        | 60 or more each; 802 in total                  |
| 2                                 | HR01, WPF01, TF06, TF19, TF18, TF25, ADM06, TF09, TF24, and the thirteen questionnaires in use (FQ01 to FQ11, FQ13, FQ15) built once as one definition pattern | 20 to 59 each; the questionnaires 140 together |
| 3                                 | TF08, TF26, WPF03, ADM01, ADM05, TF04, ADM04                                                                                                                   | 5 to 19 each                                   |
| 4                                 | TF15                                                                                                                                                           | 4                                              |
| Owner decides: retire or rebuild  | ADM07, ADM08, WPF04, WPF06, CF001, FR10, TF27, FR04, ADM09, and the four working forms never used (TF14, HR03, FQ14, MPF02)                                    | None in 12 months, or under review             |
| Retire                            | The remaining forms with no record in 12 months                                                                                                                | None                                           |

TF07 and TF22 stay on the legacy pages until "milestone achieved" is live in Projects in March 2027, so they are not rebuilt.

## 5. Dependencies

1. The COO's scope for historical BD migration, needed by 9 November 2026 for P1.
2. A fixed weekly slot with the CSO for sign-off, so three sections moving at once do not queue.
3. The Accounts team's time for the pilot in late November and the parallel run in December.
4. The COO's answers on Projects (README, decisions 2 to 6) before the January pilot.
5. A holiday calendar for working-day counts in Accounts and Projects.

## 6. Not to be built

1. A separate MIS database or MIS app.
2. Two-way Excel synchronisation for any section.
3. A one-for-one rebuild of all 87 legacy forms.
4. Team dashboard apps outside the portal.
5. Power BI reports or Power Apps.
6. Posting to Tally.
