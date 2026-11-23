# Walkthrough, part 7: the rest of the Intranet and the forms (Lessons 48 to 55)

| Control        | Value                     |
| -------------- | ------------------------- |
| Document       | PG/INT/IT-WLK-001, part 7 |
| Revision       | v3.1, 21-Nov-26           |
| Owner          | IT                        |
| Approver       | IT Head                   |
| Classification | INTERNAL                  |

Phases P3 (August to September 2027) and P6 (September to December 2027), indicative, in `perfact-intranet`; re-planned in July 2027. The exam has been on the Intranet since January; these lessons build the rest of the app around it, then move every live form off Apps Script and switch it off in January 2028.

---

## Lesson 48, the legacy Apps Script intranet

_Reading only; about 4 hours._

**Know first.** Apps Script basics (Walkthrough.md, section 2.2); Lesson 7 (how a page and its server talk); Lesson 9, step 6.

**Why.** The old intranet is a Google Apps Script web app with a Google Sheet as its database. One script serves 91 HTML forms; `doGet` picks the form from `?page=`; each form's submit runs a server function that validates, appends rows to that form's sheets, writes a ledger and audit row, and mails the people concerned. It runs as you, the person who deployed it, and accepts anyone, even without sign-in (`"access": "ANYONE_ANONYMOUS"` in `appsscript.json`), which is why anonymous submissions are possible today (README item 20). Before rebuilding the forms, you need to know what each one stores and whom it mails.

**Steps.**

1. Open `~/work/perfact-intranet/reference/apps-script/` (copied in Lesson 16).
2. Read `appsscript.json`: time zone, `executeAs`, `access`. Say what each means for who can submit.
3. Read `Code.js` (96 lines): `getDB` (the sheet's ID from the script's properties), `doGet`, `getNextProjectSerial` (stopped in Lesson 9), `genProposalIDnPCODE`, `getTeamActiveProjects`.
4. Read `config.js` (935 lines) by function: `getDropdownData`, `getNameEmailMap`, `getEmailByName`. These are the dropdown lists and the names-to-addresses map; they become `Teams` and vocabularies.
5. Open `submission-service.js` (6,626 lines) at `submitWPF` and follow one form: validate, write to `WPF01_main` and its detail sheets, `appendSubmissionLedger`, `appendAuditLog`.
6. Open `mail-service.js` (6,182 lines) at `sendWPF` and `buildWPF`: whom it mails (`buildTeamCc`), and how the body is built.
7. Open three form pages: `TF01.html`, `HR01.html`, `ADM04.html`. For each, list its fields, which are required, and what its submit function is called.
8. Open the live Google Sheet read-only: find each form's sheets, the ledger and the audit log.
9. Make a table for every live form: code, owner, fields, sheets, recipients, last used. This table drives Lessons 53 to 55.

**Check.** For any form you can say what it stores, where, and whom it mails.

**Gotcha.** A field marked required in the old form is not necessarily required now. Each owner decides afresh (P6.3).

**Note to Memory.** How a legacy form flows, in five lines; where your form table is kept.

---

## Lesson 49, tokens, components and the common header (P3.1, P3.2)

**Know first.** Lesson 29; Design.md sections 6 and 7.

**Why.** The shared web code already has the tokens, fonts, logo and `app.css` (since Lesson 29). Now it gains the remaining components of Design.md, and every app gets a **common header** with a launcher that shows only the apps the person may open, worked out by the Intranet's `whoami` from `UsersRoles` and `ModuleAccess`.

**Steps.**

1. The assistant drafts the remaining components in `perfact-platform/shared/web/design/`; check each against Design.md; contrast checked in both themes; nothing below 16 px.
2. The header and launcher in `shared/web/`; tag a new shared version.
3. Sync it into the Intranet; the exam pages move onto the components.
4. Push `dev`: Staff see the Intranet, and Assets, and nothing else; Admin sees more.
5. Sync into Assets and BD in turn.

**Check.** P3.1 and P3.2's Verify lines.

**Gotcha.** The launcher hides apps a person cannot open; it does not protect them. Each app still checks the person itself.

**Note to Memory.** The shared version carrying the header; which apps use it.

### Quiz 24

1. Who can submit a legacy form today, and why?
2. Name the three things a legacy form's submit does after validating.
3. Why does a hidden launcher tile protect nothing?
4. Why are components and tokens in the shared code rather than in each app?

---

## Lesson 50, the homepage and directory admin (P3.3, P3.4)

**Know first.** Lessons 17, 31 and 49.

**Why.** The homepage, from the draft kept since Lesson 16, becomes the root of the Intranet at `intranet.perfactgroup.in`: search, the launcher, and "My work" from the share lists and the person's own form submissions. Directory admin gives IT one screen for people, roles, capacities with dated cover, teams, vocabularies and holidays, with every change logged; until now these were changed by script.

**Steps.**

1. The assistant adapts `reference/home-draft/` into `web/index.html`, without the staff-data file; photos come from Microsoft 365 after sign-in.
2. `intranet.perfactgroup.in` attached in Lesson 31's order.
3. The directory admin routes and screen, for IT only; tests that an ordinary person gets 403.
4. Deactivate a test person on development: they lose every app within five minutes.
5. Merge and push.

**Check.** P3.3 and P3.4's Verify lines.

**Gotcha.** Personal data on the homepage comes from Microsoft 365 after sign-in, never from a file in `web/`.

**Note to Memory.** The homepage's address and date; who holds directory admin.

---

## Lesson 51, the forms directory and the form engine (P3.5, P3.6)

**Know first.** Lesson 48; Lesson 20 (tests first).

**Why.** Ninety pages each with their own code would be ninety things to fix. Instead, each form is described as **data**, a definition: fields, validation, recipients by team alias or people fields, subject, summary, an optional decision step, and its owner. One engine, in browser and server, reads the definition. `FormSubmissions` stores every form in one list. The forms directory moves from BD to the Intranet; live forms open in the runner, others still link to the legacy page.

**Steps.**

1. The assistant drafts the definition format in `perfact-intranet/api/src/forms/README.md`. Read it; write one definition yourself, for TF01, from your Lesson 48 table.
2. `FormSubmissions` in the schema; `provision.js`.
3. The engine's routes (definition, submit, mine, register) with rule tests per definition.
4. A development submission reaches only your redirect address.
5. The forms directory in the Intranet; BD's old `forms/` addresses forward to it.

**Check.** P3.5 and P3.6's Verify lines.

**Gotcha.** A rule written into the page for one form breaks the engine's promise. If a form needs a new rule, the definition format gains it, with a test.

**Note to Memory.** The definition format in five lines.

### Quiz 25

1. What is the advantage of one form engine over ninety pages?
2. What does a form definition hold?
3. Where does the homepage get people's photos, and why not from a file?
4. Who may use directory admin, and how is that enforced?

---

## Lesson 52, the integrity report and the policy (P3.7, P3.8)

**Know first.** Lesson 27; Lesson 40, step 6.

**Why.** Six apps hand work to each other through share lists. The nightly **integrity report** looks for hand-offs that went wrong: projects still awaiting an Admin Head two working days after handover; handovers with no register entry; milestones not billed after five working days; records for an unknown or Cancelled P-Code; invoices for an unknown milestone; stale heartbeats; any change to Accounts or MIS access. Its reads are added to the sharing register first.

**Steps.**

1. Its reads of the non-money share lists in `access.json`; `grants.js`.
2. The assistant drafts `/api/jobs/integrity`, with a test per fault.
3. On development, seed each fault; every one appears in the report.
4. Production mails the report to you each morning.
5. The policy stays enforced on every new Intranet page (P3.8).

**Check.** P3.7 and P3.8's Verify lines.

**Gotcha.** A check on a list that is still empty reports nothing; that is not the same as "all well". The report says which checks had data.

**Note to Memory.** The report's time; what it looks for.

---

## Lesson 53, mail to teams; the TF01 pilot (P6.1, P6.2)

**Know first.** Lessons 48 and 51.

**Why.** The legacy mail service writes people's addresses into code. In the new forms, mail goes to teams by alias, held in `Teams`, so a change of person is one edit. TF01 goes first, end to end, before any batch.

**Steps.**

1. From `config.js` and `mail-service.js`, list every alias the legacy forms use; add each to `Teams`, checked in Exchange.
2. TF01's definition from Lesson 51; test submissions on development.
3. The logistics team uses TF01 on the Intranet; the legacy TF01 page shows a notice.

**Check.** P6.1 and P6.2's Verify lines.

**Gotcha.** An alias that resolves to nobody fails without an error in some mail paths. Check each alias resolves before switching a form.

**Note to Memory.** The pilot date and the team's feedback.

### Quiz 26

1. What does the integrity report look for? Name four.
2. Why does an empty list's check not mean "all well"?
3. Why mail teams by alias rather than people by address?
4. Why one form end to end before any batch?

---

## Lesson 54, batches and interim forms (P6.3, P6.4)

**Know first.** Lesson 53; Phases.md section 4.

**Why.** The rest of the forms move in four batches, most-used first. For each form, the owner and you decide its fields afresh; no old required flag carries over by default. TF07 and TF22 are rebuilt as interim forms in batch 2, sending notices to Accounts as today, until Projects records milestones achieved.

**Steps, for each form.**

1. Its row in your Lesson 48 table; the owner's decisions on fields.
2. The definition; test submissions with the mail redirect.
3. The owner checks it on development and signs it off.
4. The directory switched to the new form; the legacy page replaced by a notice.

**Check.** P6.3 and P6.4's Verify lines: each owner signs off; Accounts receives TF07 and TF22 from the Intranet.

**Gotcha.** A form with no use in a year may have been broken, not unneeded. Ask its owner before retiring it.

**Note to Memory.** Each batch's dates; forms retired and why.

---

## Lesson 55, switching Apps Script off (P6.5)

**Know first.** Lesson 9, steps 8 to 11 (deploying a new version).

**Why.** When every live form runs on the Intranet, the old script and sheet stop. The sheet is kept as a read-only Excel file in the Intranet site's library; the old address shows a notice. This also closes the anonymous submissions of README item 20.

**Steps.**

1. Owners decide the borderline forms (README 16).
2. Export the Google Sheet to Excel; save it read-only in the Intranet's production library.
3. In Apps Script, `doGet` returns only a notice with the Intranet's address; deploy as a new version of the same deployment.
4. Check the old address shows the notice; no form submits.

**Check.** P6.5's Verify line: the old address shows the notice.

**Gotcha.** Deleting the script instead of replacing it with a notice breaks every old link with an error page; a notice tells people where to go.

**Note to Memory.** The switch-off date; where the archive is.

### Quiz 27

1. Why is no legacy required flag carried over by default?
2. Why are TF07 and TF22 rebuilt as interim forms?
3. Why does a form with no use go to its owner rather than straight to retirement?
4. Why a notice at the old address rather than deleting the script?

---

## Answers, Quizzes 24 to 27

**Quiz 24.** (1) Anyone, even without sign-in, because the web app is deployed to run as the deployer with access for anyone, anonymous included. (2) Appends rows to the form's sheets, writes a ledger and audit row, and mails the people concerned. (3) Hiding a tile does not stop anyone opening the app's address; each app checks the person itself. (4) The look changes in one place and stays the same across six apps.

**Quiz 25.** (1) Rules, mail and storage are built and fixed once. (2) Fields, validation, recipients by alias and people fields, subject, summary, an optional decision step and the owner. (3) From Microsoft 365 after sign-in; a file in `web/` is public. (4) IT only, checked by the server on every directory admin route.

**Quiz 26.** (1) Any four of: projects awaiting an Admin Head after two working days; handovers with no register entry; milestones not billed after five working days; records for unknown or Cancelled P-Codes; invoices for unknown milestones; stale heartbeats; changes to Accounts or MIS access. (2) There is nothing yet to check, so silence says nothing. (3) A change of person is one edit in `Teams`, not a code change. (4) To find problems in the engine and mail with one form, before they repeat across many.

**Quiz 27.** (1) Many were set without a reason; the owner decides what is truly required now. (2) Projects comes after the forms, so milestones achieved are not yet recorded there; the interim forms retire when they are. (3) Zero use may mean the page was broken, not that the need has gone. (4) Old links keep telling people where to go.
