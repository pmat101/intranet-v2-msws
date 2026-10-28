# README: BD Pipeline App and intranet documentation

**Classification: INTERNAL**

This folder documents the BD Pipeline App (IMS Module 1, Tier 3) and the intranet work that shares its repository. Under the organisation instructions (Rev D, October 2026) the documents themselves carry no draft lines, verification tags or reviewer names. Review status, open decisions and anything still to be verified live here, in one place.

## Documents

| Document | Purpose | Revision | Date |
| --- | --- | --- | --- |
| `PRD.md` | What the app is for, who uses it, what each stage must do | v0.3 | 12-Oct-26 |
| `Architecture.md` | How the system is built and why | v0.3 | 12-Oct-26 |
| `BackendSchema.md` | Every SharePoint list and column, as provisioned | v1.1 | 12-Oct-26 |
| `AppFlow.md` | Screens, routes and the flow from lead to closure | v1.1 | 12-Oct-26 |
| `TRD.md` | Technologies, endpoints, quotas and configuration | v1.1 | 12-Oct-26 |
| `Design.md` | The app's visual system and how it relates to the corporate design language | v0.3 | 12-Oct-26 |
| `Rules.md` | Working rules for the build, including those learned in practice | v0.3 | 12-Oct-26 |
| `Phases.md` | Phase plan: what is done, what is next | v0.3 | 12-Oct-26 |
| `ImplementationPlan.md` | Step sequence for the remaining phases | v1.1 | 12-Oct-26 |
| `ids.md` | Public identifiers: tenant, app, sites, resources | v0.2 | 12-Oct-26 |
| `Memory.md` | Dated engineering log, newest first | Running | 12-Oct-26 |
| `Walkthrough.md` | Study syllabus from July 2026; its build order is superseded by `ImplementationPlan.md` | v0.2 | 19-Jul-26 |

## Review status

All documents in this folder are working drafts. None has been reviewed by the CSO since revision v0.2 of July 2026, and nothing in them is approved for circulation outside IT. The CSO's sign-off is required before any change reaches production; in practice several changes in September went live before sign-off, and the CSO should be briefed on them (see `Memory.md`, 29 September 2026).

## Decisions still open

| No. | Decision | Owner | Note |
| --- | --- | --- | --- |
| 1 | Historical migration scope: fresh start, won projects only, or full | COO | Unchanged since July |
| 2 | Form numbering reconciliation across live, Tier 3 and blueprint schemes | CSO | FormMapping master not yet built |
| 3 | AI provider and budget | COO and CSO | Phase B13 only |
| 4 | What PBL2, PBL3 and PBL10 denote beyond minimum, first and final quote | CSO | The app treats them as floor, opening and agreed |
| 5 | Which entity PAWSPL belongs to | Accounts and CSO | Blocks restricting the PG GST registration to the project's own entity |
| 6 | What PR Modes PPIP, PPTP and PPNP mean | Accounts | Dropdown shows codes until answered |
| 7 | Whether PR.R and PR.B are still used | Accounts | Not carried into the new BD02 |
| 8 | Separate works within one job: is each work's value known at billing start | BD | Blocks the works design in `ImplementationPlan.md`, phase H3 |
| 9 | Sender identity for BD mail: one "BD Pipeline" shared mailbox, subject tags, or both | IT and CSO | Recommendation in `Architecture.md`, section 6 |
| 10 | P13 delivery module built inside the BD app | COO | Recommended by IT on 29 September 2026; see `Phases.md`, phase B14 |
| 11 | Zoho CRM: retire at renewal after a usage audit | COO and CSO | Recommended by IT; see `Phases.md`, related work |
| 12 | Corporate typeface: Aptos or Fira (Design System 2.1) | COO and Governing Council | Fira is not on Microsoft's published cloud font list; see `Design.md`, section 9 |
| 13 | Identity-field edit rights and admin-only editing of submitted forms | CSO | Admin-only agreed by management on 11 September 2026; design not yet approved |
| 14 | Delivery pool list and the retired names (Glacier, Arctic, Estuary, Canal) | COO | Seven pools in use |

## Items to verify

| No. | Item | How to verify |
| --- | --- | --- |
| 1 | Production `project_serial` does not overlap the live Apps Script counter | Compare the production `Sequences` row with the legacy sequences sheet; production P-Codes such as PR274096 sit in the legacy range |
| 2 | `MAIL_REDIRECT_ALL` is absent from the production environment variables | Azure portal, Static Web App, Environment variables |
| 3 | The client secret exposed on 1 October 2026 has been rotated, and the old secret deleted | Entra admin centre, Certificates and secrets |
| 4 | The four billing starts that never mailed Accounts (PR274096, PR274125, PR274129, PR274141) have been passed to Accounts, with real references in place of "NA" and "-" | Accounts confirmation; `AcceptanceRegister` |
| 5 | The October fixes for BD team feedback are deployed: clickable links, client phone on BD03, uploaded work orders in the billing mail, client panel on the handover form | File one billing start and one handover on production |
| 6 | `ExpenseLedger.Source` choices in the schema (BD02-open, TF07, TF22, Manual) differ from the values the code writes (BD-WorkOrder, BD-Milestone) | Decide which is authoritative; SharePoint currently accepts both |
| 7 | `AzureWebJobsStorage` reports unhealthy every fifteen minutes in Application Insights | Harmless for HTTP functions; must be fixed before any timer function |
| 8 | Azure storage charge for the Functions storage account | First invoices after timers start |
| 9 | Graph `?format=pdf` conversion on the tenant, if the proposal package is built | Phase B7 spike |
| 10 | Group, Customer and Contact ID formats against the Decoder | Decoder master not yet received |
| 11 | Both Operations Council addresses are live: `ops.council@` receives closures, `operations.council@` receives handovers | Send a test to each; if one is a typo, align `MAIL_OPS_COUNCIL` |
| 12 | The Azure billing profile has moved off the interim personal payment instrument (backstop was 30 September 2026) | Azure portal, Cost Management and Billing |

## Conventions for these documents

Indian English; lakh and crore for money; SI units; full dates in prose (12 October 2026) and dd-mmm-yy in tables; no em dashes; no bullet points in running prose. Money is stored as integer paise. Anything not yet confirmed goes in this README, not in the document it concerns.
