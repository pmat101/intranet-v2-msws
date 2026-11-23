# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

About 120 staff of Perfact Group, an NABET-accredited EIA consultancy, across the Paschim Vihar head office and NABL laboratory (New Delhi) and the Lucknow, Chennai and Vadodara offices. Everyone signs in with a perfactgroup.in Microsoft account. They use the apps on laptops, iPads and phones in current Edge, Chrome and Safari. Nobody outside perfactgroup.in has access.

Each person has one main role, and app access and capacities are added per person (PRD section 5). The roles and the jobs they do:

1. **Staff** (everyone): find a form, a person or a resource; sit the New Joiner Exam; see the assets assigned to them.
2. **BD executives**: carry a project from lead to closure through BD's eight stages, set commercials and work orders, hand over to delivery, follow up clients.
3. **Team heads, EIA Coordinators and delivery teams**: take up handovers, run the Monday update, record regulatory progress and milestones achieved. They never see money.
4. **Accounts** (Requester, Maker, Checker, Approver capacities): turn achieved milestones into invoices beside Tally Cloud, track receipts, payables and payment runs under the three-person rule.
5. **Admin (IT) and office Admin teams**: keep the directory and the asset register, and print QR labels.
6. **HR** (ExamAdmin): assign the induction exam, read results, print papers.
7. **Top management** (Chairman, CEO, COO, CSO) and the IT Head: review pipeline, delivery and money per P-Code in MIS without asking anyone.

## Product Purpose

The Perfact Intranet replaces a Google Apps Script intranet (87 form pages, 37 broken, anonymous submissions, approvals only in mail) and the scatter of Zoho, Word team files, the P13 Excel backend, Tally and WhatsApp. It is six separate apps, each with its own address and database, under one Microsoft sign-in and one look:

| App      | Address                  | What it is                                                         |
| -------- | ------------------------ | ------------------------------------------------------------------ |
| Intranet | intranet.perfactgroup.in | Umbrella: induction exam, homepage, launcher, forms, directory     |
| BD       | bd.perfactgroup.in       | The BD Pipeline App, eight stages from lead to closure (live)      |
| Projects | projects.perfactgroup.in | The COO's P13 Project Desk: Monday cycle, verification, milestones |
| Accounts | accounts.perfactgroup.in | Order to cash and procure to pay, beside Tally Cloud               |
| Assets   | assets.perfactgroup.in   | The Admin asset register with QR labels                            |
| MIS      | mis.perfactgroup.in      | Pipeline, delivery and money for top management                    |

Success means one record per project keyed on the P-Code, entered once by the team that owns it; work handed between teams visible in a queue until taken up; every submission attributed from the sign-in; money seen only by those allowed; and the Apps Script intranet switched off in January 2028. The full criteria are in `docs/docs_v4_1/PRD.md` section 10.

## Positioning

The relay made visible: BD wins, EIA delivers, the laboratory reports, Accounts bills, and each hand-off sits in a named queue ("Handed over, not yet taken up", "Achieved, not yet billed") until the next team takes it up. Every figure says where it came from and when ("From Projects, as of 03-Nov-26 02:15"). Access to money is enforced by where data is kept and by the server, never by hiding parts of a page.

## Operating Context

1. The P-Code is the join key across every app, issued only by BD's `ProjectRegister` and never re-minted. The P-Code and the PARIVESH proposal number are never combined.
2. Rhythms the screens serve: the Monday update by 12:00 and Admin Head review by 14:00; Wednesday verification by the General Coordinator; Tuesday and Friday payment runs; the nightly queue check to the IT Head; the monthly MIS snapshot; the March close in Accounts.
3. Apps share data only through published share lists on their own SharePoint sites. Data from another app shows its publication time, and a page still works when it cannot be read.
4. Mail goes from shared mailboxes to role aliases, with the app or form code first in the subject.
5. Regulatory vocabulary used on screen: EIA Coordinator, General Coordinator, Verification desk, Expert Appraisal Committee, ToR, EC (Environmental Clearance only), PARIVESH, MoEFCC, CTE, CTO, out-of-scope.
6. Pages print on A4 with the classification footer. BD, Projects, Accounts and MIS pages are CONFIDENTIAL; Intranet and Assets are INTERNAL unless they show project data.

## Capabilities and Constraints

1. Plain HTML, CSS and JavaScript on Azure Static Web Apps (Free) with Azure Functions; no framework and no build step. Shared code lives in `perfact-platform` and is copied into each app at a pinned version.
2. Nil extra cost: Azure within ₹500 a month. Each request finishes within 45 seconds. IT is a team of three; the IT Head owns and approves every app.
3. **This repository** holds the live BD Pipeline App (`app/`, with `api/` and `provisioning/`), the Admin asset-register draft (`admin-dashboard/`, Express and SQLite, to be rebuilt as Assets on Microsoft sign-in), the legacy Apps Script (`legacy/`) and the documentation (`docs/docs_v4_1/` is current). Under the 20 November 2026 decision each app moves to its own private repository; this one is retired.
4. Order of work: the New Joiner Exam and Assets, then Accounts with BD's work orders, then BD's further work, then the rest of the Intranet with the forms, Projects and MIS (`docs/docs_v4_1/Phases.md`).
5. Non-goals: books of account, payroll and HR records, document management, client access, paid licences, AI features, RESTRICTED data.
6. Open product decisions are kept in `docs/docs_v4_1/README.md`, among them whether Admin Heads see billing for their own team, and the Aptos or Fira typeface.

## Brand Commitments

1. **Perfact Design Language 2.1** (9 October 2026) and `docs/docs_v4_1/Design.md` are the current direction for every app: Perfact Green, semantic `--pf-*` tokens only, a 16 px floor, tone zone B (Intranet, BD, Projects, Assets) and zone A (Accounts, MIS and every money view), the common header and Apps menu, light and dark themes, and A4 print. It is binding today but open to considered change; any proposal to depart from it is raised as a proposal, not shipped silently.
2. Every app is Perfact Green and is told apart only by its name in the header (Intranet, BD, Projects, Accounts, Assets, MIS).
3. Logo: the full-colour master SVG at 120 px minimum, never redrawn or recoloured. The PNG in `app/assets/perfact-logo.png` is withdrawn.
4. Voice: Indian English, formal and plain, sentence case, conclusion first. No em dashes, emoji or exclamation marks. Rupees in Indian grouping with lakh and crore; dates in full in prose and dd-mmm-yy in tables. Messages say what happened and what to do next.
5. The New Joiner Exam keeps the COO's own styling, 18 px text, large answer buttons and A to D keys until it moves onto the tokens in P3.

## Evidence on Hand

1. Specifications: `docs/docs_v4_1/` (PRD, TRD, Design, AppFlow, BackendSchema, Rules, Phases and walkthroughs per app).
2. The live BD app and its current screens in `app/`; the current, non-compliant styling in `app/assets/tokens.css` (amber primary that fails contrast, text below 16 px), listed for migration in Design.md section 15.
3. The Admin draft UI in `admin-dashboard/public/`.
4. Staff photos for the directory in `drafts/photos/`, kept out of the published folder.
5. Not in this repository: the design language source (`PERFACT_DESIGN_SYSTEM.md`, `perfact-tokens.css`), the Fira and Hind font files and the master SVG logo. These come from `perfact-platform/shared/web` and must not be redrawn or approximated. There are no testimonials or external proof; the apps are internal.

## Product Principles

1. Lead with the answer: the first thing on a screen is what the person came for.
2. Enter once, own once: each fact is typed by the team that owns it and read everywhere else, never retyped.
3. Show the hand-off: anything sent but not yet taken up is a visible, named, dated state.
4. Every number carries its unit, source and time; nothing unavailable is shown as zero.
5. Trust is structural: identity from the sign-in, money only where allowed, every change logged with old value, new value and reason.

## Accessibility & Inclusion

WCAG 2.1 AA in both themes: 4.5:1 for text, 3:1 for large text, icons and control borders. No text below 16 px. Every control works by keyboard with a visible focus ring; controls at least 40 px tall. Status is never colour alone. Motion stays under 400 ms and stops under reduced motion. Text marked `lang="hi"` uses Hind. Screens must work on phones in the field as well as on office laptops.
