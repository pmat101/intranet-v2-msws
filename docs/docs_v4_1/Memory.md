# Memory.md, Perfact Intranet logbook

**Classification: CONFIDENTIAL**

Append-only. Newest entries at the top. Every working session adds: date, what was done, decisions, gotchas, open items. This file feeds the handover handbook at project close. Entries before 27 October 2026 cover the BD Pipeline App, which is now the BD app, one of six. It is kept in IT's SharePoint library and the project workspace, never in any repository.

---

## 2026-11-21, walk-through rewritten in bite-size steps (v3.1)

**Asked.** The IT Head asked for the whole process as a walk-through broken into bite-size steps, taught as to a beginner, with what to study before each phase and step, lessons that explain the current BD code and every draft (exam, Admin dashboard, Accounts, P13) and the set-up in SharePoint, Azure and Graph, notes in this logbook for a successor, and quizzes.

**Done.** The walk-through became nine files: `Walkthrough.md` (how to use it, the study plan per phase, the eight tiers, the 63 lessons with target dates, running the system, handing over) and eight parts with the lessons. Every lesson has: know first, why, numbered steps, check, gotcha and a note for this logbook. Reading lessons: today's map (4), identity, data and mail (5), the old repository (6), BD's pages (7), BD's server (8), BD's data (9), the exam draft (12), the Admin draft (26), the design module (29), the Accounts draft (34), the legacy Apps Script (48), the P13 package (56). 31 quizzes, answers at the end of each part. Lessons 4 to 9 fall in the week of 23 November; the urgent items (repository private, F1 tidy-up, traffic check before 3 December, P0.14) sit in Lessons 6 and 9.

**Found while reading the code for the lessons.** (1) BD's tests are plain scripts, three of which (`mint`, `sequences`, `settings`) write to the development site and need a settings file; they move to `api/test-dev/` in F3, and the workflow runs only the network-free ones with `node --test "test/*.test.js"` (TRD and ImplementationPlan F3 updated). (2) BD's fallback answers every unknown address with `index.html`, so after F1 `/lib/team-data.js` shows BD's own page rather than 404; the check is that the staff list no longer appears (F1 and README item 2 updated). (3) `app/forms/topbar.html` line 164 links to the moved homepage draft; F1 now points it at `/forms/`. (4) P0.14's BD cards are in `app/forms/index.html` of the old repository until F3. (5) The stall digest goes to owners and the BD head (ImplementationPlan P2.4 aligned). (6) Until `Perfact Dev` has its grants (Lesson 15), running BD on the Mac uses BD's own registration against the development site; Lesson 15 replaces it, so BD's secret leaves the Mac.

---

## 2026-11-20, planning review; separate repositories; documents version 3.0

**Asked.** The IT Head asked for the whole build to be planned again and the documents rewritten: BD's further work, the new Intranet, the New Joiner Exam (inside the Intranet), the Admin dashboard (Assets), Accounts, P13 and MIS, all as separate apps sharing data, which management chose "so that if one app is down or has a wrong entry we have backup". His priority: the exam and the Admin dashboard, then Accounts, then BD's further work, then the rest. His answers: the Admin draft, the Accounts draft, the exam package and the P13 package are unchanged; he builds most of it and gives small tasks to the team; automatic publishing for all six apps; he leans towards one repository per app. He made the repository public for about ten minutes so it could be read at `ad2822a`.

**Review.** Four reviewers (architecture, security, delivery, data) each wrote a memo from a common brief; the recommendations were reconciled as follows.

1. **One private repository per app, plus `perfact-platform`,** each started empty with no history carried over (no clone, fork, import or split); the first commit made from `git archive` with a written allow-list. Shared code is copied into each app at a pinned tag by `sync-shared.sh`, with `shared.lock` holding the version and fingerprints; the workflow fails on a hand edit. `check-repo.sh` runs before every commit and first in every workflow run, refusing data files, photos, names with "@" or "draft", CONFIDENTIAL documents, this logbook, the exam bank and key, settings files, files over 1 MB and secrets. The old repository is bundled to IT's restricted library and deleted from GitHub (F4), which makes the deferred history purge unnecessary.
2. **Publishing on push,** as the IT Head decided: `deploy.yml` per app, on a push to `main` (and `dev` where a development app exists), only when the pusher is the IT Head, one run at a time, read-only rights, actions pinned to exact versions, tests before publishing and `/api/health` after. No manual runs and no previews. `release.js`, signed tags and keeping production tokens out of GitHub are dropped. Rollback is `git revert`. GitHub Free cannot protect `main` in a private repository, so the actor check stops accidents only; GitHub Pro or a company organisation goes to the COO (README 44).
3. **No second subscription.** Development apps only for BD, the Intranet and Accounts, in `rg-intranet-dev` inside the production subscription: nine Free apps of the ten allowed. Assets, Projects and MIS are tested locally against their development sites.
4. **Work orders before Accounts** (the data reviewer's design over the architecture reviewer's): a new BD list `WorkOrders`, ID `<P-Code>-W01`, with kind (Original, Additional, FollowOn, Renewal), service type, value, dates, cover end, recurrence and renewal status; `AcceptanceRegister` stays one row per project for tax details; milestones and ledger rows gain `WorkOrderID`; a new money share list `ShareWorkOrders` for Accounts and MIS; Accounts publishes one row per milestone per invoice. An agreed out-of-scope decision creates an Additional work order. Also `FollowUps`, and stall flags computed from `PipelineStages.StallDays` (Negotiation 15).
5. **Separate apps are isolation, not backup.** Each record still exists once and a wrong entry reaches every reader by the next morning. Nightly JSON backups by every app into its own `Backups` library (35 daily, 12 month-end), a weekly export to an IT-only library on a separate site, `restore.js` for one list, a quarterly restore drill; Microsoft 365 Backup and Purview retention go to management (README 45).
6. **Order and dates.** F, clean start and foundation, 23 November to 11 December 2026; P0a, BD's live harms, 30 November to 4 December (P0.14 in the week of 23 November); PE, the exam, 14 December 2026 to 15 January 2027, HR's trial in the week of 11 January, first sittings from 18 January 2027; P0b, 18 to 29 January; P5 Assets, 1 February to 5 March (one office from 22 February); P4, BD's work orders and share lists by 19 March, Accounts built by 23 April, pilot 3 to 7 May, parallel run 10 to 21 May, live in the week of 24 May 2027; P2, BD's further work, 24 May to 30 July 2027; P3, P6, P7 and P8 indicative from August 2027, Apps Script off in January 2028, re-planned in July 2027.

**Found in the code at `ad2822a`.** The repository was public again on 19 and 20 November. It still holds 127 staff photos in `drafts/photos/`, five copies of the documents including CONFIDENTIAL logbooks, and the Admin draft. `app/lib/team-data.js`, with the names and addresses of about 80 staff, sits in `app/`, so the live BD address serves it. `deploy-bd.yml` still offers manual runs (`workflow_dispatch`). No live secret is in the current files (`graph.js` reads `CLIENT_SECRET` from settings). Also: `documents.js` lets any BD role list any project's documents and `pipeline.js` line 126 sends amounts to team heads (both in P0a). The IT Head was told the same day to make the repository private, move `team-data.js`, `team-slider.js` and `draft-home.html` out of `app/`, remove `workflow_dispatch`, and check `/lib/team-data.js` returns 404 signed out. Two slips in that message, corrected in the reply: the slider's path is `app/lib/team-slider.js`, and `workflow_dispatch:` is one line, not two.

**Open from the review.** Insights, Traffic and Forks for 19 and 20 November to be checked before 3 December 2026, when GitHub stops showing those days; whether the staff data exposure must be reported under the DPDP Act and Rules (COO, README 43); `pmat101/pg_intranet_2.0` is public and to be reviewed; the git email on the new Mac is a personal Gmail and company repositories should use a company address.

**Documents.** PRD, Architecture, TRD, AppFlow, BackendSchema, Design, Rules, Phases and ImplementationPlan became version 3.0; ids.md version 0.5; README with decisions 40 to 47 and items to verify 1 to 32 rewritten. `Walkthrough.md` version 3.0: Lessons 1 to 3 done, Lessons 4 to 27 in full, 28 to 41 as outlines, 17 quizzes with answers, and a study list of about 23 hours before the foundation and the exam, Mac setup included. Teaching restarts at Lesson 4.

---

## 2026-11-20, delivery teams added; new laptop

**BD release `bd-2026-11-19`** (commit `1704458`), released on 20 November 2026 from the IT Head's new MacBook Pro. Canal, Delta and Estuary added as delivery teams for the BD03 handover, with mail to canal@, delta@ and estuary@perfactgroup.in. The edits were made on GitHub straight into `main`. The team list lives in four places that must change together until P1 moves teams into one shared list: `api/src/lib/mail-bd.js`, `api/src/functions/handover.js`, `app/handover/new.html`, `provisioning/schema-stage5.js`, plus the `DeliveryPool` choice column of `HandoverRegister` on both BD sites, changed by hand. Still to do: the on-screen wording "Delivery pool" to "Delivery team" (`new.html` lines 277, 329, 687 and 928; `handover.js` messages; `work-list.js` line 136). The internal names `deliveryPool` and `DeliveryPool` stay.

**Releases decided.** The IT Head chose to return to publishing BD automatically on every push to `main` (three people push; he reviews their work). Kept from the clean-up: previews off, the deploy token only as a GitHub secret, and a check in the workflow that stops the admin draft, staff photos and settings files going live from `app/`. Rollback is `git revert` of the bad commit and a push.

**New laptop.** An M1 Mac needs Rosetta (`softwareupdate --install-rosetta --agree-to-license`) for `swa deploy`, which otherwise fails with "spawn Unknown system error -86". Release commands are run one at a time from the repository folder; pasting them all at once lets `read -s` swallow the next line. Tag `bd-2026-11-04` exists only on the MacBook Air, since GitHub refused its push on 4 November. The repository was made public again on 19 November so the assistant could read it; to be made private again.

---

## 2026-11-04, induction exam first; order of work; documents version 2.1

**Repository.** The IT Head made the repository private again. Private closes the door from now on but does not undo what was readable from 27 October and again from 3 November 2026: the client secret in the history at `304cf26` (secret ID beginning fa41a4) still has to be rotated and the service principal sign-in log checked. That is the rest of Lesson 1, and teaching restarts there.

**The COO's New Joiner Exam** arrived from the IT Head for the Intranet, with HR's answer key. The package was reviewed in the project workspace; no question or answer is copied into any document. What it is: ten papers of 18 questions (3 easy, 6 moderate, 6 hard, 3 very hard) built from a bank of 240, of which 180 are used; screens with navigator, flags, keyboard keys, timer, result and print; 40 minutes; pass mark 14. What it does that cannot go live: every answer is in `questions.js`, written as the first option and shuffled only in the browser; marking, the timer's start and "one attempt" live in the browser and its storage; name and email are typed, and the paper is chosen from the typed email; the result leaves as an editable mail draft. Its `staticwebapp.config.json` relies on the built-in Static Web Apps sign-in, which on the Free plan admits any Microsoft account and any GitHub account; limiting it to our tenant needs a custom provider, which needs the Standard plan (Microsoft Learn, "Authenticate and authorize Static Web Apps" and "Custom authentication in Azure Static Web Apps"). Its own README's step for restricting sign-in therefore cannot be done on the Free plan.

**Decided.** The exam goes on the Intranet as its first module and is built first, as phase PE (9 November to 4 December 2026, first sittings from 7 December 2026), on our own sign-in, with the bank in Intranet lists loaded from HR's folder by script, and answers, marking, timing and paper choice on the server. Exam results are drafted CONFIDENTIAL, since the apps hold no RESTRICTED data (PRD non-goal 10); the COO decides (README, decision 32). The built-in sign-in is refused on every app.

**Order of work**, set by the IT Head: the exam; understanding BD; BD updates (the rest of P0, the rest of P1, P2); the Admin dashboard (Assets, P5); Accounts (P4); the rest of the Intranet with the forms (P3, P6); P13 (Projects, P7); MIS (P8). Read as the order in which work starts and takes the IT Head's attention, overlapping only where a phase is repetitive or carried by others. Dates that move, for the COO and CSO (README, decision 35): Accounts live in the week of 31 May 2027 instead of 25 January; Apps Script off on 1 November 2027 instead of 1 May, which keeps the legacy forms' anonymous submissions open longer; TF07 and TF22 now rebuilt as interim forms; the P13 Word files and Excel retire on 26 November 2027; MIS ends on 28 January 2028.

**Lesson 1, steps 1 and 2.** No forks of the repository; the BD registration's secrets listed by the IT Head. Rotation and the sign-in log check remain.

**Lesson 1 done.** Secret rotated and BD loads on the new one. **Lesson 2 deferred:** the IT Head decided not to purge the history for now, since the secret is rotated and the repository is private; the old billing CSV and logbook copies stay readable to collaborators and to anyone who cloned it while public (README, item 2). The repository must not be made public again before the purge.

**Staff photos public.** Commit `189f8c7` (Adarsh, 13:19, draft homepage) put 126 staff photos named by email address into `app/assets/photos/`, which BD publishes; the deploy workflow published it, and a photo opened in a private window at 17:39. Moved to `drafts/photos/` in `c8c74f0`; gone from the site once BD is released from tag `bd-2026-11-04`. `app/lib/team-data.js` from the same commit is still in `app/`, to be checked for phone numbers or other personal details. Rule for drafts: nothing personal goes under `app/`; the homepage takes photos from Microsoft 365 after sign-in (P3.3).

**Node version.** The last GitHub build log shows live BD already runs on Node.js 22 (`Functions Runtime: ~4, node version: 22`). P0.17 therefore only writes it down (`apiRuntime: node:22`, `.nvmrc`); no upgrade is needed.

**Check of the plan against earlier work.** The set was compared with the project's memory and the chats of July to October 2026. Added: README decisions 36 to 39 (draft proposals from BD01A, the laboratory's place in the relay, the Ocean team's interim Microsoft List, the test mailbox for `Perfact Dev`), wider decisions 31 and 33 (results retention; the New Joiner Guide, joiner instructions, accounts ready by week 1), items to verify 25 to 27 (the July 2026 repository, the password manager and credential calendar, the outdated management deck); P1.10 now says delete and recreate the permission; P2.10 lists data-quality problems for BD's decision; P6.3 decides each form's fields with its owner; P7.4 may import the Ocean list; Rules gain split `or` filters, the 204 trap and the permission trap; the exam's `Team` column takes the package's 17 departments.

**Documents.** PRD, Architecture, TRD, AppFlow, BackendSchema, Design, Rules, Phases and ImplementationPlan became version 2.1, ids.md version 0.4, with this README updated. Phase and step numbers are unchanged; PE has steps E1 to E12, taking P1.1, P1.12 and the Intranet's share of P1.2 to P1.8. `Walkthrough.md` version 2.1: Part A reordered with a "what to study first" list; Lessons 4 to 14 teach the exam in full; 48 lessons and 18 quizzes in all.

---

## 2026-11-03, six separate apps decided; documentation rewritten as version 2.0

Management decided on separate sites for BD, Accounts, Projects (P13), the main Intranet, the Admin dashboard and the MIS dashboard, every database separate, with any app able to fetch another app's data when required. This replaces the one-portal plan of 26 October 2026.

The decision went to four independent reviews (architecture, security, delivery, data). Agreed by all four: one Static Web App and one SharePoint site per app per environment; BD keeps `swa-perfact-intranet` and `bd-pipeline-prod`, so no live data moves; the people-and-roles directory moves to the Intranet site; the six development apps go in a second subscription, since the Free plan allows ten apps per subscription; pull-request previews go off, because they run with production's settings. Where they disagreed, settled as follows. Each app publishes `Share` lists on its own site holding only what others may read, and readers get list-level read grants recorded in a sharing register; no app-to-app API calls and no site-wide grants. Money stays on the BD and Accounts sites, so Projects holds none. Handovers are queues in the receiving app. MIS reads live with an "as of" time and keeps only monthly snapshots. There are eight registrations: one per production app, one shared by the development apps, one for provisioning. Jobs run from a GitHub Actions schedule calling key-protected routes.

The IT Head's answers the same day: he owns every app and approves every change, asking the COO when in doubt, in place of the CSO's sign-off; top management opens MIS and it shows money; the Intranet is the umbrella for the homepage, links to every app and the forms; everything stays free where possible, inside the ₹500 Azure budget; the code stays private in his GitHub account; none of the lesson changes from Lesson 3 onwards has been made, so GitHub `main` at `cdb2daf` is current; none of the drafts has changed. GitHub Free private repositories have no protected branches or deployment approvals, so production deploy tokens are kept out of GitHub and only the IT Head releases.

What the code at `cdb2daf` showed. 33 Graph filters write request values straight into the query; only `client-context.js` escapes them. `mint.js`, `roles.js`, `settings.js` and `pipeline.js` read only the first 999 rows, so client matching would start creating duplicates once a register passes 999. The Admin draft was moved under `app/` on 28 October 2026, so the BD site publishes its code, default password included; the draft also has columns for Wi-Fi passwords and licence keys. The BD workflow deploys every push to `main` and builds a preview with production's settings for every pull request.

**The repository was readable without sign-in again** (made public for a while by the IT Head, who is making it private). Its history holds the billing CSV with P-Codes, values and staff addresses, and `docs/docs_v1` and `docs/docs_v2` with copies of this logbook. Purging those paths is P0.2.

Verified on Microsoft Learn: Global Administrators bypass "Assignment required" on an enterprise application, so daily work is done from a non-admin account; a list-level grant breaks permission inheritance on that list, so owners are granted `write` on their own shared lists explicitly, tested on development first.

The documentation set was rewritten as version 2.0 (PRD, Architecture, TRD, AppFlow, BackendSchema, Design, Rules, Phases, ImplementationPlan, README, ids.md v0.3). Correction made during the rewrite: apps read the Intranet directory under list-level grants on its five directory lists, not a site-wide grant, so no other app can read `FormSubmissions`. Phases are now P0 to P8; Accounts goes live in the week of 25 January 2027 and MIS completes on 29 May 2027, while the Apps Script switch-off on 1 May 2027 holds. `Walkthrough.md` was rewritten as v2.0 the same day: what to study in eight tiers, 40 numbered lessons following the v2.0 steps (the urgent safety work first, as Lessons 1 to 3, then orientation), 13 quizzes, a debugging table and routine tasks for six apps, and quiz answers. Teaching restarts at Lesson 1, since none of the v1.0 lessons was carried out.

An independent review of the v2.0 set found 18 problems, all corrected the same day. The most serious: `docs/ids.md` at commit `304cf26` (24 August 2026) holds a client secret value, which stayed in the history after the file was removed and was readable while the repository was public. The IT Head was told at once to rotate and delete it and to check the service principal sign-in log; the purge list now covers `docs/ids.md` and `docs/Memory.md`. Also corrected: a site-level grant needs `Sites.FullControl.All`, so the IT Head makes site grants and `grants.js` only list grants; all ten share lists are created empty in P1 so grants never wait; the grant test uses a temporary registration, since `Perfact Dev` can write everywhere on development; "taken up" means an Admin Head is named, and opening a page never creates records; the nightly republish covers changed projects plus a weekly full pass, with a heartbeat list for freshness; the account owner in Accounts is the team head, with a capacity that sees no amounts; releases need a tag signed by the IT Head, since GitHub Free cannot protect `main`; development mail goes only from a test mailbox; README is CONFIDENTIAL and stays out of the repository; the Intranet starts after the BD freeze, so the TF01 pilot moves to late January 2027.

---

## 2026-10-30, management deck

A 15-slide deck on the phases and workflow, in the Perfact playbook style with speaker notes and the INTERNAL footer, prepared for management. The decision of 3 November 2026 followed its review.

---

## 2026-10-28 to 2026-10-29, handover terms in the mail; teaching walk-through

The BD03 mail left out "Travelling borne by", "Overhead expenses borne by" and "Terms and conditions". The values were saved in `HandoverRegister` but never passed to `sendHandoverFiled`, and the mail had no section for them: the same gap as remarks on 15 October. `handover.js` now passes the three fields, and the mail shows a Terms section between the milestones and remarks, hidden when all three are blank. Lesson: when a field is missing from a mail, check both what the Function passes and what the mail builds.

`Walkthrough.md` rewritten as version 1.0: what to study in seven tiers, an orientation phase (L0) on how the live system works, every step of P0 taught in full with quizzes, outlines for P1 to P7, a debugging table and routine tasks for whoever runs the system later, and quiz answers. Working method agreed: each step is taught as concept, do, check, gotcha, then a note here in the student's own words. P0.1 and P0.2 come first, before orientation.

Position at the end of 29 October: the repository is private (a signed-out read is refused); the history purge is not yet confirmed. Lessons 2 and 3 (secret rotation, the development identity) were taught, and the IT Team Lead chose to carry them out later and move on to orientation. Until then, Adarsh's and Ayush's secrets sit on the production registration and can write to production; this stays an open item in README (items 1 and 2).

---

## 2026-10-27, documentation rewritten for the whole intranet; repository found public

Every document rewritten as version 1.0 for the whole intranet (PRD, Architecture, TRD, AppFlow, BackendSchema, Design, Rules, Phases, ImplementationPlan, README), from the repository at `24e9809`, the COO's P13 package, the CSO's Accounts draft, the Admin inventory draft, the design language 2.1 and the legacy database export `intranet_db_prod10`. Agreed today: the product is "Perfact Intranet", one portal with sections for BD, Projects, Accounts, Inventory, Forms and MIS; the documents live in `docs/`; Accounts' scope is the CSO's draft, with figures loaded from Tally or Tally's Excel exports; the P13 package of September 2026 is current; the design language 2.1 is the latest; the IT Team Lead leads every section with the IT developer's help.

**The repository is public.** It cloned without any sign-in, and its history still holds `billing-starts-for-accounts.csv` (added 7 October in `3e0e708`, removed from the tip 13 October in `86a9013`). Making it private and purging the history is P0.1. No secret is in the current files. The `docs/` folder had never been committed, although `tokens.css` points to it.

What the sources showed. **Legacy forms:** 87 pages, of which 50 work and 37 call a server function that does not exist; ten forms carry 65 per cent of the last six months' non-BD use; the audit log labels every row WPF01, so the submissions ledger is the only usage record; the web app accepts anonymous submissions. **P13:** thirty points where the package's own sources disagree, recorded for the COO; it lets Admin Heads read billing, against the BD rule that delivery roles never see money (README, decision 3). **Accounts draft:** numbers issued in the browser; routing by first names; workflow, authority and three-person checks only partly on the server; audit events accepted from the browser; notices queued and never sent; every record sent to every user; a 1.1 MB built page without its source; mapping errors in payment terms, billing registration and stage. The draft is kept and hardened (ImplementationPlan.md, P3). **Design language:** the zip named v2 holds version 2.1 of 9 October 2026; Design.md now follows it, self-hosting Fira on the web with Aptos as the fallback, which supersedes the 10 October note about keeping Aptos; the app's amber buttons fail contrast at 2.75:1.

Gotcha: the legacy sequences sheet still reads 4095 while production issues from 4096, so the legacy BD01A page must never be used again; closing the legacy BD pages is P0.12.

---

## 2026-10-26, billing start refused for a long link; platform decided

A billing start failed on 26 October 2026 with "Something went wrong. Nothing was saved." The work order link was a 474-character SharePoint address in a single-line column that holds 255. Workaround given to BD: "Copy link" in SharePoint gives a short link. Fix planned in P0.5: the link columns become multi-line, single-line fields are checked for length with a clear message, and the error says whether anything was stored, since "Nothing was saved" may not be true once the first write has succeeded.

The platform question went to four independent reviews (maintainability, security, platform and cost, management and users), then to decisions. One portal app, one SharePoint site per environment, the Free plan. Accounts is a tracker beside Tally Cloud, on the same site, hidden and protected by `UsersRoles` checked on the server. The Admin inventory draft is rebuilt inside the portal on Microsoft sign-in. MIS computes from the lists and keeps no database. Scheduled jobs go into a small separate Functions app when needed. Learned, correcting earlier notes: managed Functions answer web requests only, so timers could never have run there, whatever the health of `AzureWebJobsStorage`.

The IT developer committed the Admin inventory draft as `admin-dashboard/` (`24e9809`).

---

## 2026-10-23, EIA template package reviewed; fractional project duration

Reviewed the formatting team's EIA Word template, the TA training deck, the UID guide and the design playbook. Found: chapters 6 and 10 swapped against Appendix III of the EIA Notification 2006; US Letter page size instead of A4; a .docx rather than a .dotx; navy headings and black text against the playbook's green; two versioning schemes (R0 and the UID's 00 to 07); a table captioned as a figure; "repeat header row" set on one table only; and no check for leftover placeholders in the QC list. An advisory mail to the EIA teams was drafted; the deck's "No exceptions" line should be softened to match.

BD01B's duration in months already accepts fractions such as 0.25 for a week: the form's own check and the server only require a value above zero. The input's `min="1" step="1"` suggests whole months; changing it to `min="0.05" step="any"` on BD01B and BD02a was recommended. SharePoint's own list view may show such a value as 0, since the column displays no decimals; the stored value is right.

---

## 2026-10-15, remaining plan, Accounts draft, BD03 remarks

Listed what remains of the BD plan, and prepared the week-by-week management timeline from 12 October 2026 to 1 May 2027: BD finalisation and migration in October, Accounts live in early January, P13 and the intranet alongside, the Diwali and Christmas weeks light. Reviewed the CSO's Accounts draft for the first time; its problems are recorded under 27 October. Received the COO's P13 package.

BD03 remarks were saved but missing from the handover mail; the handover now passes them, the mail has a Remarks section, and links in every mail keep their line breaks. Committed by the IT developer with a `local.settings.json.example`. The IT Team Lead committed removal of uploaded files from the project page.

---

## 2026-10-13 to 2026-10-14, deleted files and mail subjects

Files deleted directly in SharePoint still showed on the project page and opened to a 404. The documents list is now checked against the P-Code's folder, and a remove action (BD, Admin, CSO, COO) moves a file to the recycle bin with a reason and a `ChangeLog` row. The billing-starts CSV was removed from the repository's tip, but not from its history. On 14 October the form code was added to every mail subject.

---

## 2026-10-12, documentation brought up to date

All nine project documents rewritten from their July versions to the system as built, plus a new `docs/README.md`. Rev D of the organisation instructions (October 2026) moves review status, open decisions and verification items out of documents and into one README, so the documents no longer carry draft lines, verification tags or reviewer names; control tables name roles, and each document states its classification. `BackendSchema.md` is now written from the provisioning files, so it lists what exists, with planned and dropped lists set apart. `Walkthrough.md` is unchanged: it remains the study syllabus, and its build order is superseded. The 11 September entry, written at the time but never committed, is restored below.

---

## 2026-10-10, corporate design systems reviewed

Compared Design Language v1, Design System 2.1 (the CSO's draft of 9 October) and the app's own tokens. Version 2.1 is far more complete: a brand book, number and date style, ten-step colour ranges, 148 purpose-named tokens, components, governance. Every text colour in it passes 4.5:1 in both themes, checked by calculation.

Two findings matter. **Fira, its proposed typeface, is not on Microsoft's published cloud font list**, which does include Aptos and Nirmala UI; at best it is a hidden compatibility font, not selectable from the menu. And **the app's orange accent appears in neither system.** Also raised: print colours dropped, WCAG 2.2 downgraded to 2.1, dark mode switched manually only rather than following the device, and inconsistent version numbering. Plan: move the app onto 2.1's tokens after the typeface decision, keeping Aptos.

Gotcha, about my own reporting: I first said 2.1 "uses a manual switch", which was inferred from the code, not stated in the documents. Say where a conclusion comes from.

---

## 2026-10-05 to 2026-10-09, BD team feedback on BD02 and BD03

Three points from BD, all fixed and verified locally. **Links were plain text** in every mail, because each row escaped its value; rows now escape and then turn web addresses into links, so typed markup still cannot become HTML. **The client phone was missing on BD03**; it now appears in the handover mail and in a read-only client panel on the handover form, drawn from the contact captured at the lead, never retyped. **The work order link was missing from the billing mail** because BD uploads the file rather than pasting a link; the mail now lists uploaded work orders, purchase orders and client confirmations alongside any typed link.

Team heads file handovers, so the client lookup now admits them, but strips the tax numbers and PR mode for every role outside BD, Accounts and management. The panel's styles moved into its module, so a form needs only the import.

Also: milestone **details** were saved but never mailed; added. On mail sender names: Outlook shows the mailbox's directory name to internal recipients whatever the message says, so "BD02" as a sender needs a mailbox. Recommended one "BD Pipeline" shared mailbox with form codes in subjects and reply-to set to the filer, rather than a mailbox per form.

---

## 2026-10-04, full export of production

New read-only `export-lists.js`: every list to CSV and JSON under a gitignored `exports/`, money columns with a lakh column beside them, a byte-order mark so Excel reads Unicode. First run on production: 20 lists, 246 rows. Cross-checks held: 12 ledger rows are exactly 5 billing starts plus 7 milestones; 40 projects share 35 clients. A run in a fresh terminal sent an empty `--site`, which reached Graph as a malformed address; the script now refuses an empty `--site`. The other three scripts need the same guard.

---

## 2026-10-01, a client secret appeared in chat

A developer's `local.settings.json`, pasted to diagnose a role error, contained the client secret. **Open: rotate it**, in the order new secret, production, every developer, then delete the old. The role error itself: local copies use the development site, which keeps its own `UsersRoles`, so a person added only on production has no role locally. A development-only app registration would make a leaked developer secret harmless to production.

Also proposed: **separate works within one job**, each with its own value and its own milestones totalling 100 per cent, with the values entered at billing start so team heads never see them. Waiting on BD to confirm each work's value is known at billing start.

---

## 2026-09-29, BD02 for Accounts, and the billing bug behind it

Accounts asked for client name, company, email, GST, PAN, TAN, PG GST and PR mode in BD02. Most were already captured; **none reached the mail**, and Accounts reviews from the mail. Built: one shared client lookup from the registers; a read-only client panel on both BD02 forms; GST, PAN and TAN format checks, with the GSTIN required to contain the PAN; tax numbers offered from the client's previous project, labelled as carried over; full client and tax sections in both mails. "GST treatment" relabelled "Perfact GST registration (PG GST)".

**The bug that mattered more:** `billing.js` called `refreshStage` without importing it. Every billing start saved its acceptance and ledger rows, then threw, so the stage never moved, the mail to Accounts never went, and the user was told "Nothing was saved". Proved by running the old file against in-memory registers. Fixed. The production backfill then moved PR274141 to Won. Four billing starts never reached Accounts (PR274096, PR274125, PR274129, PR274141), listed with the new `list-billing-starts.js`. **All four carry placeholder references, "NA" or "-"**, so the reference rule is being satisfied with nothing; a check refusing placeholders is planned.

Deployment went out without the local browser test and before the CSO's sign-off; he is to be briefed. `.DS_Store` was committed and is now ignored.

**The COO's P13 Project Desk.** He had a working model built as a Claude artifact and asked for a platform view. Recommended building P13 inside this app rather than on Dataverse or Azure SQL, since the project register, handover and ledger already exist here; two systems would mean double entry and two billing records. Noted for the pilot: the model accepts only PE P-Codes, treats Fountain and Spring as unmapped, keeps its data in Claude's artifact storage, simulates roles, and reads only the first 1,000 records of each type. On **Zoho**, recommended this app as the single place for leads, an audit of what BD still uses in Zoho, and a decision at renewal.

---

## 2026-09-24 to 2026-09-27, the intranet homepage

Designed a new homepage to an Apple-like brief: translucent bar, one large greeting by first name, search opened with `/`, three primary tiles, resources as grouped lists, the team. The hero is a topographic sheet with a stream, tributary, survey stations and grid crosses, drawn once and settled within three seconds; it shows no data. Added the person's Microsoft 365 photo through Graph with `User.Read`, silent only and cached per session; the company logo in the bar; and favicons cut from the logo's tree.

**Gotcha:** Perfact display names end in a designation, "Pranav Mathur TL/ UPSTREAM/...", so initials taken from the last word gave "PT". Names are now cleaned of everything after the slash, honorifics and trailing capitalised words. A found background SVG contained invented pH, air-quality and canopy readings and US coordinates; its ideas were used, none of its content.

---

## 2026-09-23 to 2026-09-24, BD03 for the delivery teams

Management: the delivery side must not see the contract value. Removed from the handover mail, and **from the success screen and the API response**, since a team head can file a handover; milestone amounts went too, because they add up to the value. Milestones now show percentage, timeline and details.

Merged Ayush's dropdown version of BD03 with four fixes. Lists are generated verbatim from the legacy `config.js`, which caught a retyped name ("Alok Agrawal" for the legacy "Alok Agrwal") that would have broken the email lookup. Choosing a person fills and locks their email; two coordinators have no email in the legacy map and stay editable. "Others" asks what it means. EAC became a dropdown of 52 values. The mail gained company, project name, location and contact. **The project is named at handover**, since the lead form records only the activity and `ProjectName` had been holding it.

---

## 2026-09-16 to 2026-09-18, production in real use

**A lead failed for one company.** A long activity description went into `ProjectName`, a single-line column limited to 255 characters, so the project write failed after the group, customer and contact had been created. Fixed by truncating to 250. The user retried with "1" appended to the company name, leaving a second orphan set; both cleaned up. The error had said "Nothing was saved" when three records had been; that message must only be used when true. Minting is not atomic, so validation should catch anything that can fail before any write.

**Monitoring.** Created `appi-perfact-intranet` (registering the `microsoft.operationalinsights` provider by hand) and connected it. Then found that no `context.log` line ever arrived: `host.json` had no log level. Set to Information. The host also reports `AzureWebJobsStorage` unhealthy every fifteen minutes, harmless now, blocking timers later.

**The board showed Negotiation for a won project.** `handover.js` passed the raw Graph item to `refreshStage`, so it looked up evidence for an undefined P-Code and quietly changed nothing. Fixed, and `backfill-stages.js` gained `--site`. **Open:** production P-Codes such as PR274096 sit inside the legacy system's range; confirm the counters cannot collide.

Also built: the intranet forms directory, all 87 forms in ten groups with search, linking to Apps Script. Advised a custom domain rather than a redirect, adding the sign-in address before the DNS change.

---

## 2026-09-15, production site and the unified mail

**Production site created**, `bd-pipeline-prod`, with `manage` granted. The first dry run read the development site: `provision.js` had lost its `--site` override in an earlier rewrite and silently used local settings. Rewritten with the order settings, then override, then `graph.js`, which captures the site ID when it loads, and a line confirming the override. Provisioned nineteen lists, seeded `Sequences`, `Settings`, `UsersRoles`, and `PipelineStages` by hand. Production's `SITE_ID` changed in Azure only.

**Mail rewritten** into one module for all eight stages plus lost and reopen, keeping legacy recipients where they existed. Wiring it in found three endpoint faults: calls without imports, a call at module scope, and two imports misspelled with a lower-case letter, each of which would have failed only when the line ran. The handover copies the Operations Council in place of `priority.wg@`.

**Merged Ayush's work** after both of us committed to `main`: search and a stage filter on the dashboard, P-Codes locked on stage forms, and the lead form renamed `leads-new.html`. Resolved by keeping the newer side of each file and his additions. Branches and pull requests from now on.

---

## 2026-09-11, management inputs: documents, lost path, four tabs

Three requests from management. Two built today; editing deferred pending a decision.

**The Lost path.** `WinLossRegister`, `functions/lost.js`, and a confirmation dialog on the project page. A category and a sentence are both required: the category can be counted, the sentence explains, and the note's question, why a thousand leads went nowhere, needs both.

Three decisions in it.

- **The stage is left where it was.** Only the status changes. "Lost at Negotiation" tells you far more than "Lost", and it is what lets the analysis say where in the funnel we fail.
- **A won project cannot be marked lost**, and the refusal says why: a client withdrawing after acceptance is a cancellation with a billing position to resolve, not a loss.
- **What we had quoted is captured at the point of loss**, so the analysis can ask whether we lose at a particular price rather than only how often.

**Four tabs on the landing page.** What needs doing, Pipeline board, Lost, Closed. The lost tab leads with two tally boxes, why we lost and where in the funnel, before the list. Management asked for a tab; the note asks a counting question, and fifty rows answer it no better than the present system does. Each tab loads once and stays, since none of it changes minute to minute.

**Document uploads.** `ProjectDocuments`, `functions/documents.js`, and a panel on the project page. One folder per P-Code in the site's default library. Free-text labels rather than modelled negotiation rounds, on Pranav's call that rounds would be overkill for what is really a filename problem.

Points worth keeping.

- **This endpoint reads bytes, not JSON**, because base64 inside JSON inflates a file by a third. Metadata therefore travels in the query string. It is the only call in the app shaped this way, and `api.js` gained a `postBinary` for it.
- **Graph's PUT to a drive path creates intermediate folders itself**, so there is no separate folder-creation step and no race between two people uploading to a new project at once.
- **4 MB ceiling**, refused with a clear message. Beyond that Graph needs a chunked upload session, which is real machinery for little gain on a proposal PDF. An honest refusal beats an obscure failure at the limit.
- Stored names carry the type and a timestamp, so a folder stays readable and two files called `proposal.pdf` cannot collide. Labels carry the human meaning.

**Editing, deferred with a decision taken.** Management asked for edits to submitted entries. Agreed: **admin only for now**, other precautions later. Raised in response, and still open:

- The seven identity fields must stay locked. Editing them means a wrong P-Code or a re-mint, and re-minting breaks every join and contradicts the note.
- An edit must re-run the gates. Otherwise editing becomes the way around the margin floor, and within a month it is how every thin proposal gets through.
- **`ChangeLog` was provisioned alongside the other lists**, because a change log cannot be retrofitted: every edit made before it exists is permanently invisible, and "the margin was changed from 22 per cent to 9 by someone on Tuesday" is precisely what an auditor asks.
- Nothing should be editable once a project is Closed or Lost.

**State.** Nineteen lists, twenty endpoints, nine forms.

**Next.** The edit capability, then the TF07 and TF22 bridge.

---

---

## 2026-09-10, eight stages, approval record, and the sent action

**Eight stages, replacing six.** Pranav added Proposal Under Preparation and Proposal Under Review. This resolves the discrepancy between PG/IMS/BP-002, which mentions an eight stage funnel, and T3-NOTE-001, which specifies six, and closes PRD decision 3.

| #   | Stage                      | Evidence that puts a project there     |
| --- | -------------------------- | -------------------------------------- |
| 1   | Lead Identified            | BD01A only                             |
| 2   | Qualification              | A review requested, not yet answered   |
| 3   | Proposal Under Preparation | Approval recorded, no quote ladder yet |
| 4   | Proposal Under Review      | Quote ladder set, not yet sent         |
| 5   | Proposal Sent              | SentToClientAtIso written              |
| 6   | Negotiation                | Final commercials agreed               |
| 7   | Won and Onboarded          | Acceptance or handover                 |
| 8   | Delivered and Closed       | Closure filed                          |

The boundary between the two new stages is BD01B: approved but no ladder means the proposal is being written; a ladder that has not gone out means it is under internal review. That is also where the CSO gate will sit when it arrives.

**Qualification approval, recorded rather than routed.** `QualificationApprovals` plus `functions/approval.js` and a small form. Kushal's design routes this through Outlook; that is deferred, so the approval happens in conversation and this records that it happened. Deliberately a record rather than a workflow: when routing arrives it writes to the same list and nothing downstream changes. `ObtainedHow` carries an `InSystem` value from the start so routed approvals stay distinguishable from hand-captured ones, which is impossible to reconstruct later. `ApprovedByName` is free text, because a verbal approval from somebody outside UsersRoles is still a real approval.

**The sent action.** `functions/proposal-sent.js` writes one field, so it is a button on the project page rather than a form. It can be back-dated, because the package goes out before anyone opens the system, and it refuses when there is no opening quote, since "sent" with nothing to send is meaningless. This is the only thing separating "we have written a quote" from "the client has it".

**A migration problem worth remembering: a stage was renamed in meaning, not in name.** Under six stages, "Proposal Sent" was derived from simply having a quote ladder. Under eight it requires evidence the package went out. Two projects stored as Proposal Sent under the old rule were therefore syntactically valid and semantically wrong, and the never-move-backwards guard would have preserved a claim that a quote had reached a client when it had not.

The answer was a deliberate one-off `--allow-backwards` flag, named so its purpose is obvious, used once. Not a weakening of the guard. Next time a stage list changes, this is the pattern.

**A defect in the backfill, found by that.** The dry run called `deriveStage` directly and skipped the guard, so it reported moves the real run would refuse. A dry run that disagrees with the real run is worse than none. Both now share `planStage`, which decides without writing.

**Two failures from the same cause.**

1. `NEXT_ACTION` was removed from `lib/pipeline.js` when the next action moved to being derived from steps, but `functions/pipeline.js` still imported it. JavaScript gives no warning: the import silently becomes undefined and fails only when the line runs. Defence is to grep for the old name after changing what a module exports.
2. `lib/pipeline.js` and `lib/work-list.js` each built their own step list, so a project could show one thing on the board and another on its page. `pipeline.js` now imports `stepsFor` from `work-list.js`. Duplicated derivation of the same fact is an inconsistency waiting to happen.

**Patch failures reached four today**, all because Prettier reformats on save and multi-line anchors stop matching. Standing rule: single-line changes by hand, everything else as a whole file. Separately, heredocs containing `((` are interpreted by zsh even with a quoted delimiter; writing files through a Python raw string avoids it.

**State.** Seventeen lists, fifteen endpoints, eight forms. Tests: 50 golden identifier rows, 32 commercials, 25 quote ladder, 26 reconciliation, 22 stage derivation, 17 next action.

**Noticed, not chased.** `PW304130` carries FY 30 in its P-Code while everything else reads 27. Either a stray test entry or something to check in the lead form.

**Next.** The Lost path, negotiation rounds, and the TF07 and TF22 bridge.

---

## 2026-09-02, BD01B, the state machine, and the work list

**The state machine, and the principle behind it.** Stage is now **derived from the records that exist**, not from a field somebody maintains. `lib/stage-machine.js` gathers evidence, derives the stage, and updates the stored field only when the two disagree. The stored field remains because the days-in-stage clock needs to know when a stage was entered, so storage is a cache of a computed truth. Two guards: it never moves a project backwards, since silently undoing a deliberate action destroys trust; and a Lost or Closed project never moves at all, since a late record must not resurrect something deliberately closed. 10 tests. `provisioning/backfill-stages.js` recomputes every project and is safe to re-run.

**BD01B, the quote ladder.** `lib/quote-ladder.js`, 25 tests. PBL is the base cost summed from the same ten fields as BD02a, so the two forms cannot disagree about what a project costs. PBL2 is the floor, PBL3 the opening ask. Also computes `negotiationRoom`, the gap between what we ask and what we will accept, which is what a BD person actually wants before sending a quote.

**Binding against advisory, a distinction worth keeping.** The _ordering_ rules are binding and refuse outright: a floor at or below cost would be quoting at a loss, and an opening ask below the floor starts the negotiation already conceded. Both are arithmetic mistakes, not judgements. The _margin and velocity_ checks here are advisory only, because nothing has been agreed yet and there may be good reason to open low. The binding gate stays on BD02a against the agreed figure, since that is the number the firm is held to.

**One proposal row per project.** BD01B creates it with the ladder; BD02a updates the same row with the agreed figure rather than creating a second. Verified: cost 70, floor 85, asked 100, then agreed 95 on the same record `PRP-00003`, margin 26.32 per cent, with the ladder intact.

**Three defects found and fixed while wiring this up.**

1. `refreshStage(project)` was passed the raw Graph item, whose columns sit under `fields`. `syncStage` reads `Stage` and `Status` at the top level, so it saw neither: every project would have looked like a fresh lead and a Lost one would have been resurrected. Nothing would have errored. Shape mismatches between what a function expects and what it receives are the most common cause of silently wrong behaviour in JavaScript, precisely because nothing checks.
2. BD02a wrote `PBL2Minimum: Number(payload.pbl2Minimum) || 0`, and since its form does not collect those fields, an update would have written zero over the floor and opening quote BD01B had set. Silent data loss, surfacing months later when somebody asks what we originally quoted. Those rungs are now touched only if the caller actually sent them.
3. The escalation check ran after the proposal serial was allocated, so a refused submission burned a number. Moved before.

**Next action derived from steps, not stage.** A stage is a coarse label covering several actions, so a lookup keyed on it told a project with billing and handover complete to go back and start billing. `lib/next-action.js` walks the steps, finds the furthest one done, and returns the first outstanding step after it. Work overtaken by events is not work. 12 tests.

**Work list, six reads regardless of project count.** Accuracy needs step evidence from six registers. Six reads per project would be 600 Graph calls for 100 projects, which throttles. `lib/work-list.js` reads each register once for everybody and indexes by P-Code in memory, firing the six in parallel, and paginates on `@odata.nextLink` since `$top` caps at 999. Ordered by longest wait first, because that is what a work list is for. A BD executive sees their own projects by default with an `?all=1` escape; management roles see everything, since a list of eighty other people's projects is a report rather than a work list.

**Endpoints added:** `pipeline/work`, `pipeline/board`, `pipeline/project`, `proposal`. Eleven functions.

**Next.** The BD01B form, then the work list page as the landing view with the board as a second view.

---

## 2026-09-01, Stage 5 complete: billing start, handover, reconciliation

**Three endpoints and two forms.**

- `startBilling` writes the acceptance record and opens the ledger with a single `BD-WorkOrder` row. One acceptance per project, enforced: a second attempt returns the existing record, because two commitment rows would double the committed figure and every later reconciliation would report over-invoicing that was not real.
- `fileHandover` writes the handover, its other-persons rows, and the billing milestones, seeding a `BD-Milestone` ledger row for each. Requires billing to have been started, returning 409 otherwise, since milestone amounts are a percentage of the work order value.
- `reconcileLedger` reads the ledger for a P-Code and returns the position plus any findings.
- Forms: `app/billing/start.html` and `app/handover/new.html`.

**Verified.** Billing start returns 201 then 200 with `duplicate: true`. Milestone percentages not totalling 100 are refused. A valid handover produced three milestones at 30, 40 and 30 lakh. Reconciliation then reported committed 100.00 lakh, scheduled 100.00 lakh, `clean: true`, no findings. That is the two independently written halves agreeing, which is the point of the dual-sourced design.

**Rules enforced rather than documented.**

- Milestone percentages must total exactly 100. A schedule summing to 90 means a tenth of the contract is never billed and nobody notices until the project closes short.
- The last milestone takes the remainder rather than its exact percentage, so rounding cannot leave the schedule a few paise short and trigger a false `schedule_mismatch`.
- Delivery pool is constrained to the seven that work with clients, so the correction Pranav made to Kushal's list is enforced in code.
- A tax number field is disabled until its availability flag is ticked, so the two cannot disagree.
- Verbal acceptance is permitted, but then a reference becomes mandatory. "Verbal, no reference" records nothing an auditor could follow.

**Defect found and fixed.** Milestones and ledger entries shared the `ledger_serial` counter, so term IDs came out as TRM-000002, 000004, 000006. No duplicates and nothing broken, but neither series was contiguous and someone would eventually ask what happened to TRM-000003. `term_serial` added.

**Interface note.** The handover form shows a running percentage total that turns red until it reaches 100. Discovering at submission that a schedule adds to 90 means re-reading every row to find the gap; seeing it while typing does not.

**Where the build stands.** A project can travel the full distance in the new system: lead captured with a minted P-Code and deduplicated identity, commercials computed and gated, acceptance recorded, ledger opened, work handed to a delivery pool, milestones seeded, reconciliation clean. Thirteen lists, eight endpoints, four forms.

**Deferred, by decision:** qualification approvals and the seven-day clock, the CSO approval gate (offline for now), the proposal package and its PDF route, negotiation rounds, the production site separation (B12), removing `Mail.Send` from Entra, and the remaining reference masters.

**Next.** The TF07 and TF22 bridge, which is what makes the delivery half of the ledger start producing rows and the reconciliation start finding things. Then the dashboard.

---

## 2026-08-25, Stage 5 registers and the reconciled ledger

**Built.** Five new lists: `AcceptanceRegister` (how and when the client accepted, plus the tax identity split out of BD02), `ExpenseLedger`, `HandoverRegister`, `HandoverPersons`, `BillingMilestones`. Thirteen lists now on the dev site. `lib/reconcile.js` compares the two halves of the ledger; **26 tests pass**.

**BD02 split, on Kushal's design.** The commercial close stays at Stage 3; the tax identity and won-project documents move to Stage 5, where they actually exist. A form that asks for a work order number before a work order exists teaches people to leave fields blank, which is the habit that produced the five per cent margin problem. Handover stays a separate form from billing start, since Accounts fills one and the delivery team head fills the other.

**Pranav's ledger design, which is better than what I proposed.** Rather than one ledger, the list holds independently sourced rows and the reconciliation compares them:

| Source           | Written by                   | Means                               |
| ---------------- | ---------------------------- | ----------------------------------- |
| BD-WorkOrder     | BD at billing start          | The client committed to this total  |
| BD-Milestone     | BD at handover               | This much is expected at this point |
| TF07 / TF22      | Delivery, via the bridge     | Delivery says this is billable now  |
| Accounts-Invoice | Accounts                     | We raised invoice number X          |
| Manual           | Admin, with a mandatory note | A correction, and why               |

The `Accounts-Invoice` row links back through `AnswersEntryID` to the TF row it answers, so the delay between "billable" and "billed" is measurable. That distinction was Pranav's: TF07 and the Accounts entry are different events by different people, and the gap between them is itself a finding.

Kept as **one list with a Source column** rather than two lists. The independence that makes reconciliation trustworthy comes from who writes each row and from where, not from which list it sits in. Two lists would mean every query joins across them and every report could read one half and believe it had the picture.

**Four findings the reconciliation produces:** over-invoiced against the work order (high), milestones not summing to the work order (medium), billable with no invoice raised (low, rising to high past 21 days), and an invoice answering no trigger (medium).

**Design principle worth keeping.** Findings carry a severity, not a pass or fail. A schedule mismatch may be an agreed scope change; an untriggered invoice may be an advance. These are things a person should look at, not verdicts. Software that declares errors where a human sees a legitimate exception gets switched off within a month, and then catches nothing. The two most important tests assert **silence**: an ordinary part-billed project and an empty project must both produce no findings.

**Process change.** New lists now go in their own file (`schema-stage5.js`) which the main schema imports, rather than being patched into `schema.js`. This removes the duplicate-definition problem that bit twice today, because there is no patch to apply twice. The wiring patch itself checks whether it has already run.

**Next.** The two Stage 5 forms: billing start and technical handover.

---

## 2026-08-25, B5 deferred, B6 built: the commercial gates work

**B5 deferred by decision.** Qualification approvals need reviewer addresses that are not yet settled, and Power Automate, and a timer. Pranav chose to skip it and take B6 instead, which needs nothing from anyone else and addresses the problem the Tier 3 note was written about. The two B5 lists and the stage machine were drafted but not completed; approvals slot in later without rework, since a flow would only write to QualificationReviews and call the same state machine.

**Site separation deferred to B12 by decision.** Both deployments continue on `bd-pipeline-dev`. Reasoning and the seven cutover steps are in `docs/ids.md`. Two conditions were attached: no real BD lead may be entered in production until the second site exists, and B5 reviewer addresses must point at Pranav during development rather than at real colleagues.

**B6 built and proven.**

- `lib/commercials.js` computes the ten-field cost stack into PBL, derives margin against the quote, computes velocity from duration, and evaluates the twin gates. Pure, no network, fully tested. **32 tests pass**, covering both sides of both gates, the exact boundaries, blank against zero, the revenue decomposition, and integer arithmetic.
- `lib/settings.js` reads the gate bounds from the Settings master and **throws rather than defaulting** when one is missing. A silently defaulted floor is worse than no gate: it looks like control and provides none.
- `ProposalRegister` provisioned, 48 columns, money fields typed with no decimal places so the paise decision is enforced at the database.
- `functions/commercials.js` records commercials, refusing blind submission and refusing below-floor proposals until an escalation reason is supplied.

**Verified against the live system's actual failure.** A submission carrying only a quote and a duration, which the legacy code accepts, is refused here naming all ten cost fields. A below-floor proposal returns `escalation_required` with the computed figures in the message: "Margin 5.88 per cent, velocity Rs 8.50 lakh a month. State why this should be pursued."

**Decisions taken.**

- **Margin is computed against the quote**, not against cost, so cost 80 quoted at 100 reads as 20 per cent. Confirmed with Pranav as matching how Perfact reads margin.
- **Above the ceiling does not force escalation.** Kushal's rule names a 15 to 30 band with below-floor escalating before acceptance; he does not say a fat margin needs approval, so that was not invented. Worth confirming with him.
- **Exactly 15 and exactly 30 pass.** Boundary conditions written down rather than left to argument.
- **Escalation is a required step, not a warning.** A below-floor proposal is refused entirely until a reason arrives. A blocked path gets worked around; an escalated one gets a decision.
- **Policy is data, mechanism is code.** The rule that below-floor escalates lives in `commercials.js`; the number 15 lives in a SharePoint row, so Kushal can change it without a developer and SharePoint records who changed it.

**Gotchas.**

- A test whose expected value is not derived independently of the code is worthless. One gate test asserted BelowFloor for a case that was genuinely Within: 100 lakh over 60 months is 1.67 lakh a month, above the floor. Had the expectation been written to match the code, both would have been wrong together and the suite would have looked green.
- A gate test that only shows the failing side does not prove the gate discriminates. Passing cases and the exact boundary were added alongside.
- The schema patch was applied three times, producing three ProposalRegister definitions. Caught by the dry run before anything was written. `provision.js` now refuses duplicate list names outright. This was the third non-idempotent patch problem; whole files from here for anything longer than a couple of lines.

**Next.** The BD02 commercial form, then the CSO approval gate.

---

## 2026-08-25 (later), B4 complete: confirmation mail working, sender scope locked down

**Mail built and working.** `lib/mail.js` sends via Graph as the mailbox appropriate to the form family; `lib/mail-senders.js` holds the policy; `lib/mail-bd01a.js` builds the BD01A message, keeping the legacy subject line and table structure so recipients who have had hundreds of these see continuity. Recipients unchanged from the legacy system: `glacier@` plus the submitter, cc `info@`. Verified on localhost: lead created, mail received.

**Sender policy, set by Pranav.** `support@perfactgroup.in` for BD, Accounts and HR. `admin@perfactgroup.in` for everything else, so TF, WPF, MPF, FQ, FR, ADM, SF and CF. Both are real mailboxes. Held as environment variables with the family mapping in code, since the mapping is a stated policy rather than a tunable value.

**Design point worth keeping.** Mail failure never fails the operation that triggered it. A lead that saved has saved; losing a notification is a smaller problem than telling someone their submission failed and having them enter it twice. `send()` reports rather than throws, and the response carries `mailSent`.

**Mail.Send scoped, both routes, both verified.** Without restriction the app could send as any of 120 mailboxes. Now:

- Application Access Policy restricting the Entra grant to a mail-enabled security group holding only the two service mailboxes. Verified Granted for both, **Denied** for a staff mailbox.
- RBAC for Applications granting `Application Mail.Send` within management scope `IntranetSenders`. Verified `InScope: True`.

Full detail, including the enterprise-application object ID and the removal sequence, is in `docs/ids.md`.

**Still open on mail.** `Mail.Send` remains consented in Entra, so RBAC is not yet the sole grant. Removing it is the cleaner end state but must wait until mail is proven in production, and allow two hours before treating a post-removal failure as real.

**Gotchas.**

- PowerShell is not zsh. Microsoft documentation is overwhelmingly PowerShell; `brew install --cask powershell`, then `pwsh`. Verb-Noun commands, `-Parameter` arguments, backtick continuations, and the backtick must be the last character on the line. When a pasted block misbehaves, collapse it to one line.
- The RBAC cmdlets load into a temporary session module with a generated name, not into `ExchangeOnlineManagement`. If they seem to be missing, the session expired: reconnect. Diagnose with `Get-Command *ServicePrincipal*` and no `-Module` filter.
- `New-ServicePrincipal` needs the **enterprise application** object ID, not the app registration's. Both are labelled Object ID on similar pages, and the wrong one fails silently.

**B4 complete.** Lead capture works end to end: form, validation both sides, role check, identity minting with deduplication, four register writes, idempotency guard, confirmation mail.

**Next.** B5, qualification reviews. Outlook approvals to the LU team and the technical lead, a seven day clock, and the Lost path with a mandatory reason. This is the first phase needing Power Automate and the first needing a timer, which is where the standalone Function App on Flex Consumption arrives.

---

## 2026-08-25, B4 endpoint complete and working in production

**Built.** `lib/validate.js` (server-side rules ported from `validateBD01AServer`, with sector made mandatory since it feeds the ProposalID, and the typed form-filler fields dropped in favour of the verified identity). `functions/leads.js`, the createLead endpoint: verify, resolve role, check permission, validate, mint. `functions/groups.js`, a loose substring search over GroupMaster for dedupe suggestions. `app/lib/vocab.js`, seven controlled vocabularies extracted verbatim from the legacy `config.js` and `BD01A.html`: 4 entities, 37 states, 64 work types, 49 sectors, 18 specifications, plus lead source and customer class. `app/leads/new.html`, the form itself.

**Verified by real calls.** 401 without a token. 400 with fourteen named field errors. 201 with a P-Code on a valid lead. **200 with `duplicate: true` and the same P-Code on an identical resubmission**, so the double-click guard holds and no serial is burned. Search returns nothing below three characters and finds substring matches above it.

**The significant finding, which corrects a hosting decision.** Azure Static Web Apps **overwrites the Authorization header** on requests to managed functions, substituting its own platform token for the internal hop. Our Entra token never arrived: the function saw `iss: {id}.scm.azurewebsites.net`, `aud: {id}.azurewebsites.net/azurefunctions`. This is documented in Azure/static-web-apps issues 34, 275 and 335, open since 2020. It works locally because there is no such layer.

Fix: the token now travels in **`X-Perfact-Auth`**, which SWA leaves untouched. `Authorization` is still accepted as a fallback so direct curl testing works. Security is unchanged; the same JWT is verified with the same signature, issuer, audience and expiry checks. Only the envelope differs.

This matters for the SWA Free versus Standard decision recorded on 20 August. That choice assumed we could validate bearer tokens inside managed functions. We can, but only via a custom header. Anyone revisiting the hosting question will otherwise hit this wall and wrongly conclude the design was unsound.

**Two secondary lessons.**

- A missing environment variable surfaced as "Token failed verification", which sent us hunting in the wrong place. The health endpoint now reports which required settings are absent, without revealing values. Configuration must be set separately in the SWA Environment variables because `local.settings.json` is gitignored and never deploys.
- A truncated token, copied from a browser that had elided the middle with an ellipsis, produced an empty 500 rather than a clean rejection. `verifyRequest` now checks the three-part structure before parsing, and `createLead` has an outer guard so no path can return an empty response without the error envelope.

**Security incident.** The client secret was exposed in a screenshot of the SWA Environment variables page with "Hide values" toggled off. Rotated the same day; the old secret was deleted in the portal, which invalidates it immediately. Standing rule: leave "Hide values" on and reveal single rows only.

**Open.** Production currently reads and writes the **dev** SharePoint site, because the Sites.Selected grant is scoped to the app registration rather than to an environment. Acceptable while nothing real exists; must be separated before B12.

**Next.** The admin@ confirmation mail on lead creation, which is the last piece of B4, then B5 qualification approvals.

---

## 2026-08-24, B1 closed, B2 begun, B3 complete: identity spine working

**B1 closed.** Role resolution added (`lib/roles.js`) reading the `UsersRoles` list with a five minute cache. `whoami` now returns 401 for a failed token and 403 for a verified account with no role or a deactivated one. Verified by setting Active to No in SharePoint and receiving the 403, which demonstrates that authorisation is data rather than code: access is granted and revoked by editing a list row, with no deployment.

**B2 begun.** `provisioning/provision.js` now reconciles at two levels: a list that exists is not recreated, and a column missing from an existing list is added. It never alters or deletes an existing column, because internal names are fixed at creation and type changes lose data. Seven lists exist on the dev site: UsersRoles, Settings, Sequences, GroupMaster, CustomerRegister, ContactRegister, ProjectRegister. The remaining registers and masters are deferred; the runner is proven so adding them is schema entry.

**B3 complete, and this was the phase with real risk.**

1. `lib/ids.js` ports `genProposalIDnPCODE` from the legacy `Code.js`. Five behaviours must never be "improved": the serial is not zero padded, finYear takes the last two characters, `normalizeCode` truncates to three, an empty input yields an empty segment, and segments are variable width so codes cannot be parsed by position.
2. **Golden test built from 50 real BD01A rows** exported from the live sheet on 24 August. All 50 replay byte-identically: three entities, thirteen state codes, eighteen work types, eleven sectors. Held in `api/test/ids.golden.test.js`. If it ever fails, the port has drifted and must be fixed before any new lead is minted.
3. `lib/sequences.js` replaces Apps Script `LockService` with **optimistic concurrency**: read the row with its ETag, PATCH with If-Match, retry on 412. Ten simultaneous allocations produced ten distinct contiguous values with **26 conflicts caught and retried**, so the guard is demonstrably exercised, not merely present.
4. `lib/mint.js` joins them. Identity resolution runs before serial allocation so a failure does not burn a P-Code, since SharePoint has no transactions. Deduplication is **exact match after normalisation**, never fuzzy: a false merge of two real companies is far costlier than a duplicate. Verified that a company differing by case and punctuation resolves to the existing GroupID, CustomerID and ContactID.

**Decisions taken.**

- Dev serial seeded at 4100 against a live counter of 4077. The gap is recorded in the Sequences row note. Production must be seeded from the live sheet at cutover as a scripted step, not guessed at now.
- Group, Customer and Contact IDs use dummy formats `GRP-00001`, `CUS-00001`, `CON-00001`, deliberately unlike a P-Code so the two can never be confused. Real formats come from the Decoder before production; minting lives in one function so it is a one line change.
- Unmatched company names mint a new group flagged for review rather than silently. Worth revisiting with Kushal.
- Sites.Selected needs the `manage` role, not `write`. `write` covers list items; creating a list is structural. Set by DELETE then POST on /permissions, since PATCH is not supported there.

**Gotchas.**

- Graph Explorer mishandles the commas in the site ID form on DELETE and PATCH. Use the path form `{host}:/sites/{name}:` by hand; the ID form is fine in code.
- A permission change can take a minute to propagate, and the failure that follows is a **cached** response with the original timestamp, which looks identical to a persistent failure. Wait and retry once before changing anything.
- Search and replace patches are not idempotent; applying one twice inserts twice. Whole file replacements only, especially with Prettier reformatting on save.
- Excel exports coerce strings to floats: `sector` 71 became 71.0 and `finYear` 2027 became 2027.0. Had the dot survived, `normalizeCode` would have produced 710 and 31 golden cases would have failed.

**Next.** B4, the BD01A lead form itself, which is the first screen a real person uses. `mintProject` is its engine.

---

## 2026-08-20, B0 closed and B1 nearly complete: live site, authentication working end to end

**Built today, all verified working.** Workshop rebuilt from scratch (Homebrew, Git, Node 24, Functions Core Tools v4, SWA CLI, VS Code). Legacy Apps Script snapshot recloned via clasp into `legacy/apps-script`, 97 files, which also settled an open question: BD00, BD01B, BD04 and BD05 do have page files, but no submit handlers exist for BD01B, BD04 or BD05, so those three were never operational in Apps Script and exist only as Zoho originals. Corrected document set committed. Design tokens written to `app/assets/tokens.css` with both themes. Hello page, `staticwebapp.config.json`, health endpoint on Functions v4. Static Web App created on the **Free** plan with continuous deployment from GitHub; live at `https://delightful-hill-04d74c200.7.azurestaticapps.net`. MSAL sign-in against the single-tenant registration, `api.js` wrapper, and server-side JWT verification with a `whoami` endpoint.

**Decisions taken.**

1. **Hosting**: Static Web Apps Free with managed functions for the browser-facing API, plus a separate standalone Function App on Flex Consumption with Node 24 for scheduled work at B5. Reasoning: bring-your-own functions requires the SWA Standard plan at roughly ₹9,600 a year, and buys features our design does not use, since we validate tokens ourselves rather than using SWA's built-in auth. Managed functions are HTTP only, which is why timer work needs the separate app. Flex free grant is 250,000 executions and 100,000 GB-s a month, ample for us. Always Ready must stay at zero, since it carries no free grant.
2. **Money is stored as integer paise**, displayed as lakh and crore, converted once at migration from the lakhs the live forms capture. Taken as an IT call, to be noted to the CSO.
3. **Node 24, not Node 20.** Pranav checked and was right; Node 20 reached end of life in April 2026. Consumption plan caps at Node 22 and retires September 2028, which is the other reason Flex is the forward path.
4. **Azure billing** proceeds on the interim personal instrument as recorded on 1 August; correction still due before live BD data.

**Gotchas worth keeping.**

- Entra issues **v1.0 access tokens by default** for custom APIs, with issuer `sts.windows.net` and audience `api://{clientId}`. Our verifier expects v2.0. Fixed by setting `requestedAccessTokenVersion` to 2 on the app registration. A cached token survives the change, so a full sign-out is required to see the fix.
- The SWA CLI tries to download its own copy of Functions Core Tools and fails on a broken partial download; there is no `--func-binary` flag in 2.0.10. The documented approach is two terminals: `func start` in `api/`, then `swa start` with `apiDevserverUrl` pointing at 7071. Saved in `swa-cli.config.json`.
- Prettier reformats on save, so text-matching patches against source files fail. Whole-file replacements only.
- `cat >` cannot create missing directories, which produced a `Cannot find module` cascade at `api/src/lib/`.
- `AzureWebJobsStorage` warnings are harmless for HTTP triggers but will matter at B5, when timer triggers need storage.
- Ordering bug worth remembering: an API call placed above `await initAuth()` runs before any account exists, so it silently does nothing. No error, no warning.

**Teaching note.** Quiz checkpoints 2 and 3 did not land when asked at the end of long sessions. Changed approach: one question at the point it matters, mid-step. Learning notes are still not being written, which is the main reason recall is thin.

**Next.** B1's last piece is roles, which needs the UsersRoles master, so it merges into B2 provisioning. Before B2: the SharePoint site decision, and the Decoder content including ID formats.

---

## 2026-08-04, BD workflow field map built; document audit and corrections

**Done.** Read all seven live BD forms directly, three from Apps Script (BD01A, BD02, BD03) and six Zoho originals supplied by Pranav (BD01A, BD01B, BD02, BD04, BD05, BD00). Produced BDWorkflow.md and a thirteen-slide field map deck covering the six stage chain with every field per form. Audited all project markdown files and corrected them.

**Findings from the code that changed the design:**

1. The P-Code is `Entity + FY + Serial` (PE273853). The long composite string the blueprint calls the P-Code is the ProposalID. Both are minted together by `genProposalIDnPCODE` from one shared serial. BackendSchema described the P-Code using the ProposalID's anatomy, which would have corrupted every join.
2. The quote ladder is four rungs, not two: PBL base cost, PBL2 minimum quote (the floor), PBL3 first quote, PBL10 agreed quote. PBL2 and PBL3 live on BD01B and were entirely absent from the schema. Kushal's floor-to-ceiling pricing gate is therefore already half built.
3. The live BD02 cost stack is ten fields (overhead, testing, admin, manpower, outsourcing, commissions, outsourced manpower, secondary data, contingency, site visit) and none of them were in the schema, which carried only the blueprint's revenue-side decomposition. Both are needed; they are complementary, not alternatives.
4. `validateBD02Server` requires nine fields and none of them is cost, margin or duration. Kushal's five per cent margin completion is what the code permits, not a training failure.
5. The published forms directory lists seven BD forms. Only BD01A, BD02 and BD03 have Apps Script pages and handlers. BD00, BD01B, BD04 and BD05 exist only as Zoho originals, so those directory links may be dead. To verify on the live site.
6. The live BD03 is the technical handover, not the pipeline tracker the Tier 3 note describes.
7. BD04 records three invoice counters per entity and no invoice number, date or amount, which is exactly why no receivables position exists.
8. BD00 re-types roughly twenty BD01A fields before reaching the four that matter. Under the new design Lost becomes a status transition.

**Corrections Pranav made to my reading:** one P-Code per project with the entity inside it, not sibling codes per project; seven delivery pools that work with clients (Fountain, Ocean, Pond, Pool, Reservoir, Spring, Tributary); no Business Head role any more.

**Field coverage audit.** First pass covered 113 of 119 Apps Script fields. Six genuine misses, five of them conditional specify fields hidden behind dropdowns on BD03 (category, baseline season, EAC name, travelling borne by, type of work) plus `project_location_address_line1`, and one on Zoho BD00 (`lost_reason_other_specify`). Also restored `rfq_url` alongside the new upload field, since 1,557 historical leads hold links. Now 119 of 119.

**Document corrections applied:** BackendSchema identity keys rewritten, cost stack and full quote ladder added to ProposalRegister, ExpenseLedger expanded so receivables compute, DeliveryPools corrected, UsersRoles given TeamHead, CSuiteOfficer and EIACoordinator with Business Head retired, FormMapping rebuilt around the live codes, units flagged as an open decision before B2. Architecture given the Functions storage account caveat against the nil-cost claim. ImplementationPlan S3.1 now requires golden tests on both identifiers. Walkthrough S0.1 updated to the completed MCA route. PRD decision table refreshed: two resolved, seven new, fifteen total.

**Housekeeping.** ImplementationPlan2.md and Memory2.md were the current versions; the un-numbered duplicates were stale and have been replaced rather than carried. ReadMe.md is a legacy Apps Script build guide with no document control header, and belongs under a legacy folder rather than in the controlled set.

**Open, carried forward:** the fifteen decisions in PRD section 12, the four possibly dead form links to verify, and the unit decision which blocks B2 provisioning.

---

## 2026-08-01, B0 begun: Azure subscription created, billing governance issue found and recorded

**Executed:** S0.1 and S0.2. Subscription `Perfact-Intranet` created, resource group `rg-bd-pipeline` in Central India, budget ₹500/month armed at 50, 90 and 100 per cent during creation.

**What the investigation found before creating anything.** Perfact has an active Microsoft Customer Agreement billing account, so no card signup was needed and no reseller block applied. Inside it are five billing profiles: four named after distributors (Ingram Micro, Savex, Tech Data, Multiverse Solutions) and one named after me. Only mine has invoice history, and both its invoices carry zero transactions and nil amounts, which means the licence spend is invoiced through the distributor channel and not by Microsoft directly. My billing profile had no company payment instrument on it, only my personal MasterCard as default and Dr. Nipun's Visa.

**Decision taken:** proceed on the personal instrument as an interim measure so the build is not delayed, notified to Kushal in writing rather than done silently. Correction due before live BD data enters the system, backstop 30 September 2026: company instrument attached and made default, personal cards detached, billing profile renamed from an individual's name to the company's.

**Corrections to our own documents:** ImplementationPlan S0.1 rewritten (the "pay-as-you-go with the approved card" route never existed for an MCA tenant) and S0.2 updated with the sequencing improvement found in practice, that the budget can be armed inside the subscription creation wizard. The "₹0 recurring" claim across the documents needs a caveat: Azure Functions on consumption requires an associated storage account, which carries a small monthly charge, expected to be a few tens of rupees. Verify against the first real invoice.

**Concepts covered (teaching):** tenant, subscription, resource group, resource, and how they nest; licence as a seat versus Azure as a meter; permission is not authority; public identifiers (tenant ID, client ID, subscription ID) versus the client secret; a resource group's region holds metadata only; budget alert recipients grant no access while IAM roles send no email.

**Quiz checkpoint 1:** 6/10. Conclusions sound, reasoning thin. Re-taught seat versus meter, permission versus authority, and the tenant as a Microsoft identity boundary rather than an Azure one.

**Open:** Kushal as subscription Owner and as budget alert recipient, both still to do. S0.6 (commit these documents) still outstanding. Then S0.3.

---

## 2026-07-19 (later), Pile 2 audit resolved; documents finalised for commit

Pranav audited every change I made against the earlier plan. I sorted the changes into three piles: forced by Kushal's documents (no vote), my own judgement calls (nine items), and deliberately unchanged. Only the nine judgement calls were open. His decisions:

1. Custom form screens: kept (deviation stands; goes to the gated COO+IT decision).
2. Stages and form codes as master data: kept ("we maintain the data, not Kushal").
3. Design language: **Aptos adopted** (M365-native, ₹0, no self-host licence needed); **the rest of the Perfact-Intranet palette stays ours** (amber/pine/moss/river), Pranav's creative choice for an internal portal. Design.md rewritten accordingly, restoring the v0.1 palette with Aptos swapped in.
4. Dark mode: **kept** ("internal portal, not a corporate presentation"). The v0.1 design already carried both themes, so this is a restore, not new work. The #913831 danger colour I had proposed is dropped; the palette's own danger token (#b3372b light / #e07a6d dark) is used.
5. Cost: reaffirmed ₹0, only what the Business Basic and Standard licences provide plus our own technical work.
6. Negotiation cap: **hard cap of 3**, held as Settings.MaxNegotiationRounds so it can be raised later without code. (Reverted from the soft-cap wording.)
7. Gate bounds in the Settings master: kept.
8. B-prefix numbering and ImplementationPlan as the authoritative build order: kept.
9. Monthly register backup: kept for now.

**Design governance line established:** the app chrome (screens staff work in) uses the Perfact-Intranet design system; documents the app emits outward (the client proposal package, the fortnightly MIS to the Chairman) use the corporate Design Language v3.0. Recorded in Design.md section 0 and Rules.md section 7. This respects both Pranav's ownership of the tool and Kushal's authority over outward-facing brand.

**Document hygiene:** stripped all em dashes from every project document per the no-em-dash rule (they were present in prose and, harmfully, inside the BackendSchema relationship diagram, now rebuilt in clean ASCII cardinality notation). Every document verified em-dash-free.

**Walkthrough.md repurposed:** no longer "superseded"; rewritten as the teaching companion to ImplementationPlan.md, sharing the same S-numbers. Part A (five-tier study syllabus) retained; Part B walks each build step concept-first with quiz checkpoints after every couple of steps; Part C is the quiz map. Full teaching detail for B0 to B3, solid for B4 to B7, stepped outlines for B8 to B13 (they expand on arrival, once gated inputs exist).

**Next:** begin execution. First two unblocked steps are S0.6 (commit these documents) then S0.5 (dev SharePoint site + Sites.Selected grant); S0.1 to S0.4 and S0.7 wait on the Azure card and the mailbox decision. Teaching starts at S0.6.

---

## 2026-07-19, IMS Tier 3 specification adopted; documentation set rebuilt

**Received from Kushal:** PG/IMS/BP-002 Rev C (IMS Master Blueprint v2), PG/IMS/BD/T3-NOTE-001 (Tier 3 BD Forms Design), Perfact Design Language v3.0, and the whole-intranet migration work breakdown. The BD Pipeline App is now formally the execution vehicle for IMS Module 1, Tier 3 (forms-led estate), governed by "finish, don't rebuild".

**Done:** PRD, Architecture, Rules, Phases, Design rewritten to v0.2 around the new specification. Four new documents created: TRD.md (stack, APIs, quotas), AppFlow.md (features and navigation), BackendSchema.md (full list schemas, relationships, auth flow), ImplementationPlan.md (S-step build sequence, B0 to B13, with a current-status ledger). Walkthrough.md Part B marked superseded (Part A syllabus and the teaching protocol stay). Phase numbering switched to B-prefix to avoid colliding with the master migration plan, where this app is Phase 8.

**Decisions taken (ours, flagged where they need ratification):**

1. Six-stage pipeline from T3-NOTE-001 adopted as canonical; stages, clocks and form codes held as master data (PipelineStages, FormMapping) so the CSO's 6-vs-8 ratification and the BD03a/b-vs-BD04/BD05 numbering reconciliation are data edits, not rebuilds.
2. Custom form screens recommended over Microsoft Forms, stated openly as a deviation in Architecture §2 with the spec's own reasoning (decision-grade computed mandatory fields, ID minting with dedupe, versioned rounds, post-submit editability): routed to the gated COO + IT tool decision.
3. Corporate Design Language v3.0 adopted for the app UI (Aptos, green-700 headings, ink text, gold as fill-only). Amber/pine palette retired. Flagged gaps: no dark palette exists (app ships light-only), no semantic danger token (#913831 proposed), Aptos self-hosting licence [VERIFY]; adoption for app UI per se to be confirmed by Kushal since the design language enumerates documents, not applications.
4. Twin commercial gates (15 to 30 per cent margin; ₹1.5 lakh/month velocity) and the four standing escalations implemented as server-side gate logic with bounds in the Settings master.
5. TF07/TF22/TF08 delivery-side events bridge from Apps Script via Graph push (BridgeEvents list) during the parallel run; consumers are identical pre- and post-cutover.
6. Auth remains MSAL single-tenant + server-side validation; the work breakdown's Phase 3 Easy Auth + domain-check pattern (and its ₹800/month decision memo) is superseded by this at ₹0, to be confirmed with Kushal.

**Gotchas logged:** BP-002 and T3-NOTE-001 disagree on stage count (8-stage funnel vs 6-stage canonical) and form numbering; resolved as master data plus a gated decision rather than picking silently. PBL/PBL10 semantics not defined in the received documents: carried as live-form fields, definitions [VERIFY] against Decoder/Handbook. Group/Customer/Contact ID formats not specified: [VERIFY] with Kushal before B3.

**Open items (new, joining the standing list below):**

- [ ] PRD §12 gating decisions 1 to 8 put to Kushal/Nipun (tool choice, P-Code standard, stage list, numbering, historical scope, AI provider, mandatory-margin yes/no, plus the standing card/mailbox/edit-rights/PDF items).
- [ ] Decoder content incl. ID formats; RateCard; SectorBenchmark; TagTaxonomy (owners: Kushal/Nipun).
- [ ] Escalation mail wording for below-floor cases (Kushal).
- [ ] Verify client-secret expiry date against the June 2027 rotation reminder at B0.
- [ ] Register CSV backup cadence confirmation (monthly proposed).

**Next session:** documents to Kushal for sign-off; meanwhile Tier 1 study check (three questions), then B0 steps that need no card: S0.5 dev site + Sites.Selected grant, S0.6 docs commit.

---

## 2026-07-16, Project inception

**Done:** Claude Council deliberation concluded; six project documents drafted (PRD, Architecture, Rules, Phases, Design, Memory). AppSheet workbook (`BD_PIPELINE-_app_data.xlsx`, 23 tables) inspected and adopted as schema source of truth. Design tokens extracted from `perfact-intranet-draft-v2.html` and formalised in Design.md. **Walkthrough.md added**, step-level teaching plan (P0.1 → P10.8) with a five-tier pre-study syllabus, nine quiz checkpoints plus a final teach-back exam; teaching protocol agreed: concept → execute → verify → Pranav writes his own note into this file per ✎ step.

**Decisions:**

1. **BD Pipeline App is built first**, before the bulk form migration, highest business visibility, and its approval workflows are the strongest demonstration of the new stack. (Pranav, 16 Jul)
2. **Architecture: hybrid.** Custom HTML/JS frontend on Azure Static Web Apps (Free) + Azure Functions (Node, consumption) + SharePoint Lists as database + Power Automate for approvals/notifications + Graph for mail and files. Standalone Netlify/third-party stack rejected on identity (duplicate joiner/leaver lifecycle), data governance (Confidential BD data leaves tenant), and vendor sprawl, not on capability. Netlify retained as documented fallback host; frontend stays portable.
3. **Auth: Entra ID single-tenant app registration + MSAL.js + server-side JWT validation in Functions.** SWA's built-in tenant-locked auth rejected, it is a Standard-tier feature at roughly ₹800/month/app; the MSAL pattern achieves the same tenant lock at ₹0. Auth ships before any data exists (Phase 1 before Phase 2), the reverse of the old intranet's history.
4. **Old email-token approval system retired** in the new design: `EmailApprovalLog`, `WebhookDebug`, `ApprovalEmailToken` and `Send*Now` columns dropped; Power Automate native Outlook approvals replace them.
5. **PCODE strings over SharePoint Lookup columns** for relationships, portability and simpler Graph queries; integrity enforced in the Functions layer.
6. **TF07 (milestone achievement) is absorbed** into the app's Stage 5 rather than ported as a standalone form.

**Addendum (same day), Power Automate licensing clarified:** The admin-centre Licenses page shows SKUs, not the service plans inside them. "Microsoft Power Automate Free" (34/10,000) is a self-service viral-licence pool, not our entitlement. The real entitlement, "Power Automate for Microsoft 365", is seeded inside Business Basic/Standard/Premium: standard connectors only (SharePoint, Outlook, Approvals, Teams, OneDrive, Excel, Forms), which is exactly the fence our architecture was designed inside. Verified path: user → Licenses and apps → service plans, or test-build a flow at make.powerautomate.com. E5 trial licences (4/25 assigned) will lapse, no dependency on them; E5's seeded PA has the same standard-connector limits anyway.
**Design correction found during this check:** the generic HTTP action in Power Automate is a premium connector, Walkthrough P4.3's "flow calls stage-advance Function" step violated the premium ban. Revised pattern: flow writes the approval outcome to the SharePoint item (standard), and the Function learns of it via a Microsoft Graph change-notification subscription on the list (our code, not a connector). Fallback if webhooks are troublesome: stage as derived state computed on read. Final choice in Phase 4. Architecture.md §5 and Walkthrough P4.3 to be amended accordingly.

**Gotchas logged:**

- AppSheet workbook contains mostly test transaction rows; only reference tables (PGCompanies, Lookups/index, UsersRoles, Settings, FormMapping) migrate as data.
- `Projects` sample rows show identity fields sparsely filled, confirm which Stage-1 fields are truly mandatory before building the create form (do not assume from legacy data).
- Draft v2 HTML defines both themes by re-declaring the same custom properties, formalised as a light/dark token table in Design.md so we don't diverge.

**Open items:**

- [ ] Azure subscription creation, card on file needs Kushal's approval. Blocking Phase 0. If delayed, Phase 0 to 1 proceed on Netlify per fallback plan.
- [ ] Service mailbox `bd-app@perfactgroup.in`, provisioning decision to Kushal (needs a licence or shared-mailbox approach; shared mailbox preferred, ₹0).
- [ ] PDF conversion route in Phase 5, confirm Graph/OneDrive convert-to-PDF works within licences; Word Online (Business) Power Automate connector believed premium [VERIFY BEFORE SUBMISSION].
- [ ] RoutingMatrix content, sector-wise expert emails needed from Nipun before Phase 4.
- [ ] StageSLAs thresholds per stage, business input from Nipun/Kushal.
- [ ] Who may edit locked Stage-1 identity fields (Admin only vs Management), Kushal.
- [ ] Confirm SPF record update (`include:_spf.google.com`), carried over from earlier work, still pending confirmation.
- [ ] Kushal sign-off on all six documents before Phase 0 begins.

**Next session:** review the six documents together, amend per Pranav/Kushal feedback, then begin Phase 0 (Azure subscription + app registration walkthrough, teaching mode).

---

_(template for future entries)_

## YYYY-MM-DD, <session title>

**Done:** …
**Decisions:** …
**Gotchas:** …
**Open items:** …
**Next session:** …
