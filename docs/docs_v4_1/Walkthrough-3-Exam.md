# Walkthrough, part 3: the New Joiner Exam and BD's safety work (Lessons 18 to 25)

| Control        | Value                     |
| -------------- | ------------------------- |
| Document       | PG/INT/IT-WLK-001, part 3 |
| Revision       | v3.1, 21-Nov-26           |
| Owner          | IT                        |
| Approver       | IT Head                   |
| Classification | INTERNAL                  |

Phase PE (15 December 2026 to 15 January 2027, first sittings from 18 January) and phase P0b (18 to 29 January 2027). The exam is a small app with every part a large one has: sign-in, a server with rules, lists, a script that loads data, mail and publishing. Building it teaches each idea once, at a size you can hold in your head. The Christmas and New Year weeks are for the development app only. All exam work is in `perfact-intranet` on the `dev` branch until Lesson 22.

---

## Lesson 18, sign-in from end to end (E6)

_About 2 days._

**Know first.** Lesson 5, steps 1 to 6; Lesson 7, steps 2 to 5; Lesson 8, step 3.

**Why.** The page loads and asks its own `/api/public-config` for its client ID and tenant, so one set of files serves development and production. MSAL sends the person to Microsoft (`loginRedirect`, since Safari and iPads block pop-ups); they sign in; Microsoft sends them back; MSAL exchanges the result for a token. The page calls `/api/whoami` with the token in `X-Perfact-Auth`. The Function makes five checks before believing anything in the token: the signature (with Microsoft's public keys), the issuer (our tenant), the audience (this app's client ID), the expiry, and an address ending `@perfactgroup.in`. Any failure is 401.

**Steps.**

1. `cd ~/work/perfact-intranet && git switch -c dev` (or `git switch dev`).
2. The assistant drafts `api/src/functions/public-config.js`, `api/src/functions/whoami.js` (the token check from the shared code, then the person's Intranet capacities from `ModuleAccess`) and the start page `web/exam/index.html` using `web/shared/auth.js`. Read each.
3. The assistant drafts `api/test/auth.test.js`: no token, an expired token, a token for another app, an outside address, each answered 401. Run `npm test` in `api/`.
4. `swa-pg-intranet-dev`, Environment variables: `TENANT_ID`; `CLIENT_ID` and `CLIENT_SECRET` of `Perfact Dev`; `SITE_ID` of `intranet-dev`; `MAIL_REDIRECT_ALL` your address; `MAIL_SENDER_SUPPORT` the test mailbox.
5. Commit and push `dev`. Open the development app, sign in, and see your own email on the page.
6. In the Network tab, copy the token from the `whoami` request's `X-Perfact-Auth` header (after "Bearer "). Paste it into jwt.ms, Microsoft's decoder, which works inside your browser. Find `aud`, `iss`, `exp` and `preferred_username`. Only ever a development token.
7. In a private window, try to sign in with a personal Microsoft account: Microsoft's own page refuses it.
8. Locally: `api/local.settings.json` for `intranet-dev` with `Perfact Dev`, then `swa start web --api-location api` and sign in at `http://localhost:4280`.

**Check.** E6's Verify line: your account signs in; a personal account cannot; the four bad tokens get 401 in `auth.test.js`.

**Gotcha.** Anyone holding a token can read it, but only Microsoft can sign one, so the server checks the signature before reading any claim. Treat a copied token like a password until it expires.

**Note to Memory.** The sign-in path, one line per step; the five checks.

---

## Lesson 19, lists by script; loading the bank (E7, E8)

_About 3 days._

**Know first.** Lesson 17; Lesson 12, steps 3 and 4.

**Why.** The exam's three lists, `ExamQuestions`, `ExamPapers` and `ExamAttempts`, are created by `provision.js` from `schema/`, as the directory was. Its settings (time allowed, pass mark, grace period, HR's mailbox) are rows in a list, so HR's values change without a code change. The bank is HR's: the master stays in HR's folder, and `exam-import.js` reads it from there and writes it to the Intranet site. `questions.js` is JavaScript, and `require` would run it with every power Node has, so the import runs it in an empty `vm` context. Comparing the loaded papers with HR's answer key proves the load, because two sources made separately agree.

**Steps.**

1. The assistant drafts the three list definitions in `perfact-intranet/schema/`. Check every column against BackendSchema.md section 4.
2. `provision.js --app intranet --env dev --schema ../perfact-intranet/schema --dry-run`, then without `--dry-run`, then with it again: nothing left.
3. On `intranet-dev`, the exam's `Settings` rows: time allowed 40, pass mark 14, grace 60 seconds, `ExamResultTo` your address.
4. A `ModuleAccess` row giving you ExamAdmin on development. `whoami` now shows it.
5. Steps 2 and 3 on production, with `ExamResultTo` set to HR's mailbox, and `ModuleAccess` rows for the HR people HR named.
6. The assistant drafts `perfact-platform/scripts/exam-import.js` and `perfact-intranet/api/test/sample-bank.js`, a made-up bank of two papers. Read the import: the empty `vm` context, question IDs from group and position, papers in their built order, the refusal while a sitting is in progress, and `--check-key`.
7. On development with the made-up bank: `--dry-run`, then for real, then `--dry-run` again (nothing to do).
8. Production: open HR's folder from your Mac without copying it into any repository folder. `exam-import.js --env prod --bank <path to questions.js> --dry-run`; read the summary; then for real.
9. `--check-key <path to Answer_Key_HR_ONLY.csv>`: all 180 rows match.
10. Close HR's folder; delete any temporary copy.

**Check.** E7 and E8's Verify lines: lists and indexes on both sites; 240 questions and ten papers of 3, 6, 6 and 3; all 180 key rows match; second dry runs find nothing to do.

**Gotcha.** The import refuses while any sitting is in progress, because changing a question mid-sitting changes what someone is answering.

**Note to Memory.** Where HR's bank lives; the bank version loaded and the date.

### Quiz 9

1. Name the five checks on a token, and the status code when one fails.
2. Why does the page read its client ID from `/api/public-config`?
3. Why is the bank loaded by script from HR's folder rather than kept with the code?
4. What does `--check-key` prove that a count of 240 questions does not?
5. Why does the import read `questions.js` in a `vm` context instead of with `require`?
6. Why only ever paste a development token into jwt.ms?

---

## Lesson 20, the server's rules, tests first (E9)

_About 4 days, development only, over the New Year week._

**Know first.** Tier 5, item 5 (ETags); Lesson 8, step 6; Lesson 12, steps 10 and 11.

**Why.** Tests first: write down what must be true as code that fails, then write the code that makes it pass. The most important test is a negative one: no answer to a joiner contains the correct option, or anything from which it follows. Tests run without a network, against a stand-in for Graph, on the made-up bank. Three rules need care. **Concurrency:** a double click sends two submits; marking reads the sitting with its ETag and writes with `If-Match`, so the second write gets 412, reads again, finds the sitting completed and returns the same result with no second mail. **Time:** each answer is stamped with the server's time and refused after the deadline plus a grace of 60 seconds. **Papers:** a new sitting never gets a paper the person has sat.

**Steps.**

1. The assistant drafts `api/test/exam.test.js` with one test per line of E9's Verify. Read each test aloud and say what it proves.
2. `npm test`: every exam test fails, because no exam code exists yet.
3. The assistant drafts `api/src/lib/exam.js` and the routes in `api/src/functions/`. Read them one route at a time: assign, start (paper choice, question and option order), answer (server time, deadline and grace), submit (marking with the ETag), close, cancel, and HR's reads.
4. `npm test`: all pass.
5. Break it on purpose: put the correct option's position in the `start` answer. `npm test`: the "no correct option" test fails. Undo.
6. Break it again: remove the `If-Match` from marking. The double-submit test fails. Undo.
7. Commit and push `dev`. The workflow runs the tests before publishing.

**Check.** E9's Verify line, every case passing, and both deliberate breaks caught.

**Gotcha.** A test that has never failed proves nothing. Seeing it fail once is how you know it is looking at the right thing.

**Note to Memory.** What the ETag stops; the three tests you would least want to lose.

---

## Lesson 21, the pages and the result mail (E10, E11)

_About 3 days._

**Know first.** Tier 3, item 4; Lesson 12, steps 4 and 6.

**Why.** The COO's screens stay; only where their data comes from changes. Instead of a local file, the page calls `start`; every choice calls `answer`; the result comes from the server. A device clock can be minutes wrong, so `start` returns the server's time and the page counts using the difference. The Content Security Policy allows scripts and styles only from the app's own files. The result mail goes after the sitting is stored, and only once: the sitting records when it was mailed.

**Steps.**

1. From `~/work/keep/exam-screens/`, the assistant adapts the COO's screens into `web/exam/` (start, questions with navigator, flags and keyboard keys, the timer, the result) and `web/exam/hr/` (assign, register, sitting detail, cancel, close, print a paper with its key).
2. Read the differences from the COO's `app.js`: the bank, the marking, the local storage and the mail draft are gone; calls to the API replace them.
3. Push `dev`. As HR on development (your ExamAdmin row), assign a sitting to a made-up joiner (a test account) and sit a full paper.
4. Refresh halfway: the same question and time left. Open the same sitting on your phone: the same again.
5. Set your Mac's clock five minutes fast and sit again: the time left is still right. Set the clock back.
6. Network tab: no correct answer anywhere. Console: no policy reports.
7. E11: the assistant drafts the result mail. On development it arrives only at your redirect address, from the test mailbox. Mark a sitting twice (submit, then HR's Close): one mail.

**Check.** E10 and E11's Verify lines.

**Gotcha.** If the time left is wrong with the clock moved, the page is trusting the device's clock.

**Note to Memory.** How the page knows the time left; why the mail follows the save.

### Quiz 10

1. Two submits arrive at the same moment. What stops two marks and two mails?
2. Why does the server allow a grace period after the deadline, and why is it short?
3. Which test would you break on purpose, and how?
4. A joiner's device clock is five minutes fast. What would the timer show without correction, and how does the page correct it?
5. Why does the result mail go after the sitting is stored, and why only once?

---

## Lesson 22, publishing on push, rollback, HR's trial (E12)

_The week of 11 January 2027._

**Know first.** Lesson 10, step 15; Tier 7, item 2.

**Why.** Every app publishes when its `main` branch changes, and only when the pusher is you. Before publishing the workflow runs the repository check, the `shared.lock` check and every test; after it, `/api/health` must show the new commit and, for the Intranet, the side door must answer 404 and `/api/exam/start` without a token 401. A bad change is undone with `git revert`, which makes a new commit reversing it, and a push. GitHub Free cannot protect `main` in a private repository, so the pusher check stops accidents, not someone determined, who could edit the workflow itself; your reading of every change is the control (README 44). A trial with HR proves the whole flow with real people before it counts for anyone.

**Steps.**

1. `swa-pg-intranet`, Environment variables: `Perfact Intranet`'s client ID and secret, `intranet-prod`'s site ID, `MAIL_SENDER_SUPPORT` support@, `ExamResultTo` HR's mailbox. Never `MAIL_REDIRECT_ALL`.
2. Confirm the bank and HR's `ModuleAccess` rows are on production (Lesson 19).
3. `git switch main && git merge dev && git push`. Watch the run to its end.
4. Open `/api/health` and compare its commit with `git log -1 --format=%h`.
5. Open `/.auth/login/aad`: 404. Call `/api/exam/start` with no token (just open it): 401.
6. Practise a rollback on development: push a harmless change to `dev`; then `git revert HEAD` and push; `/api/health` on the development app shows the reverting commit.
7. HR's trial: HR assigns a sitting to one of HR, who sits it; HR lets one run out and closes it; cancels one; prints a paper with its key.
8. On production, during the trial, check the Network tab: no correct answer.
9. HR confirms the results and mails. First joiners from 18 January 2027.

**Check.** E12's Verify line; HR's confirmation.

**Gotcha.** Never reset a deploy token without updating the repository's secret the same minute: the next publish fails, and the site stays on the old version until you notice.

**Note to Memory.** The path of a change in one line; how to roll back; the trial's result.

---

## Lesson 23, escaping and reading to the end (P0.7, P0.8)

_18 to 20 January 2027, in `perfact-bd`._

**Know first.** Tier 5, items 2 and 3; Lesson 8, step 4; Lesson 16.

**Why.** **Escaping.** A filter such as `fields/PCode eq '${pcode}'` puts whatever arrived in the request inside quotes. A value containing a quote ends the string early, and what follows changes the question Graph is asked: that is injection. `lit()` doubles every quote, so a value can only ever be a value. **Paging.** Graph returns at most 999 rows at a time, with a link to the next page. Reads that take one page and stop silently miss the rest once a list passes 999 rows; client matching would then create duplicate clients without any error.

**Steps.**

1. `cd ~/work/perfact-bd && git switch -c p0-7-escape`.
2. `scripts/sync-shared.sh shared-v1.0`. BD now has `api/src/shared/` and `shared.lock`, and its workflow starts checking fingerprints.
3. `grep -rn "eq '\${" api/src`: the 33 places in P0.7.
4. The assistant drafts the change file by file, each `eq '${x}'` becoming `eq ${lit(x)}`, and removes the local `lit` in `lib/client-context.js`. Read every change.
5. Locally, open `/api/pipeline/project?pcode=PE27'x`: 404, not 500.
6. The `grep` of step 3 prints nothing. Merge, push, and repeat step 5 on production.
7. `git switch -c p0-8-paging`. The assistant replaces each single-page read listed in P0.8 with the shared paging helper.
8. The stand-in test returns three pages: every row comes back.
9. `grep -rn "top=999" api/src scripts`: only paged reads remain. Compare with the row counts of Lesson 6.
10. Merge and push.

**Check.** P0.7 and P0.8's Verify lines.

**Gotcha.** Fixing 32 of 33 leaves the door open. The `grep` is the check, not your memory.

**Note to Memory.** Injection in one sentence; why `$top` sets a page size, not a result.

### Quiz 11

1. Who can publish a change to the live Intranet, how, and what stops a teammate's push from publishing?
2. A change broke the exam page. Give the two commands that undo it, and what you check afterwards.
3. What is injection, and what does `lit()` do about it?
4. Why did the 999-row limit never show up in testing?
5. What does the `shared.lock` check catch?

---

## Lesson 24, honest partial saves; placeholder references (P0.9, P0.13)

_21 to 22 January 2027._

**Know first.** Lesson 8, step 7.

**Why.** A handover writes several records in turn. If the third write fails, the first two are stored. Today a repeat answers "already exists" and the person is told nothing was saved, which is false. After P0.9 a repeat completes what is missing, and the message says "Part of this was saved" once any write has succeeded. Separately, "NA", "N/A", "-", "nil" and "0" typed as work order references satisfy the form and tell Accounts nothing; billing start refuses them, naming the field (P0.13).

**Steps.**

1. `git switch -c p0-9-partial`. Read `handover.js` lines 203 to 220, `billing.js` 128 to 148 and `closure.js` 138 to 155: where "already exists" is answered today.
2. The assistant drafts tests that fail each write in turn, then the change. Read both.
3. `npm test`: for every failing write, the message is true, and a repeat completes the record once.
4. Merge and push.
5. `git switch -c p0-13-references`. Billing start refuses the placeholders in `ReferenceNo`, `WONumber` and `SONumber`, in the page and the server.
6. Try "N/A" on development: refused, with the field named. Merge and push; try once on production with a test you then abandon.

**Check.** P0.9 and P0.13's Verify lines.

**Gotcha.** "Nothing was saved" must be true when it is said; a person who believes it enters the record again.

**Note to Memory.** What a repeat now does after a partial save.

---

## Lesson 25, schema truth, runtime, script guards, one team list; closing P0 (P0.16 to P0.18, P0.21, P0.20)

_25 to 29 January 2027._

**Know first.** Lesson 9, steps 1 to 3; Lesson 16, step 6.

**Why.** Four tidy-ups. (1) The schema files are the truth, so anything made by hand (the ledger's source choices, the pipeline stage settings with their stall days) is written into `schema/`, or a new site would be built without it. (2) The same Node.js version runs in the cloud and on your Mac, and BD's side door is closed. (3) Scripts that can reach production stop on an empty target and print the site they will work on first. (4) The delivery teams are written in four places today; one file holds them until BD reads the Intranet's `Teams` in Lesson 40, and the column becomes plain text so adding a team needs no column change.

**Steps.**

1. P0.16: on both BD sites, by hand, `ExpenseLedger`'s `Source` choices as P0.16 lists. Then `schema/schema-stage5.js` to match, and `PipelineStages` with `StallDays` added to the schema files. `provision.js --dry-run` on production: nothing to create.
2. P0.17: `"platform": { "apiRuntime": "node:22" }` and the two 404 routes in `web/staticwebapp.config.json`; the Node.js version and commit in `/api/health`.
3. P0.18: `scripts/backfill-stages.js` and `scripts/list-billing-starts.js` take `--env dev|prod`, print the site first and stop on `--env=` with nothing after it.
4. P0.21: the assistant drafts `api/src/lib/teams.js` and a small route the handover page reads; the four copies (`handover.js`, `mail-bd.js`, `handover/new.html`, the schema) use it.
5. On `bd-pipeline-dev`, by hand: `HandoverRegister`, `DeliveryPool`, change to single line of text. Save a Delta handover on development: it mails delta@ (to your redirect address).
6. On screen, "Delivery pool" becomes "Delivery team" (`handover/new.html` lines 277, 329, 687 and 928, the messages in `handover.js`, `work-list.js` line 136). The internal names stay.
7. The same column change on `bd-pipeline-prod`; then merge and push.
8. P0.20: check every P0 Verify line on production and record the results in `Memory.md`.

**Check.** P0.16 to P0.18, P0.21 and P0.20's Verify lines: nothing to create; `/api/health` shows Node.js 22 and the commit; both side-door addresses 404; `--env=` stops each script; a Delta handover saves and mails delta@.

**Gotcha.** Changing a choice column to text keeps the stored values, but any code that compared against the old choice list must now check against the team list.

**Note to Memory.** The date P0 closed; the team list's one home.

### Quiz 12

1. A handover failed after writing its milestones. What should the person see, and what should a second attempt do?
2. Why are "N/A" and "0" refused as work order references?
3. You changed a column to `note` in a schema file and ran `provision.js`. Is the production column now multi-line?
4. Why does a script print the site it will work on as its first line?
5. Why is `DeliveryPool` now text rather than a choice?

---

## Answers, Quizzes 9 to 12

**Quiz 9.** (1) Signature, issuer, audience, expiry and the email's domain; 401. (2) So the same files serve development and production, with nothing environment-specific written into them. (3) The bank holds every answer and is CONFIDENTIAL, so it never belongs in a repository, and HR stays its owner. (4) That each paper holds the right questions with the right correct option, because two separately made sources agree. (5) `require` would run HR's file with every power Node has; the empty context gives it nothing to reach. (6) A production token works against production until it expires, so it is handled like a password; a development token reaches only made-up data.

**Quiz 10.** (1) The ETag: the second write gets 412, reads again, finds the sitting completed and returns the same result; only the write that completed it sends the mail. (2) A slow network can deliver an answer chosen in time a few seconds late; short, so the timer still means something. (3) The test that no joiner's answer holds a correct option: put the correct option's position in the `start` answer and watch it fail. (4) Five minutes less than the truth; the page measures the gap between the server's time from `start` and its own clock, and counts with it. (5) A mail sent first could report a result never stored; the sitting records when it was mailed, so a repeat sends nothing.

**Quiz 11.** (1) Only you, by pushing to `main` (or `dev` for development); the workflow runs only when the pusher is your account, so a teammate's push publishes nothing until you merge it. (2) `git revert <commit>` and `git push`; then `/api/health` shows the new commit and the page works. (3) A crafted value changing the query it is placed in; `lit()` doubles every quote, so the value can only be a value. (4) Test data never passed 999 rows. (5) A synced shared file edited by hand inside an app.

**Quiz 12.** (1) "Part of this was saved"; a second attempt completes the missing records once. (2) They fill the field and tell Accounts nothing to bill against. (3) No; change it in list settings too. (4) So a wrong target is seen before anything is read or written; the production and development IDs differ only near the end. (5) A new team then needs only a line in the team list, not a column change on two sites.
