# Walkthrough, part 4: Assets, the Admin dashboard (Lessons 26 to 31)

| Control        | Value                     |
| -------------- | ------------------------- |
| Document       | PG/INT/IT-WLK-001, part 4 |
| Revision       | v3.1, 21-Nov-26           |
| Owner          | IT                        |
| Approver       | IT Head                   |
| Classification | INTERNAL                  |

Phase P5, 1 February to 5 March 2027, in `perfact-assets`. It starts by reading the Admin draft, adds the scheduled jobs and nightly backups every live app needs, then rebuilds the draft on company sign-in and SharePoint. Adarsh builds the screens and the Excel template on branches; you build the routes that decide who sees what, review his work and merge it.

---

## Lesson 26, the Admin draft

_Reading only; about 4 hours._

**Know first.** Lesson 8 (how a server route is built); Lesson 12 (the trust boundary); Express and SQLite in outline (Walkthrough.md, section 2.2).

**Why.** The Admin draft of 28 October 2026 is a complete small app built for one computer. **Express** is a Node.js web server: each `app.get` or `app.post` line is a route, like one of our Functions. **SQLite** is a database kept in one file, `mis.db`. The draft has its own user names and passwords, keeps sessions in a cookie, stores photos and documents on that computer's disk, prints QR labels, imports and exports Excel, and keeps a two-way copy of everything in an Excel workbook in a OneDrive folder. We keep its categories, its ID scheme (PC/01, never reused), its screens, labels and Excel template. We replace its sign-in, its storage and its sync.

**Steps.**

1. Open the copy you saved in Lesson 6 (`~/Desktop/admin-draft`, or IT's restricted library), outside every repository.
2. Read `README.md` in full. Note: 33 categories; IDs from a category prefix and a running number; a QR code per item; Admin and Viewer roles; history with attachments; Excel download and import; a ZIP backup; the two-way OneDrive sync; the first password `Admin@12345`.
3. Read `package.json` and write what each library does and what replaces it: `express` (Functions), `better-sqlite3` (SharePoint lists), `bcryptjs` and `cookie-parser` (Microsoft sign-in), `multer` (uploads to the site library), `exceljs` (kept, for import and download), `archiver` (ZIP backup, replaced by the nightly backup), `qrcode` and `jsqr` (labels and scanning, kept in the browser).
4. Read `db.js`: the tables `users`, `sessions`, `settings`, `categories`, `items`, `history` and `attachments`. Draw how they link: an item belongs to a category; history and attachments belong to an item. Find the default password (line 55).
5. Read `seed.js`: the 33 categories and their fields. Mark "SSID Password" (line 235) and "License Key" (line 300), which never come across, and the device fields (IP, MAC, SIM, IMEI, mobile number), which come only if the Admin head says they are needed (README 47).
6. `grep -nE "app\.(get|post|put|delete)\(" server.js`: the 34 routes. Group them: sign-in (`/api/login`, `/api/logout`, `/api/me`), users, categories, items, history, search, dashboard, files, the QR address `/i/:p/:n`, sync, export and import.
7. Read the sign-in (from line 57): the `sid` cookie looked up in `sessions`, and the password check with `bcrypt`. All of this goes; Microsoft sign-in replaces it.
8. Read the sync (lines 69 to 130): the workbook is rewritten three seconds after every change, and edits made in Excel are read back, deletions included. It goes: two masters drift, and a row deleted in Excel would delete an asset.
9. Skim `public/index.html` and `public/app.js` (3,202 lines): the dashboard, category list, item page, history, settings and scan views. These become Adarsh's screens.
10. Run it once: `npm install && npm start`, open `http://localhost:3000`, sign in with the default password, add an item, print a label. Stop it and delete its `data/` folder.
11. In your notebook, a table with three columns, keep, replace, drop, covering every part of the draft.

**Check.** You can say what each part of the draft becomes in Assets, and why the sync and local passwords are not carried over.

**Gotcha.** A QR code holds an address, fixed when the label is printed. The draft writes whatever address is in its Settings, such as a local `192.168.x.x`; Assets writes `https://assets.perfactgroup.in/...` from the first label, because a printed label cannot be corrected.

**Note to Memory.** Your keep, replace, drop table in short; the fields that never come across.

---

## Lesson 27, scheduled jobs and nightly backups (P5.1)

_2 to 5 February 2027._

**Know first.** Tier 6, items 4 and 5; Tier 7, item 4; GitHub's schedule trigger (Walkthrough.md, section 2.2).

**Why.** Some work happens with nobody clicking: closing exam sittings whose time ran out, mailing items due, backing up. Static Web Apps' Functions answer web requests only, so each job is a route, `/api/jobs/<name>`, and a GitHub workflow, `jobs.yml`, calls it on a schedule with the app's `JOBS_KEY`. The key is compared in constant time, so a guesser learns nothing from how long a refusal takes, and it can start its job but read nothing. Schedules are in UTC: 02:00 IST is `30 20 * * *`, the evening before in UTC. Runs can be late or skipped, so every job is **idempotent** and catches up. A request ends at about 45 seconds, so a long job works in slices and the workflow calls again until the job says it is done. A job that fails fails its run, and GitHub mails the person who last changed the schedule.

The **nightly backup** writes every list of the app's own site as JSON into its `Backups` library, keeping 35 daily and 12 month-end folders. `restore.js` reloads one list from a backup; records link by issued IDs, not SharePoint's item numbers, so links hold; `Sequences` is never restored below the highest number already issued.

**Steps.**

1. In `perfact-platform`, the assistant drafts `shared/api/backup.js` with its tests, and `provisioning/restore.js`. Read them. `node --test "shared/test/*.test.js"` passes. Merge, then tag `shared-v1.1` and push the tag.
2. In `perfact-bd`, `perfact-intranet` and `perfact-assets`: `scripts/sync-shared.sh shared-v1.1`; a `Backups` library added to each schema and created with `provision.js` (development, then production).
3. In each, the assistant drafts `api/src/functions/jobs.js`: the key check, `backup`, and on the Intranet `exam-close`. Read them.
4. For each app: `openssl rand -base64 32`. Put the value in the app's environment variable `JOBS_KEY`, the repository's secret `JOBS_KEY`, and the password manager. Nowhere else.
5. The assistant drafts `.github/workflows/jobs.yml` for each: the schedule, then a loop calling the route with the key until it answers done. Read it.
6. Push. From your Mac, call the backup route on a development app with `curl` and the development key: it works. Call it again: nothing new is written. Call it without the key: 401.
7. The next morning: a folder of last night's JSON in each production `Backups` library, and the runs green in Actions.
8. Restore drill on development: delete a test list; recreate it with `provision.js`; reload it with `restore.js` from last night's backup; compare the counts.
9. Put the next drill in the calendar, three months on.

**Check.** P5.1's Verify line: a night's backups in each library; two runs give one result; the drill restores every row; a call without the key gets 401.

**Gotcha.** Rotating `JOBS_KEY` in the app but not in the repository (or the reverse) makes every job answer 401 from that night.

**Note to Memory.** Each job with its time in IST and UTC; where backups live; the drill's result and date.

### Quiz 13

1. What do you keep from the Admin draft, and what three things do you replace?
2. Why does the two-way Excel sync not come across?
3. Write the GitHub schedule for 02:00 IST every night.
4. A job runs twice in one night. What must still be true?
5. A list is deleted by mistake. Give the two ways back, and when each applies.
6. Why is `Sequences` never restored below the highest number issued?

---

## Lesson 28, list-level grants; the Assets lists (P5.2, P5.3)

_8 to 10 February 2027._

**Know first.** Tier 6, items 1 and 2; Lesson 15.

**Why.** Assets must read the directory on the Intranet site, but nothing else there, such as exam results. A **list-level grant** (`Lists.SelectedOperations.Selected`) gives one app read on one list. `perfact-platform/provisioning/access.json` is the **sharing register**: for each shared list, its owner, readers, columns, whether it holds money, approval and review date. No grant exists outside it, and `grants.js` applies it. A list-level grant breaks the list's permission inheritance, so the owner is granted `write` on that list explicitly or it loses its own list. The development identity can write everywhere on development, so the reader test uses a temporary registration with no site grant, deleted afterwards.

**Steps.**

1. In `access.json`, the directory lists with Assets and BD as readers. Read the entries aloud: owner, readers, columns, money flag.
2. `node provisioning/grants.js --env dev --dry-run`; read what it would grant; then for real.
3. Create a temporary registration with `Lists.SelectedOperations.Selected` only; grant it read on one test list on `intranet-dev`; with its secret, read that list (it works) and another list (refused). Then delete the registration.
4. Check the owner still writes to its granted lists.
5. `grants.js --env prod` the same way. Assets reads `UsersRoles` and `ModuleAccess` on `intranet-prod` and nothing else.
6. P5.3: the assistant drafts `perfact-assets/schema/` (`InventoryCategories`, `InventoryItems`, `InventoryHistory`, `Settings`, `Sequences`) and the seed of the 33 categories from `seed.js`, without the two fields of Lesson 26, step 5. Check against your notebook.
7. `provision.js --app assets --env dev --schema ../perfact-assets/schema`, dry run first; then the seed.

**Check.** P5.2 and P5.3's Verify lines.

**Gotcha.** A site-wide read grant would expose every list on that site, exam results included. Readers get list-level grants only.

**Note to Memory.** The three sharing rules; the inheritance test result.

---

## Lesson 29, the design module; tokens into the shared code (P5.4, first part)

_11 to 12 February 2027._

**Know first.** Tier 3, item 4; Design.md sections 1 to 6.

**Why.** Kushal's design module v2 is the company's look written down: **tokens** (named values for colours, type sizes, spacing and radii), the fonts (Fira Sans and Fira Mono, Hind for Hindi) with their licences, and the logos. Pages use token names, never raw colour codes, so the look changes in one place and stays the same in every app. Assets is built before the Intranet's homepage, so the tokens go into the shared code now and Assets uses them from its first screen.

**Steps.**

1. Open the module in `~/Desktop/design-review`: `README.md`, `PERFACT_DESIGN_SYSTEM.md`, `perfact-tokens.css`, `src/tokens-template.css`, `perfact-design-system.html`, `fonts/`, `assets/`, `build_html.py`.
2. Read `PERFACT_DESIGN_SYSTEM.md` beside Design.md: where our apps follow it and where Design.md adapts it.
3. Open `perfact-design-system.html` in the browser: the specimen of colours, type and components.
4. Read `perfact-tokens.css`: find the colour tokens, the type scale and the spacing scale.
5. Read `fonts/OFL-Fira.txt`. README item 19: the official licence text, with its Reserved Font Name line, replaces it before the fonts are used.
6. In `perfact-platform`, `shared/web/design/`: `perfact-tokens.css`, the `.woff2` fonts with their licences, the logo SVGs, and `app.css` (the assistant drafts it from Design.md's components). Read `app.css` against Design.md.
7. Tag `shared-v1.2`; `sync-shared.sh shared-v1.2` in `perfact-assets`.
8. A test page in `perfact-assets` using the tokens: open it locally; the Network tab shows fonts only from the app's own address.

**Check.** The test page follows Design.md; no request leaves for an outside font service.

**Gotcha.** A hex colour typed into a page works today and breaks the look tomorrow. Use the token name.

**Note to Memory.** What a token is; which shared version carries the design.

### Quiz 14

1. What does a list-level grant give, and what does a site-level read grant give that we never want?
2. What is in the sharing register, and what is never granted outside it?
3. Why does the reader test need a temporary registration?
4. Why use token names instead of colour codes?
5. Why do the tokens go into the shared code before the Intranet's homepage exists?

---

## Lesson 30, Assets routes and screens; reviewing a teammate's work (P5.4)

_15 to 19 February 2027._

**Know first.** Lessons 26 and 28; Lesson 8, step 7.

**Why.** The draft's 34 routes become Functions that check the company sign-in and decide by role and capacity: Admin manages categories; Admin and InventoryEditor manage items and history; every member of staff sees their own items without cost. Codes come from `Sequences`; attachments go to `{ItemCode}/` in the site library. A QR label is only an address: the item page still checks sign-in and role. Adarsh builds the screens and the Excel template on branches; you **review** before merging. Reviewing means reading every changed line and asking: does it do what was asked; does anything leave the server that should not; is any secret, personal data or draft in it; do the tests pass?

**Steps.**

1. The assistant drafts the routes, with tests for who sees what (Staff see their own laptop and no other's cost). Read them; `npm test`.
2. Adarsh works on a branch such as `assets-screens`. When he says it is ready: `git fetch`, then `git log --oneline main..origin/assets-screens`.
3. `git diff --stat main...origin/assets-screens`: read the list of files first. Anything under `web/` that should not be published stops the review.
4. `git diff main...origin/assets-screens`: read every line.
5. `git switch assets-screens` (tracking the branch), `npm test` in `api/`, `scripts/check-repo.sh`, and try it locally against `assets-dev`.
6. Write your comments to Adarsh. When it is right: `git switch main && git merge --no-ff origin/assets-screens && git push`.
7. The daily `asset-dues` job (items due within 60 days) mails Admin from admin@; two calls in a day send one mail.
8. Print labels in three sizes and scan one with a phone camera: it opens the item page after sign-in.

**Check.** P5.4's Verify line: staff open their own laptop and no one else's cost; no route takes a password; labels print and scan on a phone; two job runs in a day send one mail.

**Gotcha.** A branch that "only changes screens" can still add a file under `web/` that should never be published. Read the file list before the lines.

**Note to Memory.** What you look for when reviewing.

---

## Lesson 31, Assets goes live (P5.5, P5.6)

_22 February to 5 March 2027._

**Know first.** Tier 7, item 3 (custom domains).

**Why.** Going live is three moves: the production lists, the address people will use, and the Admin team's real data. A custom domain is added in a fixed order: the address in the registration's sign-in addresses, then the DNS record, then the domain attached to the app, so that sign-in works on the new address the moment it answers. Starting with one office finds problems while they are small.

**Steps.**

1. `provision.js --app assets --env prod`, dry run first; the seed of categories.
2. `Perfact Assets`, Authentication: add `https://assets.perfactgroup.in` as a sign-in address.
3. In the domain's DNS, the CNAME record Azure asks for under `swa-pg-assets`, Custom domains, Add.
4. Validate and attach the domain in Azure; open `https://assets.perfactgroup.in` and sign in.
5. Load the Admin workbook through the Excel import, keeping codes such as PC/001. Compare counts with the workbook, category by category.
6. 22 February: the first office starts. Collect their problems daily for a week.
7. By 5 March: every office. Mark the draft's copy in IT's library as retired.

**Check.** P5.5 and P5.6's Verify lines: counts match the workbook; the Admin team works from the app; the draft runs nowhere.

**Gotcha.** Attaching the domain before adding it as a sign-in address makes every sign-in on the new address fail until the registration is updated.

**Note to Memory.** The go-live dates; the counts loaded.

### Quiz 15

1. What four questions do you ask when reviewing a teammate's branch?
2. Why read the file list before the lines?
3. A QR label opens an item page. What stops a stranger who finds the label seeing the item?
4. Give the order for adding a custom domain, and what breaks if it is done the other way.
5. Why start with one office?

---

## Answers, Quizzes 13 to 15

**Quiz 13.** (1) Keep the categories, ID scheme, screens, labels and Excel template; replace the sign-in, the storage (SQLite and disk) and the sync. (2) Two masters drift, and a row deleted in Excel would delete an asset. (3) `30 20 * * *`. (4) The second run changes nothing and sends nothing. (5) The site recycle bin within 93 days, if it was deleted; otherwise recreate it with `provision.js` and reload it with `restore.js` from last night's backup. (6) Numbers already issued would be issued again, so two records would share a code.

**Quiz 14.** (1) Read on that one list only; a site read grant would expose every list on the site, exam results included. (2) Each shared list's owner, readers, columns, money flag, approval and review date; no grant is ever made outside it. (3) The development identity can write to every development site, so it cannot show that a reader is refused. (4) The look changes in one place and stays the same across six apps. (5) Assets is built first and would otherwise need restyling later.

**Quiz 15.** (1) Does it do what was asked; does anything leave the server that should not; is any secret, personal data or draft in it; do the tests pass? (2) A file that should never be published is caught before any time is spent on lines. (3) The item page requires company sign-in and checks role; the label is only an address. (4) Sign-in address in the registration, then the DNS record, then attach; the other way, sign-in fails on the new address. (5) Problems are found while few people are affected.
