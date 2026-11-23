# Walkthrough, part 2: the clean start and the foundation (Lessons 10 to 17)

| Control        | Value                     |
| -------------- | ------------------------- |
| Document       | PG/INT/IT-WLK-001, part 2 |
| Revision       | v3.1, 21-Nov-26           |
| Owner          | IT                        |
| Approver       | IT Head                   |
| Classification | INTERNAL                  |

Phase F (30 November to 14 December 2026) with BD's urgent fixes (P0a, 2 to 4 December). By the end, BD publishes from its own clean repository, the four live harms are fixed, and the Intranet and Assets have their apps, identities, sites, shared code and the staff directory, ready for the exam.

---

## Lesson 10, one repository per app: a clean start (F2 first part, F3, F4)

_About 6 hours over two days._

**Know first.** Lesson 6; Tier 1, item 7; Tier 7, item 2.

**Why.** Three ideas.

1. **One repository per app, plus `perfact-platform`.** A push to `perfact-bd` can publish only BD; a teammate is given only the repository he works in; each deploy token lives in one repository. The cost is that code two apps need is copied into each (Lesson 16).
2. **Fresh history.** `git clone`, a fork, GitHub's "Import repository", "Use this template" and splitting a folder out all carry the old history across, secret and billing CSV included. `git archive` exports the files of one commit and nothing else. A new, empty repository plus an archive of today's files is a clean start.
3. **An allow-list.** You write down what may go in and read it before the first commit; anything not on the list stays out. `check-repo.sh` then refuses data files, photos, names containing "@" or "draft", CONFIDENTIAL documents, `Memory.md`, the exam bank or key, `.env`, `local.settings.json`, files over 1 MB and anything that looks like a secret. It runs before every commit on your Mac (a hook) and first in every workflow run.

**Steps, part A: `perfact-platform`.**

1. GitHub, New repository: `perfact-platform`, Private, with no README, `.gitignore` or licence.
2. `mkdir -p ~/work/perfact-platform && cd ~/work/perfact-platform && git init -b main`, then `git config user.email "<your perfactgroup.in address>"`.
3. The assistant drafts `shared/tools/check-repo.sh`, `shared/tools/sync-shared.sh` and `.gitignore`. Read each aloud and say what it refuses or does.
4. Copy `provision.js` and `export-lists.js` from the old repository's `provisioning/` into `provisioning/`. The assistant adds `--app`, `--env` and `--schema` and the refusal of an empty value, and drafts `grants.js` and `access.json` (directory lists only). Read them.
5. Copy the INTERNAL documents of v3.1 into `docs/`. Never `README.md` or `Memory.md`.
6. Turn on the hook: `mkdir .githooks`; the assistant drafts `.githooks/pre-commit`, which runs the check; `chmod +x .githooks/pre-commit`; `git config core.hooksPath .githooks`.
7. Test it: `touch "test@x.csv" && git add . && git commit -m test`. The commit is refused. `git reset` and delete the file.
8. `git add . && git commit -m "perfact-platform: tools, provisioning, documents"`, `git remote add origin https://github.com/pmat101/perfact-platform.git`, `git push -u origin main`.

**Steps, part B: `perfact-bd`.**

9. GitHub, New repository: `perfact-bd`, Private, empty.
10. In the old clone: `cd ~/work/intranet-v2-msws && git switch main && git pull`, then `mkdir -p ~/work/bd-import && git archive main app api provisioning | tar -x -C ~/work/bd-import`.
11. `mkdir -p ~/work/perfact-bd && cd ~/work/perfact-bd && git init -b main`, and set your email as in step 2.
12. Arrange the files by the allow-list in F3: `mv ~/work/bd-import/app web`, `mv ~/work/bd-import/api api`, `mkdir schema scripts`, `mv ~/work/bd-import/provisioning/schema*.js schema/`, `mv ~/work/bd-import/provisioning/backfill-stages.js ~/work/bd-import/provisioning/list-billing-starts.js scripts/`, `echo 22 > .nvmrc`.
13. `mkdir api/test-dev && mv api/test/mint.test.js api/test/sequences.test.js api/test/settings.test.js api/test-dev/`. In `api/package.json`, set `"test": "node --test \"test/*.test.js\""`. The three moved tests write to the development site and are run only by hand.
14. Copy `check-repo.sh` and `sync-shared.sh` from `perfact-platform` into `scripts/`, and set up the hook as in step 6.
15. The assistant drafts `.github/workflows/deploy.yml` from TRD.md section 6.2. Read it with me: runs on a push to `main`; only when the pusher is `pmat101`; one run at a time; read-only rights; actions pinned to exact versions; the repository check; the tests; publishing with `production_branch: main`, `app_location: web`, `api_location: api`; then `/api/health` must show the new commit. BD has no `shared.lock` until Lesson 23, and the workflow skips that check until then.
16. `find . -type f -not -path "./.git/*" -not -path "*/node_modules/*" | sort`. Read the list beside F3's allow-list; remove anything not on it. `rm -rf ~/work/bd-import`.
17. `scripts/check-repo.sh` passes. `cd api && npm ci && npm test && cd ..` passes.
18. `git add . && git commit -m "perfact-bd: first commit from ad2822a, no history"` and `git remote add origin https://github.com/pmat101/perfact-bd.git`. Do not push yet.
19. Azure portal, `swa-perfact-intranet`, Overview, Manage deployment token, Reset. Copy the new token into `perfact-bd`, Settings, Secrets and variables, Actions, New repository secret `AZURE_STATIC_WEB_APPS_API_TOKEN`, and into the password manager. From this moment the old repository cannot publish.
20. `git push -u origin main`. Watch Actions: check, test, publish, health, all green.
21. In the old repository, delete `.github/workflows/deploy-bd.yml` and, under Settings, Secrets, its token secret. Commit and push: no run starts.
22. Open BD: the dashboard, one project page and `/api/health` behave as before. Push a harmless change (a comment in `web/index.html`) and see it live within minutes.

**Steps, part C: retire the old repositories.**

23. Old repository, Settings, Collaborators: remove everyone.
24. `cd ~/work && git clone --mirror https://github.com/pmat101/intranet-v2-msws.git old.git && cd old.git && git bundle create ../intranet-v2-msws.bundle --all && git bundle verify ../intranet-v2-msws.bundle`.
25. Upload the bundle to IT's restricted library. Delete `old.git` and the local bundle.
26. Keep aside, outside every repository, in `~/work/keep/`: `legacy/apps-script/`, and `drafts/home/draft-home.html` and `drafts/home/team-slider.js` from the old clone. Not `team-data.js`: its names go into the directory in Lesson 17. You need them in Lesson 16.
27. GitHub, the old repository, Settings, Archive. Once the bundle has verified, Settings, Delete this repository. Then ask GitHub Support to remove cached views of it.
28. The same for `pmat101/perfact-intranet-26-27`: bundle, verify, store, archive, delete.
29. Open `pmat101/pg_intranet_2.0`, which is public. Read what it holds; make it private or delete it.
30. Ask Adarsh and Ayush to delete their old clones. Delete yours, the MacBook Air's included.

**Check.** F3 and F4's Verify lines: `perfact-bd` publishes within minutes of a push; the old repository publishes nothing; signed out, each old address returns 404; the bundle verifies.

**Gotcha.** Anything that starts from the old repository brings its history with it. And `git archive` takes only committed files, so work left uncommitted on your Mac is not in it: right for `local.settings.json`, wrong for anything you meant to keep.

**Note to Memory.** Why fresh history, in one line; where the bundles are; the date each old repository was deleted; what `pg_intranet_2.0` held and what you did with it.

---

## Lesson 11, BD's urgent fixes (P0.10, P0.11, P0.12, P0.15)

_About 2 days, 2 to 4 December 2026._

**Know first.** Lessons 7 and 8; Git branches (Tier 1, item 7).

**Why.** Four live harms. A team head's browser receives amounts in BD's answers, so anyone can read them in the Network tab although the page hides them (P0.10). Two routes accept any role (P0.11). Links longer than 255 characters fail to save (P0.12). A personal address is written into the handover mail's copy list (P0.15). Each fix gets its own branch, so each can be read, tested and merged alone.

**Steps.**

1. Local running. In `~/work/perfact-bd/api`: `cp local.settings.json.example local.settings.json`. Fill in the tenant ID, BD's client ID and secret (from the password manager), the development `SITE_ID` (ending `d535e`) and `MAIL_REDIRECT_ALL` with your own address. Until Lesson 15 gives you `Perfact Dev`, this is the only way to run BD on your Mac; Git never takes this file.
2. If BD's registration lacks the redirect address `http://localhost:4280` (Lesson 5, step 2), add it under Authentication.
3. `npm ci`, then from the repository folder `swa start web --api-location api`. Open `http://localhost:4280`, sign in and open the dashboard: it shows development data.
4. P0.10: `git switch -c p0-10-money`. The assistant drafts `api/test/money-shaping.test.js` first, with Graph replaced by a stand-in. Run `npm test` in `api/`: it fails, which proves it looks at the right thing.
5. Remove amounts for TeamHead at the places named in P0.10: `functions/pipeline.js` lines 114 to 130, `lib/work-list.js` lines 98, 116, 126 and 145, `functions/outcomes.js` lines 90 to 92 and 151. `npm test` passes.
6. On the development site, set your own `UsersRoles` row to TeamHead; wait five minutes for the role cache; open a project locally and check the Network tab shows no amount, including inside step descriptions. Set your role back.
7. `git switch main && git merge p0-10-money && git push`. Watch the run publish.
8. P0.11: `git switch -c p0-11-roles`. Name the allowed roles in `documents.js` (line 287) and `groups.js` (line 28); test locally with an unlisted role (403); merge and push.
9. P0.12, the columns first. On `bd-pipeline-dev`, for each of the 14 link columns in P0.12: List settings, the column, change to "Multiple lines of text", plain text, save.
10. `git switch -c p0-12-links`. Change the same columns to `note` in the schema files at the lines P0.12 lists, and add length checks for every single-line field in page and server. Save a 474-character link through billing start, commercials, handover and closure on development.
11. Make the same 14 column changes on `bd-pipeline-prod`. Then merge and push.
12. On production, complete the billing start refused on 26 October 2026.
13. P0.15: `git switch -c p0-15-cc`. Remove the personal address from the handover copy list (`api/src/lib/mail-bd.js` line 522); a standing copy, if one is wanted, becomes a `MAIL_` setting. Merge and push.
14. On a call with a team head: they open a project on production; you watch their Network tab with them; no amount appears.

**Check.** P0.10, P0.11, P0.12 and P0.15's Verify lines on production.

**Gotcha.** `provision.js` never changes an existing column, so a type change is made twice: by hand on each site, and in the schema file. Change production's columns before merging code that sends long values, or the first long link fails live.

**Note to Memory.** Each fix with its date and commit; the local running commands.

### Quiz 5

1. Which ways of starting a repository from the old one carry its history, and which does not?
2. Name five things `check-repo.sh` refuses.
3. Why were `mint`, `sequences` and `settings` moved out of `api/test/`?
4. In what order did you reset the deploy token, store the secret and push, and why that order?
5. Why was hiding amounts on a team head's page not enough, and where are they removed now?
6. Why are production's columns changed before the code that writes long links is merged?

---

## Lesson 12, the exam draft and the trust boundary (E1)

_Reading, then one change in SharePoint; about 4 hours._

**Know first.** Tier 2, item 6; Tier 3, items 1 and 3.

**Why.** A web page is files the browser downloads and runs on the person's own device. Everything the page needs arrives there first, and the person can read it, change it while it runs, and send back whatever they like. The line between their device and a computer we control is the **trust boundary**. The COO's exam keeps everything on the device side: the questions with their answers, the marking, the start time and the "one attempt" rule in browser storage, and the result as a mail draft the joiner can edit. The screens are good and we keep them; what moves is the trust.

**Steps.**

1. Make `~/Desktop/exam-review`, outside every repository, and unzip the package there. Never inside a repository folder: the package holds every answer.
2. List the files: `index.html` (69 lines, the screens), `app.js` (128 lines, all the logic), `config.js` (15 lines of settings), `questions.js` (the bank), `staticwebapp.config.json`, `README.md`, `Joiner_Instructions.md`, and a single-file version of the same thing.
3. Read `config.js`: time allowed 40 minutes, pass mark 14 of 18, HR's address, `allowRetake`, `showCorrectAnswers`, `enableHrView`, purposes and departments. For each, say where it lives in the new design (a row in the Intranet's `Settings`, or nowhere).
4. Read `app.js` by function name: `hash`, `rng` and `shuffle` (a shuffle seeded from the typed email), `hrView`, `start`, `begin`, `run`, `updateTimer`, `draw`, `submit`, `showResult`. For each, write "browser" or "server" for the new design.
5. Read `staticwebapp.config.json`: it relies on the built-in sign-in at `/.auth/login/aad`, which on the Free plan admits any Microsoft or GitHub account. That is why our apps refuse it.
6. Open `index.html` in the browser and start with a made-up name. In the developer tools: Sources, find where the answers are; Network, reload and watch them arrive; Application, Local storage, find the start time, clear storage, reload, and the "one attempt" is gone. Finish, and see that the result mail can be edited before sending.
7. E1: in HR's SharePoint library, create a folder; under its permissions, stop inheriting and leave only HR and yourself. Upload the master `questions.js` and `Answer_Key_HR_ONLY.csv`.
8. Advanced permissions, Check permissions, for an ordinary staff account: no access.
9. Delete copies of the package from mail, chats and shared folders. Ask the COO whether either version was ever hosted or circulated (README 34).
10. On paper, draw a sitting's life: Assigned, In progress, Completed, Cancelled. On each arrow, the route (assign, start, answer, submit, close, cancel) and who may call it.
11. Write the `start` response field by field. Check that nothing in it shows which option is right.
12. Read TRD.md section 3.3, BackendSchema.md section 4 and AppFlow.md section 4.1 against your drawing.
13. Send the decisions in README 30 to 34 to the COO and HR.
14. Keep the screens for Lesson 21: copy `index.html`, `app.js` and `logo.png` (never `questions.js`) to `~/work/keep/exam-screens/`. Then delete `~/Desktop/exam-review`.

**Check.** For each of the five things the exam must protect (the key, the mark, the time, one attempt per person, who the person is), you can say where it lives in the draft, how a joiner could change it, and where it lives in the new design. E1's Verify line: a staff account cannot open HR's folder.

**Gotcha.** Hiding is not protecting. A setting such as `enableHrView: false`, or code made hard to read, hides nothing: whatever the browser can use, the person can read. A shuffle is safe only if the server does it.

**Note to Memory.** The trust boundary in one sentence; the four states and their routes as a small table; the dates the decisions went to the COO and HR.

---

## Lesson 13, one subscription, nine apps (F5)

_About 2 hours._

**Know first.** Tier 7, item 1; Tier 4, item 3; Lesson 4.

**Why.** An Azure **subscription** is a billing container; **resource groups** are folders inside it; a **Static Web App** is one website with its Functions. The Free plan allows ten per subscription. Six production apps and three development apps (BD, the Intranet and Accounts, where a mistake costs most) make nine. Assets, Projects and MIS are tested on your Mac against their development sites. A budget alerts; it does not stop spending. Each app is created with deployment source "Other", so Azure writes nothing into GitHub, and with previews off.

**Steps.**

1. Terminal: `az login`, `az account set --subscription "Perfact-Intranet"`, `az account show`.
2. Portal, Resource groups, Create: `rg-intranet-prod`, region Central India. Then `rg-intranet-dev`, the same way.
3. Create a resource, Static Web App: resource group `rg-intranet-prod`, name `swa-pg-intranet`, plan Free, the same Functions region as BD's app (shown on its Overview), deployment source **Other**. Review and create.
4. The same for `swa-pg-assets` in `rg-intranet-prod`, and `swa-pg-intranet-dev` and `swa-pg-bd-dev` in `rg-intranet-dev`.
5. For each of the four: `az resource update --resource-group <group> --name <app> --resource-type "Microsoft.Web/staticSites" --set properties.stagingEnvironmentPolicy=Disabled`.
6. For each: `az staticwebapp show --name <app> --query stagingEnvironmentPolicy` prints `"Disabled"`.
7. For each, Application Insights: enable, and choose the existing `appi-perfact-intranet`.
8. Record each default address in ids.md.
9. For each, Manage deployment token: copy it into the password manager. It goes into a repository's secrets in Lesson 16.
10. Cost Management, Budgets: the ₹500 budget still covers the whole subscription.

**Check.** F5's Verify line: five apps listed, BD's included, each with previews Disabled; the budget unchanged.

**Gotcha.** Choosing GitHub as the deployment source makes Azure commit its own workflow into a repository, one that publishes on every push and builds previews: exactly what we control ourselves.

**Note to Memory.** The two resource groups and what is in each; why nine apps fit one subscription.

### Quiz 6

1. Name three ways a joiner could pass the COO's draft without knowing the answers.
2. Why must the server, not the page, set the order of the options?
3. Why do our apps refuse the built-in sign-in the draft relies on?
4. A joiner's laptop dies at minute 20. What happened in the draft, and what happens in the new design?
5. How many Free Static Web Apps does the plan need, what is the limit, and which apps have no development app?
6. Why "Other" as the deployment source?

---

## Lesson 14, identities, tokens and audiences (F6)

_About 4 hours._

**Know first.** Tier 2 entire; Lesson 5.

**Why.** Each production app gets its own registration, so a token for one app opens nothing in another: a token's **audience** names the one app it is for. Four are made now: `Perfact Intranet` and `Perfact Assets` for production; `Perfact Dev` for every development app and your Mac, test data only; and `Perfact Provisioning`, used only from your Mac to create lists and grants, with no sign-in. BD's registration is renamed `Perfact BD`. Their Graph permissions, `Sites.Selected` and `Lists.SelectedOperations.Selected`, mean "nothing until granted". Mail is limited by Exchange RBAC for Applications: a **management scope** lists the mailboxes an app may send as.

**Steps.**

1. Entra admin centre, App registrations, New registration: `Perfact Intranet`, single tenant, redirect platform "Single-page application", address the default address of `swa-pg-intranet`.
2. Manifest: `requestedAccessTokenVersion` 2.
3. Expose an API: Application ID URI `api://<client ID>`; add the scope `access_as_user`.
4. API permissions, Microsoft Graph, Application: `Sites.Selected` and `Lists.SelectedOperations.Selected`; then Delegated `User.Read`. Grant admin consent.
5. Certificates and secrets, New client secret, custom end date equal to BD's secret of 4 November 2026. Copy the Value (not the Secret ID) straight into the password manager.
6. Enterprise applications, `Perfact Intranet`: note its Object ID.
7. `pwsh`, `Connect-ExchangeOnline`, then `New-ServicePrincipal -AppId <client ID> -ObjectId <enterprise object ID> -DisplayName "Perfact Intranet"`, then `New-ManagementRoleAssignment -App <client ID> -Role "Application Mail.Send" -CustomResourceScope "IntranetSenders"`.
8. Steps 1 to 7 again for `Perfact Assets`, with `swa-pg-assets`'s address.
9. `Perfact Dev`: steps 1 to 6 with three redirect addresses (`swa-pg-intranet-dev`, `swa-pg-bd-dev`, `http://localhost:4280`).
10. For `Perfact Dev`'s mail: `New-ManagementScope -Name IntranetDevSenders -RecipientRestrictionFilter "PrimarySmtpAddress -eq '<test mailbox>'"` (README 39), then the service principal and a role assignment in that scope.
11. `Perfact Provisioning`: no redirect address, no API; Application `Sites.Selected` only; admin consent; a secret.
12. Rename `Perfact-Intranet` to `Perfact BD` (Branding and properties). In Exchange, `Set-ServicePrincipal -Identity <BD's client ID> -DisplayName "Perfact BD"`.
13. Record every client ID in ids.md and the common expiry in the credential calendar.
14. `Test-ServicePrincipalAuthorization` for `Perfact Intranet` and `Perfact Assets` with support@ (in scope) and a staff mailbox (not); for `Perfact Dev` with support@ (not) and the test mailbox (in scope).

**Check.** F6's Verify line, as in step 14.

**Gotcha.** Exchange needs the enterprise application's Object ID, not the registration's. Copy a secret's Value, never its Secret ID.

**Note to Memory.** The five identities and what each may do; why the audience matters.

---

## Lesson 15, sites, grants and the first export (F7, F10)

_About 4 hours._

**Know first.** Tier 5, item 1; Lesson 5, steps 9 to 12.

**Why.** Each app's database is a SharePoint site with no Microsoft 365 group, IT the only owner and no staff permissions, so nobody can open the lists and get round the app's rules. Because the apps hold `Sites.Selected`, they reach nothing until someone grants them a site, as read, write, manage or full control. A site grant needs `Sites.FullControl.All`, which no app holds, so you make each one yourself in Graph Explorer. Then the first **weekly export**: separate apps keep one app's fault from spreading, but each record still exists once, so a copy is kept on a different site.

**Steps.**

1. SharePoint admin centre, Sites, Create, Communication site: `intranet-dev`, owner you. Then `intranet-prod`, `assets-dev` and `assets-prod`.
2. On each new site, Site permissions: only you as owner; remove any visitors or members group access.
3. Graph Explorer, `GET https://graph.microsoft.com/v1.0/sites/perfactgroup933.sharepoint.com:/sites/intranet-dev`, and note the `id`. Repeat for each new site.
4. For each grant in F7, `POST https://graph.microsoft.com/v1.0/sites/{id}/permissions` with `{"roles":["write"],"grantedToIdentities":[{"application":{"id":"<client ID>","displayName":"<name>"}}]}`, using `fullcontrol` for `Perfact Provisioning`.
5. The grants: `Perfact Provisioning` full control on the four new sites and both BD sites; `Perfact Intranet` write on `intranet-prod`; `Perfact Assets` write on `assets-prod`; `Perfact Dev` write on `intranet-dev`, `assets-dev` and `bd-pipeline-dev`.
6. `GET https://graph.microsoft.com/v1.0/sites/{id}/permissions` on each site: exactly the grants of step 5. Record them in `Memory.md`, the site IDs in ids.md.
7. Switch your Mac to `Perfact Dev`: in `~/work/perfact-bd/api/local.settings.json`, replace BD's client ID and secret with `Perfact Dev`'s, and set `MAIL_SENDER_SUPPORT` and `MAIL_SENDER_ADMIN` to the test mailbox. Run BD locally and sign in again. BD's own secret is no longer on your Mac.
8. F10: create the IT-only backup library on a separate site you own (for example IT's restricted site).
9. Run `node provisioning/export-lists.js --env prod --app bd` from `perfact-platform` with `Perfact Provisioning`'s settings; move the output to the backup library; delete the local copy.
10. In one BD list's settings, Versioning settings: item version history is on.

**Check.** F7 and F10's Verify lines: each site lists exactly its grants; a staff account is refused; the export is in the library; versioning confirmed.

**Gotcha.** Graph Explorer refuses a grant on a site you are not a member of, even as global administrator. Address sites by path, since some operations mishandle the commas in a site ID. A grant takes about a minute to apply, so a refusal inside that minute may be stale.

**Note to Memory.** Who makes site grants and why; the grants on each site; where the export went.

### Quiz 7

1. A token issued for BD is sent to the Intranet's API. What happens, and why?
2. What stops `Perfact Dev`'s secret sending mail as support@?
3. Why can `Perfact Provisioning` not make its own site grant?
4. Management chose separate apps "so that if one app is down or has a wrong entry we have backup". What do separate apps give, and what do they not?
5. Whose secret is in your `local.settings.json` after Lesson 15, and what can it reach?

---

## Lesson 16, shared code at a pinned version; two new repositories (F2 second part, F8)

_About 6 hours._

**Know first.** Tier 4; `fetch`; Node's test runner; Lesson 8, steps 3 to 6.

**Why.** Several apps need the same code: token checks, Graph access with the site map, the filter-escaping helper `lit()`, paging, mail and errors, and in the browser MSAL and the API caller. It lives once, in `perfact-platform/shared/`, with its own tests. Each app carries a **copy** at a named version: `sync-shared.sh shared-v1.0` copies the tagged files into `web/shared/` and `api/src/shared/` and writes `shared.lock` with the version and a fingerprint of every file. The workflow recomputes the fingerprints and fails if anyone edited the copy by hand. A **tag** names one commit forever; a fix becomes `shared-v1.1`, and each app takes it when ready. Every Static Web App also has a **side door**, its built-in sign-in at `/.auth/login/aad` and `/.auth/login/github`; two routes answering 404 close it.

**Steps.**

1. In `perfact-platform`, `git switch -c shared-v1`. The assistant drafts `shared/api/` from BD's `lib/` as F2 lists (`auth.js`, `graph.js` with the site map, `odata.js` with `lit()`, `paging.js`, mail, errors), `shared/web/` (MSAL, `auth.js` reading `/api/public-config`, `api.js`) and `shared/test/`. Read each file and compare it with BD's original.
2. `node --test "shared/test/*.test.js"` passes. Merge to `main`, push.
3. `git tag shared-v1.0 && git push origin shared-v1.0`.
4. GitHub: `perfact-intranet` and `perfact-assets`, private, empty. Locally, `git init -b main` in each, your email, the hook.
5. In each, the layout of Architecture.md section 3. Run `scripts/sync-shared.sh shared-v1.0` and read the `shared.lock` it writes.
6. The assistant drafts each app's `health` Function, `web/staticwebapp.config.json` (`node:22`, the headers, the Content Security Policy, `{ "route": "/.auth/login/aad", "statusCode": 404 }` and the same for `github`) and `deploy.yml`. Read them.
7. A plain page at `web/index.html`.
8. In `perfact-intranet`, `reference/apps-script/` from `~/work/keep/` after reading `config.js` for addresses and IDs, and `reference/home-draft/` with the two drafts.
9. Each repository's secret: `swa-pg-intranet`'s token in `perfact-intranet`, `swa-pg-intranet-dev`'s as a second secret there; `swa-pg-assets`'s in `perfact-assets`; `swa-pg-bd-dev`'s as a second secret in `perfact-bd`.
10. `perfact-intranet`: commit, push to a `dev` branch; watch `swa-pg-intranet-dev` publish. Then merge to `main` and push.
11. `perfact-assets`: commit and push to `main`.
12. Open `/api/health` on each; open `/.auth/login/aad` and `/.auth/login/github` on each: 404.
13. Edit one line in `web/shared/` by hand, push to `dev`, and watch the workflow fail at the fingerprint check. Undo it.

**Check.** F8's Verify line: `/api/health` answers on each; both built-in sign-in addresses return 404; the hand edit fails the workflow.

**Gotcha.** A shared fix reaches an app only when that app syncs the new tag. Note which app is on which version, so a fix is never assumed to be everywhere.

**Note to Memory.** What `sync-shared.sh` and `shared.lock` do; which tag each app is on; what the side door is.

---

## Lesson 17, one staff directory for six apps (F9)

_About 3 hours._

**Know first.** Lesson 9, steps 1 to 3.

**Why.** Roles are kept once, on the Intranet site, so a leaver is deactivated once and loses every app within five minutes, the length of the role cache. `UsersRoles` holds each person's main role; `ModuleAccess` holds one row per person per app or capacity (ExamAdmin, InventoryEditor, the Accounts capacities); a person with no row is Staff. `Teams` holds each team with its full mail address and becomes the one team list for every app.

**Steps.**

1. In `perfact-intranet/schema/`, the assistant drafts the directory lists of BackendSchema.md section 4. Check each column's type and index against the document.
2. From `perfact-platform`: `node provisioning/provision.js --app intranet --env dev --schema ../perfact-intranet/schema --dry-run`. Read what it would create.
3. The same without `--dry-run`. Then again with `--dry-run`: nothing left to create.
4. Steps 2 and 3 with `--env prod`.
5. `Teams`: the ten delivery teams, each address checked in the Exchange admin centre first, and the exam's 17 departments as Kind Function.
6. Copy `UsersRoles` from `bd-pipeline-prod` by script, dry run first.
7. Compare row by row: count, email, role, active flag. BD keeps reading its own copy until Lesson 40.

**Check.** F9's Verify line: counts equal, every row matching, and a second dry run finds nothing to do.

**Gotcha.** A column's internal name is fixed when it is created, and `provision.js` never changes a type, so get each column right on development before production.

**Note to Memory.** Main role versus capacity; what `provision.js` will and will not do; the row counts.

### Quiz 8

1. Why is shared code copied into each app at a tagged version, instead of each app reading `perfact-platform` directly?
2. A teammate edits a file inside `web/shared/` to fix a bug. What happens on the next push, and what should he have done?
3. What do the two 404 routes close, and why do they matter on the Free plan?
4. A leaver is deactivated at 10:00. By when have they lost every app?
5. A column has the wrong type on production after `provision.js`. Will running it again fix it?

---

## Answers, Quizzes 5 to 8

**Quiz 5.** (1) Clone, fork, import, template and folder split carry history; `git archive` (or copying files) does not. (2) Any five of: data files, photos, names with "@" or "draft", CONFIDENTIAL documents, `Memory.md`, the exam bank or key, `.env`, `local.settings.json`, files over 1 MB, secrets. (3) They write rows or move counters on the development site and need a settings file, so they cannot run in the workflow. (4) Commit ready, then reset the token, store it as the secret, then push: the gap in which nothing can publish is a few minutes, and the first push publishes at once. (5) The amount still travelled in the API's answer and could be read in the Network tab; it is now removed where the answer is built, by role. (6) Otherwise the first long link saved on production fails, because the column still holds 255 characters.

**Quiz 6.** (1) Read the answers in the developer tools; clear browser storage and sit again; edit the result mail; sit under someone else's typed name. (2) Whoever shuffles knows where the correct option went, and the page must never know. (3) On the Free plan it admits any Microsoft or GitHub account, and limiting it needs the Standard plan. (4) Draft: progress lived in that laptop's browser and was lost while the timer ran on. New: answers are on the server, and the same sitting opens elsewhere with the time left. (5) Nine; ten; Assets, Projects and MIS. (6) Choosing GitHub makes Azure commit its own workflow that publishes on every push and builds previews.

**Quiz 7.** (1) Refused with 401, because its audience is BD's client ID, not the Intranet's. (2) Its RBAC scope, `IntranetDevSenders`, covers only the test mailbox. (3) A site grant needs `Sites.FullControl.All`, which no app holds; you make it in Graph Explorer as an administrator. (4) They give isolation: one app's outage, bad publish, broken list or leaked secret stays in that app. They do not give a second copy: a wrong entry reaches every reader by the next morning, so backups are separate. (5) `Perfact Dev`'s; it can write to the development sites only and send only as the test mailbox.

**Quiz 8.** (1) A Static Web App publishes only its own repository's files, and a pinned copy means a change in `perfact-platform` reaches an app only when that app has been tested with it. (2) The fingerprint check fails and nothing publishes; he should fix it in `perfact-platform`, tag a new version and sync it. (3) The built-in sign-in for Microsoft and GitHub accounts, which on the Free plan admits anyone with such an account. (4) By about 10:05, when the five-minute role cache runs out. (5) No; `provision.js` never changes an existing column. Fix it by hand on the site and in the schema file.
