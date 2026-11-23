# Walkthrough, part 1: what exists today (Lessons 1 to 9)

| Control        | Value                     |
| -------------- | ------------------------- |
| Document       | PG/INT/IT-WLK-001, part 1 |
| Revision       | v3.1, 21-Nov-26           |
| Owner          | IT                        |
| Approver       | IT Head                   |
| Classification | INTERNAL                  |

Lessons 1 to 3 are done. Lessons 4 to 9 are about reading: what BD is made of today, where it runs, who it signs in as, where its data lives and how its code works. Only Lesson 6 and the end of Lesson 9 change anything. Line numbers refer to the code at commit `ad2822a` of 20 November 2026.

---

## Lesson 1, lock the doors (P0.1, P0.3): done 4 November 2026

**Why.** A secret is an app's password. Once it has been seen anywhere it should not be, assume someone else knows it. Making a repository private closes the door from then on, but does not take back what was read while it was open. The only remedy is to **rotate**: make a new secret, put it into production, check, and only then delete the old one, so the leaked value stops working without the live app breaking.

**What was done.** The repository was made private; a new secret was put into `swa-perfact-intranet` and every other secret on the registration deleted; BD was checked; the service principal sign-in log since 27 October 2026 looked clean; the expiry went into the credential calendar.

## Lesson 2, cleaning the history (P0.2): replaced by Lesson 10

**Why.** Git keeps every version of every file. Deleting a file in a later commit hides it from the current files, but anyone can still open the commit that added it. Rewriting history is possible but never certain, because forks, other people's clones and GitHub's cached views keep the old copy. You deferred the purge on 4 November 2026. Lesson 10 makes it unnecessary: each app starts in a new repository with no history, and the old one is kept as a bundle in IT's restricted library and deleted from GitHub.

## Lesson 3, who can deploy, and what the site gives away (P0.4 to P0.6): done 4 November 2026

**Why.** Everything inside the published folder (`app/` today, `web/` from Lesson 10) is served as a web page, whatever the repository's visibility. Pull-request previews ran untested code with production's settings at addresses anyone could open.

**What was done.** The old workflow and its secret were removed, previews turned off, the deploy token reset, and the Admin draft and staff photos taken off the live site. On 20 November 2026 you decided that every app publishes automatically on a push to `main` again, since three people push and you read their work; previews stay off.

### Quiz 1

1. You rotated a secret but deleted the old one first. What did users see, and for how long?
2. The repository is private now. Why must a leaked secret still be rotated?
3. Why is a file inside the published folder public even when the repository is private?
4. Why were pull-request previews dangerous here?
5. Who can change the live BD site today, and who can from Lesson 10?

---

## Lesson 4, the map: what runs where today

_Reading only; about 2 hours._

**Know first.** Tier 1, items 1 to 4.

**Why.** Think of each app as an office, and the six apps as six offices of one company. Today only one office, BD, is open; the old Apps Script intranet still serves the forms. Seven parts make BD work:

1. The **browser** is the front counter: pages people see and fill in (`app/` today).
2. **Entra ID** is the security desk: it checks who you are and hands you a pass, the token, made out for one office only.
3. The **Functions** are the back office (`api/`): every rule lives here, and nothing is saved without passing through it.
4. **Microsoft Graph** is the corridor from the back office to the record room.
5. **SharePoint** sites are the record rooms: `bd-pipeline-prod` for real work and `bd-pipeline-dev` for testing.
6. **Exchange** sends the letters, from two shared mailboxes, support@ and admin@.
7. **Application Insights** is the logbook of everything the back office did, mistakes included.

Around them: **Azure** hosts the pages and Functions as one Static Web App and bills the subscription; **GitHub** holds the code and publishes it.

**Steps.**

1. On paper, draw the seven parts as boxes, the browser on the left and SharePoint and Exchange on the right. Draw an arrow for each conversation: browser to Entra (sign in), browser to Functions (a request with the token), Functions to Entra (the app's own token), Functions to Graph, Graph to SharePoint, Graph to Exchange, Functions to Application Insights.
2. Open BD at its default address (`https://delightful-hill-04d74c200.7.azurestaticapps.net`) in Edge or Chrome and sign in.
3. Open the developer tools (Option, Command and I), choose Network, tick "Preserve log" and reload the page.
4. Click the request named `whoami`. Under Headers, find the request header `X-Perfact-Auth: Bearer eyJ...`: that is your token. Under Response, find your email, name, role and team.
5. Click `board` (the request to `/api/pipeline/board`). Note its status, its size and how long it took.
6. In a new tab open `/api/health` on the same address. It answers without sign-in and lists which settings are missing, by name only. Today it should say `"configured": true`.
7. Open `/forms/` and click a non-BD form card. The address changes to `script.google.com`: that is the old intranet, a second system made of Apps Script and a Google Sheet.
8. Azure portal, Subscriptions, `Perfact-Intranet`, then Cost Management, Budgets: find the ₹500 budget and its alerts. Then Cost analysis: this month's spend so far.
9. Resource groups, `rg-bd-pipeline`: note everything listed, at least `swa-perfact-intranet` and `appi-perfact-intranet`.
10. Open `swa-perfact-intranet`. Overview: the address, the plan (Free) and the source repository. Settings, Environment variables: read the **names** only (`TENANT_ID`, `CLIENT_ID`, `CLIENT_SECRET`, `SITE_ID`, the `MAIL_` settings). Do not reveal any value. Environments: only Production is listed, because previews are off.
11. Open `appi-perfact-intranet`, Logs, and run `requests | where timestamp > ago(1d) | summarize count() by name | order by count_ desc`. These are the routes people used today.
12. Compare your drawing with what you saw, and correct it.

**Check.** You can point at each box and say what it does for BD, and where BD's secrets are kept (the app's environment variables and the password manager, nowhere else).

**Gotcha.** The Environment variables page shows a secret's value with one click. Never reveal it while sharing your screen, and never copy it anywhere but the password manager.

**Note to Memory.** Your map in seven lines; the date; this month's spend.

---

## Lesson 5, identity, data and mail today: Entra, SharePoint, Graph, Exchange

_Reading only; about 3 hours._

**Know first.** Tier 2, items 1 to 4; Tier 5, items 1 to 3.

**Why.** Four Microsoft services make BD work behind the scenes. Entra says who someone is; SharePoint holds the data; Graph is how the code reaches it; Exchange sends the mail. BD has one app registration, today called `Perfact-Intranet`, which plays three parts: the browser signs people in with it, the API accepts only tokens made out to it, and the Functions reach SharePoint and Exchange as it, using its secret. Seeing exactly how it is set today makes the new identities of Lesson 14 easy to follow.

**Steps.**

1. Entra admin centre, Applications, App registrations, All applications, `Perfact-Intranet`. Overview: the Application (client) ID `a0640e62-...` and the Directory (tenant) ID `62acdb32-...`. Both are public; you will meet them again in the code in Lesson 7.
2. Authentication: the platform is "Single-page application"; note the redirect addresses (BD's address, and `http://localhost:4280` if present). Supported account types: this organisation only, which is why a personal Microsoft account cannot sign in.
3. Expose an API: the Application ID URI `api://a0640e62-...` and the scope `access_as_user`. The browser asks for this scope; the token it gets is made out to this app.
4. API permissions: write down each permission and its type. Expect `Sites.Selected` and `Mail.Send` as Application, and `User.Read` as Delegated (the person's own photo), each granted for Perfact Group.
5. Certificates and secrets: one client secret. Note its description and expiry and check the credential calendar agrees. Change nothing.
6. Manifest: find `requestedAccessTokenVersion` set to 2. Without it, Entra issues older tokens that `auth.js` would refuse.
7. Enterprise applications, `Perfact-Intranet`: its Object ID differs from the registration's. Exchange needs this one. Then Sign-in logs, Service principal sign-ins: these are BD's Functions signing in as the app.
8. Open `https://perfactgroup933.sharepoint.com/sites/bd-pipeline-dev`, Site contents. Count the lists. Open `ProjectRegister`, then Settings, List settings: read the columns and their types, then Indexed columns, then Versioning settings. Change nothing.
9. Graph Explorer (search "Graph Explorer"), signed in with your admin account. Run `GET https://graph.microsoft.com/v1.0/sites/perfactgroup933.sharepoint.com:/sites/bd-pipeline-dev`. The `id` in the answer matches ids.md; the development site's ID ends `d535e`.
10. Run `GET https://graph.microsoft.com/v1.0/sites/perfactgroup933.sharepoint.com:/sites/bd-pipeline-dev:/lists?$select=displayName`: every list on the site.
11. Run `GET https://graph.microsoft.com/v1.0/sites/perfactgroup933.sharepoint.com:/sites/bd-pipeline-dev:/lists/ProjectRegister/items?$expand=fields&$top=3`. These are the rows exactly as the Functions see them. Find `PCode` and `Stage` inside `fields`, the `@odata.etag` on each item, and `@odata.nextLink` at the end, which appears when more rows remain.
12. Run `GET https://graph.microsoft.com/v1.0/sites/<the id from step 9>/permissions`. Graph Explorer asks you to consent to `Sites.FullControl.All` for yourself; accept. The answer shows BD's registration with the role `manage`. That grant is what `Sites.Selected` waits for: without it, the app reaches nothing.
13. Exchange. In Terminal, `pwsh`, then `Connect-ExchangeOnline -UserPrincipalName <your admin address>`.
14. `Get-ApplicationAccessPolicy`: one policy limits BD's app to the group `sg-intranet-senders`, which holds only the sending mailboxes.
15. `Get-ManagementScope IntranetSenders | Format-List Name,RecipientRestrictionFilter`, then `Get-ManagementRoleAssignment Intranet-MailSend | Format-List Role,RoleAssigneeName,CustomResourceScope`: the second control, RBAC for Applications, allows Mail.Send only inside that scope.
16. `Test-ServicePrincipalAuthorization -Identity a0640e62-6b90-4c4b-999c-0ed595a6b4c8 -Resource support@perfactgroup.in`: in scope. Repeat with your own mailbox: not in scope. Then `Disconnect-ExchangeOnline`.

**Check.** For BD you can say: which ID the browser uses, which secret the server uses, which sites it may touch and with what role, which mailboxes it may send as, and the two controls that limit its mail.

**Gotcha.** Two different pages both say "Object ID". The registration's and the enterprise application's differ, and Exchange needs the enterprise application's; the wrong one fails without a clear error.

**Note to Memory.** BD's identity in five lines: client ID, API scope, permissions, site grants, mail controls.

### Quiz 2

1. Name the seven parts of the map and what each does for BD, one line each.
2. Where are BD's secrets kept, and where must they never be?
3. What does `/api/health` tell you, and what does it never tell you?
4. BD's client ID is written in the page's code. Why is that safe?
5. What two controls stop BD's mail permission sending as a staff mailbox?
6. What does `Sites.Selected` allow before any grant, and what grant does BD hold today?

---

## Lesson 6, the old repository, how BD publishes, and this week's tidy-up (F1)

_About 3 hours. Changes the old repository._

**Know first.** Tier 1, item 7 (Git). The Mac set up as in Walkthrough.md section 2.1.

**Why.** The repository is the code's home and its whole history. GitHub Actions publishes it: on every push to `main`, the workflow copies `app/` and `api/` to `swa-perfact-intranet`. Whatever sits in `app/` becomes public at BD's address, which is how `team-data.js`, with the names and addresses of about 80 staff, came to be served. This lesson reads the repository and the workflow, then tidies the published folder.

**Steps.**

1. GitHub, `pmat101/intranet-v2-msws`, Settings, General. If it is public, Danger Zone, Change visibility, Private. Do this first.
2. On the Mac: `cd ~/work/intranet-v2-msws && git switch main && git pull` (or `git clone` it into `~/work` if it is not there), then `git config user.email "<your perfactgroup.in address>"`.
3. `code .` to open it in VS Code. Name what each top folder holds: `app` (published pages), `api` (Functions), `provisioning` (list definitions and scripts), `legacy` (the Apps Script snapshot), `admin-dashboard` (the Admin draft), `drafts`, `docs`, `.github`.
4. `git log --oneline -15`, then `git show --stat HEAD`. Read who changed what, and when.
5. Open `.github/workflows/deploy-bd.yml` and read it with me, line by line: its name; `on:` (a push to `main`, and `workflow_dispatch:`, the "Run workflow" button); `permissions: contents: read`; `concurrency` (one run at a time); the guard step that refuses certain paths in `app/`; the deploy step with `app_location: "./app"`, `api_location: "./api"` and the token from the secret `AZURE_STATIC_WEB_APPS_API_TOKEN`.
6. Open `app/staticwebapp.config.json`: the fallback that answers every unknown address with `index.html`, and two security headers. Note what is missing (the runtime version, a Content Security Policy, closing the built-in sign-in); later lessons add each.
7. Open `.gitignore` and `api/.gitignore`: what Git never takes (`local.settings.json`, `node_modules`).
8. Copy out what must be kept: `cp -R admin-dashboard ~/Desktop/admin-draft` (for IT's restricted library, used in Lesson 26) and `cp -R drafts/photos ~/Desktop/photos-for-HR` (to hand to HR, then delete your copy).
9. Move the drafts: `mkdir -p drafts/home && git mv app/lib/team-data.js app/lib/team-slider.js app/forms/draft-home.html drafts/home/`.
10. In `app/forms/topbar.html` line 164, change the Home link from `/forms/draft-home.html` to `/forms/`.
11. In `deploy-bd.yml`, delete the one line `workflow_dispatch:`, and under the deploy step's `with:` add `production_branch: "main"`.
12. `git rm -r drafts/photos admin-dashboard docs`. The latest documents are kept in IT's library, not here.
13. `grep -rn "team-data\|team-slider\|draft-home" app/` prints nothing.
14. `git status`, read the list, then `git commit -m "F1: drafts and personal files out of app/; no manual runs"` and `git push`. Watch Actions until the run is green.
15. In a private window, open `<BD address>/lib/team-data.js`. You get BD's own page (the fallback of step 6) or 404, never the staff list. Actions no longer offers "Run workflow".
16. GitHub, Insights, Traffic: for 19 and 20 November, note views, unique visitors, clones, unique cloners, referring sites and popular content. Then Insights, Forks. GitHub keeps traffic for 14 days, so this must be done before 3 December 2026.
17. SharePoint, `bd-pipeline-prod`, Site contents: note the item counts of `ProjectRegister`, `GroupMaster` and `CustomerRegister`. Lesson 23 needs them.

**Check.** F1's Verify line: no staff list at `/lib/team-data.js`; no "Run workflow"; the traffic and fork check written down.

**Gotcha.** Removing a file from `app/` takes it off the website, not out of history. It stays readable to anyone with the repository until Lesson 10 retires the old repository.

**Note to Memory.** The workflow in three lines; what was moved and deleted; the traffic and fork figures for 19 and 20 November; the three row counts. If any clone or fork is unexplained, tell the COO (README 43).

---

## Lesson 7, BD's pages: what runs in the browser

_Reading only; about 3 hours._

**Know first.** Tier 3, items 1 to 3; Tier 2, items 2 and 3.

**Why.** BD's pages are plain HTML and JavaScript files, served as they are, with no build step. Each page does three things: signs the person in with MSAL (Microsoft's sign-in library), calls the API with the token, and shows the answer. Checks in the page are for speed and comfort only; the server repeats every one, and the server's answer decides.

**Steps.**

1. In VS Code, open `app/` and match each page to its form code, in your notebook:

   | Page                   | Form  | Purpose                                                   |
   | ---------------------- | ----- | --------------------------------------------------------- |
   | `index.html`           |       | Dashboard: what needs doing, pipeline board, lost, closed |
   | `project.html`         |       | One project's whole chain                                 |
   | `leads/leads-new.html` | BD01A | New lead; issues the P-Code                               |
   | `approval/new.html`    |       | Approval to pursue                                        |
   | `proposal/new.html`    | BD01B | Proposal and quote ladder                                 |
   | `commercials/new.html` | BD02a | Agreed commercials, margin and velocity gates             |
   | `billing/start.html`   | BD02b | Work order and billing start                              |
   | `handover/new.html`    | BD03  | Technical handover with milestones                        |
   | `closure/new.html`     | BD05  | Closure and after-action review                           |
   | `forms/`               |       | The forms directory and guideline pages (not BD)          |

2. Open `app/lib/auth-config.js`: the client ID, the authority (the tenant), `redirectUri` (wherever the page is), `cacheLocation: "sessionStorage"` and the scope `api://.../access_as_user`. All public identifiers.
3. Open `app/lib/auth.js`: `initAuth` picks up the result of a redirect back from Microsoft; `signIn` uses `loginRedirect`; `getToken` tries silently and only sends the person back to sign in if that fails; `getGraphToken` fetches a token only for the person's own photo.
4. Open `app/lib/api.js`: `call()` gets a token, puts it in `X-Perfact-Auth` (Static Web Apps overwrites the usual `Authorization` header on its way to the Functions, so a custom header is used), calls `/api/<path>`, and turns an error answer into a message.
5. Open `app/index.html` at its module script (about line 566). Find `api.get("whoami")` (line 1016) and `api.get("pipeline/board")` (line 748). Follow what the page does when a call fails.
6. In the browser, Sources: open `index.html`, set a breakpoint on the `whoami` line, reload, step over it and look at `me`.
7. Application, Session storage: MSAL's entries, the tokens among them. Close the tab and open BD again: you sign in afresh, because session storage dies with the tab.
8. Open `app/lib/money.js` and `app/lib/vocab.js`: money travels as whole paise and is shown in lakh; the financial years and other fixed lists.
9. Open `app/lib/locked-pcode.js`: once a lead has its P-Code, later forms keep it fixed.
10. In `app/leads/leads-new.html`, find the `clientRef` sent with each new lead. Then read the comment at the top of `api/src/functions/leads.js`: the server uses it to refuse a double submission.
11. In `app/billing/start.html`, find "Mirrors api/src/lib/tax-ids.js. Change both together": the same check in two places, the server's deciding.

**Check.** You can explain how a page gets a token, where it keeps it, how it calls the API, and why a page's checks protect nothing on their own.

**Gotcha.** Hiding something on the page is not protecting it. Until Lesson 11, BD's API still sends amounts to team heads; their page hides them, but the Network tab shows them.

**Note to Memory.** The pages and their form codes; the three steps every page takes.

### Quiz 3

1. Why does `app/` matter more than any other folder in the repository?
2. What did `workflow_dispatch:` add, and why was it removed?
3. Why may `/lib/team-data.js` return a page rather than 404?
4. Where does MSAL keep BD's tokens, and what happens when the tab closes?
5. Why does the token travel in `X-Perfact-Auth`?
6. A check exists in both a page and the server. Which one decides, and why keep both?

---

## Lesson 8, BD's server: one request from click to mail

_Reading only; about 3 hours._

**Know first.** Tier 4; Tier 2, items 2 and 3; Tier 5, item 5.

**Why.** Every BD Function follows one pattern: check the token, find the person's role, validate the input, take any numbers it needs, write the records through Graph, refresh the project's stage, send the mail, and answer. Learn it once in `handover.js` and you can read every other route.

**Steps.**

1. Open `api/`: `host.json` (logging), `package.json` (two libraries: `@azure/functions` and `jose`, which checks tokens), `src/functions/` (18 files, the routes), `src/lib/` (20 files, shared helpers), `test/`.
2. Run `grep -n "route:" api/src/functions/*.js`. The routes:

   | Route                                                 | Method    | File                              | Does                                     |
   | ----------------------------------------------------- | --------- | --------------------------------- | ---------------------------------------- |
   | `health`                                              | GET       | `health.js`                       | Settings present, names only; no sign-in |
   | `whoami`                                              | GET       | `whoami.js`                       | Who you are and your role                |
   | `leads`                                               | POST      | `leads.js`                        | New lead (BD01A), P-Code issued          |
   | `groups/search`                                       | GET       | `groups.js`                       | Suggests client groups while typing      |
   | `approval`                                            | POST      | `approval.js`                     | Approval to pursue                       |
   | `proposal`, `proposal/sent`                           | POST      | `proposal.js`, `proposal-sent.js` | Quote ladder (BD01B); sent to client     |
   | `commercials`                                         | POST      | `commercials.js`                  | Agreed figures (BD02a)                   |
   | `billing/start`                                       | POST      | `billing.js`                      | Work order, billing start (BD02b)        |
   | `handover`                                            | POST      | `handover.js`                     | Handover and milestones (BD03)           |
   | `closure`                                             | POST      | `closure.js`                      | Closure (BD05)                           |
   | `lost`, `reopen`                                      | POST      | `lost.js`, `reopen.js`            | Mark lost; return to the pipeline        |
   | `pipeline/work`, `pipeline/board`, `pipeline/project` | GET       | `pipeline.js`                     | Work list, board, one project            |
   | `pipeline/lost`, `pipeline/closed`                    | GET       | `outcomes.js`                     | Lost and closed lists                    |
   | `pipeline/client`                                     | GET       | `client.js`                       | A project's client contacts              |
   | `documents`, `documents/upload`, `documents/remove`   | GET, POST | `documents.js`                    | Project documents                        |
   | `ledger/reconcile`                                    | GET       | `reconcile.js`                    | Compares the ledger's two halves         |

3. Read `api/src/lib/auth.js`, all 66 lines: the header, `jwtVerify` against Microsoft's public keys with the issuer and audience (it also checks expiry), then the `@perfactgroup.in` check.
4. Read `api/src/lib/roles.js`: `UsersRoles` read once and kept five minutes; `$top=999` reads one page only (Lesson 23 fixes this); `no_role` and `inactive` refusals.
5. Read `api/src/lib/graph.js`: the app's own token from `CLIENT_ID` and `CLIENT_SECRET`, reused until five minutes before it expires; every call retried on 429 and 503 after the wait Graph asks for.
6. Read `api/src/lib/sequences.js`: the number is read with its ETag and written back with `If-Match`; if someone else got there first, SharePoint answers 412 and it tries again, up to eight times.
7. Open `api/src/functions/handover.js` at `handle` (line 141) and follow it: token (144), role (151), validation (`validate`, line 40), billing start must exist (189), the handover number (227), the handover record (229), other persons (273), milestones and ledger rows (303 to 325), the project's name (356), the stage (388), the mail (393), and an answer with no amounts (426).
8. Read `api/src/lib/stage-machine.js` to line 60: the stage is worked out from which records exist, never typed.
9. Read `api/src/lib/mail.js` and `mail-senders.js`: the sender chosen by form family; `MAIL_REDIRECT_ALL` sends every message to one tester; a mail failure never fails the save.
10. Read `api/src/functions/whoami.js` and `health.js` in full: the simplest two routes.
11. Run the tests that need no network, from the repository folder: `node api/test/stage-machine.test.js`, then the same for `next-action`, `quote-ladder`, `commercials`, `reconcile`, `ids` and `ids.golden`. Each prints its checks and ends "passed". Do not run `mint`, `sequences` or `settings`: they write to the development site.
12. Application Insights, Logs: `traces | where timestamp > ago(30d) | where message has "UNHANDLED" | project timestamp, message | order by timestamp desc`. Find the billing start refused on 26 October 2026 and read why.

**Check.** You can name the ten steps of the handover request in order, and say which helper does each.

**Gotcha.** A route that reads a list of people or projects with `$top=999` gets the first 999 and silently stops. Nothing fails until a list grows past 999 rows.

**Note to Memory.** The ten steps, one line each; the test command; the log query.

---

## Lesson 9, BD's data, numbers and stages; stopping the legacy counter (P0.14)

_About 3 hours. Ends with a change to the old repository and to the live Apps Script._

**Know first.** Tier 5, items 1, 4 and 5; Tier 6, item 1.

**Why.** BD's lists are described in files (`provisioning/schema*.js`), and `provision.js` creates whatever is missing on a site, so development and production are built from the same description. A project is one row in `ProjectRegister`, keyed by its P-Code, with its client in `GroupMaster`, `CustomerRegister` and `ContactRegister`, and its later steps in their own lists. P-Codes come from the `project_serial` counter in `Sequences`. The old Apps Script intranet has its own counter for the same numbers, and it has stood at 4095 since BD went live at 4096. One more lead through the old BD01A page would issue a P-Code production has already given: hence P0.14, this week.

**Steps.**

1. Open `provisioning/schema.js` and list each `name:` with the `description:` beside it. Then `schema-stage5.js`, `schema-approval.js`, `schema-closure.js` and `schema-terminal.js`: which lists each adds.
2. In `ProjectRegister`'s definition, mark the columns with `indexed: true` and the `choice` columns.
3. Open `provisioning/provision.js`: it reads the definitions, compares them with the site and creates what is missing; `--dry-run` only reports. Note that it never changes an existing column.
4. Open `api/src/lib/ids.js` and the first cases of `api/test/ids.golden.test.js`: how the P-Code (`PE274027`) and the ProposalID are built, and why 50 real legacy rows guard the format.
5. Find the money columns in the schema files (whole numbers, paise) and see how `app/lib/money.js` shows them in lakh.
6. Open `legacy/apps-script/Code.js`: `doGet` (line 8) picks the page from `?page=`; `getNextProjectSerial` (line 19) reads the `sequences` sheet under a lock and adds one. Two counters for one series is how duplicates happen.
7. P0.14, first half, in the old repository: in `app/forms/index.html`, the BD cards (lines 770 to 824) link through `SCRIPT_URL` (line 916) to Apps Script. The assistant drafts the change so they open the BD app instead; you read it, make it, commit and push.
8. P0.14, second half, in the live Apps Script project (script.google.com): note the current `project_serial` value in the Google Sheet's `sequences` tab.
9. In `doGet`, before the template is built, return a short notice for `BD00` to `BD05`: "BD forms have moved to the BD app", with its address.
10. At the top of `getNextProjectSerial`, throw an error that says the legacy P-Code counter is stopped.
11. Deploy, Manage deployments, edit the existing web app deployment, Version: New version, Deploy. The address stays the same.
12. Open the legacy BD01A address: the notice shows. Check `project_serial` in the sheet: unchanged.

**Check.** P0.14's Verify line: the legacy BD01A address shows the notice, and the legacy `project_serial` is unchanged after a try.

**Gotcha.** "New deployment" makes a new address and leaves the old one running the old code. Always edit the existing deployment and choose "New version".

**Note to Memory.** BD's lists in groups (project, client, steps, money, system); how a P-Code is made; the date the legacy counter stopped and its last value.

### Quiz 4

1. Name, in order, the steps the handover Function takes.
2. What does `jwtVerify` check, and what does `auth.js` add after it?
3. Two people create a lead at the same moment. What stops them getting the same P-Code?
4. Why is a project's stage worked out rather than typed?
5. A handover saved, but its mail failed. What does the person see, and why?
6. Why did the legacy counter have to stop, and why "New version" rather than "New deployment"?

---

## Answers, Quizzes 1 to 4

**Quiz 1.** (1) BD stopped working for everyone, from the deletion until the new secret was in production. (2) Anyone who cloned the repository while it was public still has the secret; only rotation makes their copy useless. (3) Static Web Apps publishes everything in that folder as the website, whatever the repository's visibility. (4) Every preview ran untested code with the production secret and site, at an address anyone could open. (5) Today anyone who pushes to `main` of the old repository; from Lesson 10, only a push by you to `perfact-bd`'s `main`, because the workflow runs only for your account.

**Quiz 2.** (1) Browser: pages and forms. Entra: checks who you are and issues the token. Functions: every rule and every save. Graph: the way the Functions reach Microsoft 365 data. SharePoint: the lists, BD's database. Exchange: sends the mail. Application Insights: the log of what happened. (2) In the app's environment variables and the password manager; never in a repository, document, chat or mail. (3) Whether each required setting is present, by name; never a value. (4) A client ID only names the app; without the secret, which never leaves the server, it opens nothing. (5) The application access policy limiting the app to `sg-intranet-senders`, and the RBAC scope `IntranetSenders` with the assignment `Intranet-MailSend`. (6) Nothing at all; BD holds `manage` on both BD sites.

**Quiz 3.** (1) Everything in it is published at BD's address. (2) A "Run workflow" button that publishes whatever is on the chosen branch without a push; removed so only a push to `main` publishes. (3) The navigation fallback answers every unknown address with `index.html`. (4) In session storage; it is cleared, and the person signs in again in a new tab. (5) Static Web Apps replaces the `Authorization` header with its own token on the way to the Functions. (6) The server decides, because a person can change or skip the page; the page's copy gives a fast answer while typing.

**Quiz 4.** (1) Check the token; find the role; validate; confirm billing has started; take the handover number; write the handover, persons, milestones and ledger rows; update the project; refresh the stage; send the mail; answer without amounts. (2) The signature against Microsoft's keys, the issuer, the audience and the expiry; `auth.js` then requires an `@perfactgroup.in` address. (3) The ETag: the second write gets 412, reads again and takes the next number. (4) A typed status drifts; whether a record exists cannot. (5) The save succeeds and is reported as saved; a lost mail is a smaller problem than a person entering the same handover twice. (6) Its counter stood at 4095 while production issues from 4096, so it would repeat a live P-Code; a new deployment gets a new address and the old one keeps running the old code.
