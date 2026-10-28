# ImplementationPlan.md, step sequence for the remaining phases

| Control | Value |
| --- | --- |
| Document | PG/BD/IT-IMP-001 |
| Revision | v1.1, 12-Oct-26. Supersedes v1.0 of 19-Jul-26 |
| Owner | IT |
| Approver | CSO |
| Classification | INTERNAL |

The engineering steps for everything not yet built, in the order set by Phases.md. Steps completed between July and October 2026 are recorded in `Memory.md` and summarised in Phases.md, section 1, rather than repeated here. Every step ends with how to verify it, and nothing reaches production before the CSO signs it off.

## Working method

Pull, branch, change, test locally against the development site with the mail redirect on, open a pull request, have one other developer review it, merge, confirm the Action deploys, check production read-only, then log the session in `Memory.md`. Run every script with `--dry-run` first, against the site named in `--site`.

## H1, security

H1.1 Rotate the client secret. Create the new secret, set it in production, confirm the health check, update every developer's local settings, then delete the old secret. *Verify:* production health reports configured; the old secret no longer appears in Entra.

H1.2 Create a development-only app registration with `Sites.Selected` and the `manage` role on `bd-pipeline-dev` only, and move every developer's local settings to it. *Verify:* a local script run with `--site` set to production is refused by Graph.

H1.3 Add the empty-site guard, already in `export-lists.js`, to `provision.js`, `backfill-stages.js` and `list-billing-starts.js`. *Verify:* each exits with a clear message when `--site` is empty.

H1.4 Once mail has run in production for a fortnight under Exchange RBAC, remove the Entra `Mail.Send` consent, confirm mail again, and allow two hours before treating a failure as real. *Verify:* a test billing start mails Accounts after removal.

## H2, BD and Accounts feedback

H2.1 Confirm the October fixes on production: clickable links, the client phone on BD03, uploaded work orders in the billing mail, and the client panel on the handover form. *Verify:* one billing start and one handover filed on a test project.

H2.2 Refuse placeholder references at billing start ("NA", "N/A", "-", "nil", "none" and similar), in the form and on the server. For a verbal acceptance, ask who agreed and when. *Verify:* "NA" is refused with a message naming what to enter.

H2.3 When Accounts places PAWSPL, restrict the PG GST registration to the project's entity, on the form and on the server. *Verify:* a PE project cannot choose a PRPL registration.

H2.4 When Accounts explains them, show PR modes in words beside their codes. *Verify:* the dropdown reads in words.

H2.5 Send Accounts the CSV of the four billing starts that never mailed, and ask BD for their real references. *Verify:* Accounts confirms; `AcceptanceRegister` holds real references.

## H3, separate works within one job

H3.1 Once BD confirms each work's value is known at billing start: add a works list (name, value) to billing start, required to total the work order value. Store it with the acceptance.

H3.2 On BD03, each milestone chooses its work, and each work's milestones total 100 per cent. Amounts are computed per work, so the schedule still totals the work order and reconciliation is unchanged. A job with one work behaves exactly as today.

H3.3 The handover mail and screen name the work beside each milestone, with percentages only. *Verify:* a ₹10 lakh order split into ₹6 lakh and ₹4 lakh works, each with one 100 per cent milestone, schedules exactly ₹10 lakh; the delivery side sees no amounts.

## H4, sender identity

H4.1 Create the shared mailbox `bd.pipeline@perfactgroup.in`, display name "BD Pipeline", and add it to the mail-sending security group; allow up to two hours for Exchange to apply it.

H4.2 Route BD forms to it through a `MAIL_SENDER_BD` setting, start each subject with its form code, and set the reply-to to the person who filed. *Verify:* a test lead arrives from "BD Pipeline", subject beginning "BD01A:", and replying addresses the filer.

## H5, admin editing

H5.1 An edit endpoint for Admin only, refusing identity fields (entity, financial year, state, work type, sector, specification, P-Code) and any project that is Closed or Lost.

H5.2 Every changed field writes a `ChangeLog` row with the old value, the new value, who and when, and a required reason.

H5.3 Any change to a cost or quote re-runs the gates; below the floor, an escalation reason is required exactly as for a new submission.

H5.4 An edit view on the project page for Admin, showing the field's history. *Verify:* a margin edit from 22 to 9 per cent is refused without a reason, and once given, appears in `ChangeLog` with both values.

## H6, operations

H6.1 Fix `AzureWebJobsStorage` for the Functions host. *Verify:* the unhealthy message stops in Application Insights.

H6.2 Add `PipelineStages` to the provisioning files so the next site is built complete. *Verify:* a dry run against production reports it unchanged.

H6.3 Decide the `ExpenseLedger.Source` values and align the schema with the code.

H6.4 Compare production `project_serial` with the legacy counter. If production is not clear of it, move production well above it and reissue any overlapping P-Codes while they are few. *Verify:* no P-Code exists in both systems.

## B5b, clocks and routed approvals

B5b.1 A daily timer Function computes days in stage against `PipelineStages`, mails owners whose project breaches its clock, and the CSO on repeat. *Verify:* a test project backdated past its clock produces one mail, not one a day.

B5b.2 The fifteen-day stall flag on Negotiation, shown on the work list and the board. *Verify:* a test project shows the flag on day sixteen.

B5b.3 Power Automate flows with standard connectors for qualification reviews (every reviewer must approve) and the CSO's quote approval, writing the decision back with `ObtainedHow` set to InSystem. *Verify:* a decision taken in Outlook appears on the project with the approver's verified identity.

## B14, P13 delivery module (on the COO's agreement)

B14.1 Pilot, weeks 1 to 3: the Reservoir team uses the COO's working model for the Monday update, GC desk, liaison and out-of-scope screens only, after correcting its P-Code rule to accept PR, PS and PW and its team list to include Fountain and Spring.

B14.2 Registers, weeks 2 to 4: weekly updates, GC verifications and corrections, liaison items, out-of-scope studies, all keyed on the P-Code. Billing stays in this app's ledger.

B14.3 Screens and roles, weeks 4 to 10: the Monday update form, the GC desk, the trackers and MIS views; Admin Head and GC roles enforced on the server; reminders.

B14.4 Migration, weeks 10 to 12: the pilot data and the Excel backend, then four weeks of parallel running. *Verify:* the COO's dashboard reads the same totals from both systems throughout the parallel run.

## B10, delivery bridge

B10.1 TF07, TF22 and TF08 submissions in Apps Script push a compact event to a bridge list through Graph.

B10.2 A Function consumes the bridge: TF07 and TF22 add invoice rows to the ledger and mail Accounts; TF08 opens closure. *Verify:* a test invoice raised in TF07 appears in the project's ledger and reconciliation within a minute.

## B11, MIS

B11.1 A fortnightly roll-up of Net Perfact Revenue, margin, velocity and stage ageing, with an export. *Verify:* the COO can say where a project is stuck and whether it is worth doing in under ten seconds.

## B7, proposal package

B7.1 A spike comparing docx templating libraries against the real commercial proposal template, and a test of Graph's PDF conversion on the tenant. B7.2 Package assembly to the project folder, versioned, named with the P-Code.

## B12, migration and handbook

B12.1 Historical migration within the scope the COO decides, into archives. B12.2 The handbook chapter, distilled from `Memory.md`, and a walkthrough for each developer.

## Intranet portal

I1 Move the homepage to the site root and the BD dashboard to `/bd/`, updating every link back to the pipeline in the same change. *Verify:* every "back to the pipeline" link lands on the dashboard.

I2 Add `https://intranet.perfactgroup.in` as a sign-in redirect address, then attach the custom domain to the Static Web App and create its DNS records. *Verify:* sign-in completes on the custom domain.

I3 After the typeface decision, move the app chrome onto Design System 2.1 tokens, with dark mode following the device. *Verify:* every text colour reaches 4.5:1 in both themes.
