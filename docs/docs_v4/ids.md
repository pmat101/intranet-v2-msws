# ids.md, public identifiers

| Control        | Value                                         |
| -------------- | --------------------------------------------- |
| Document       | PG/INT/IT-IDS-001                             |
| Revision       | v0.5, 20-Nov-26. Supersedes v0.4 of 04-Nov-26 |
| Owner          | IT                                            |
| Classification | INTERNAL                                      |

**Changes from v0.4.** Following the decisions of 20 November 2026: no development subscription; development apps exist only for BD, the Intranet and Accounts, in `rg-intranet-dev` inside the production subscription. The Intranet's and Assets' resources, `Perfact Dev`, `Perfact Provisioning` and BD's development app are created in phase F; Accounts' in P4.1; Projects' and MIS's when their phases start. Code moves to one private repository per app, and each app publishes from its own repository when `main` changes. The old repository is retired in F4.

**Changes from v0.3.** The Intranet's resources are created first, in phase PE: the development subscription, `swa-pg-intranet` and `swa-pg-intranet-dev`, the `Perfact Intranet`, `Perfact Dev` and `Perfact Provisioning` registrations, and the two Intranet sites. The rest follow in P1. The repository was made private on 4 November 2026.

**Changes from v0.2.** The intranet becomes six apps (decision of 3 November 2026). This revision adds the planned subscription, apps, sites, registrations and addresses by name. Each identifier is recorded here when the resource is created, never before.

**What belongs here.** Public identifiers only: tenant and client IDs, subscription and resource names, site addresses. They travel in URLs and in the browser's own traffic, and anyone maintaining the system needs them.

**What never belongs here, or anywhere in the repository.** Client secrets, deploy tokens, job keys, connection strings or any other credential. Secrets live in each Static Web App's environment variables and the password manager; each deploy token and job key is a GitHub secret of the one repository that uses it. A secret committed here stays in the Git history after deletion and must be rotated.

## Microsoft 365 and Entra ID

| Item                 | Value                                                                  |
| -------------------- | ---------------------------------------------------------------------- |
| Tenant               | perfactgroup.in                                                        |
| Tenant ID            | 62acdb32-484e-47ca-9e3a-0b58359edbb5                                   |
| Sign-in authority    | https://login.microsoftonline.com/62acdb32-484e-47ca-9e3a-0b58359edbb5 |
| Access token version | 2 (`requestedAccessTokenVersion` set to 2 in each manifest)            |

| Registration                                                             | Application (client) ID              | Enterprise application object ID     | Status                                                                      |
| ------------------------------------------------------------------------ | ------------------------------------ | ------------------------------------ | --------------------------------------------------------------------------- |
| `Perfact BD` (today named Perfact-Intranet; renamed in F6, ID unchanged) | a0640e62-6b90-4c4b-999c-0ed595a6b4c8 | 3755c710-0ae7-4b1e-8f12-b008e0d7bbee | Live. API scope `api://a0640e62-6b90-4c4b-999c-0ed595a6b4c8/access_as_user` |
| `Perfact Intranet`                                                       | Recorded when created                | Recorded when created                | Planned, F6                                                                 |
| `Perfact Accounts`                                                       | Recorded when created                | Recorded when created                | Planned, P4.1                                                               |
| `Perfact Projects`                                                       | Recorded when created                | Recorded when created                | Planned, start of P7                                                        |
| `Perfact Assets`                                                         | Recorded when created                | Recorded when created                | Planned, F6                                                                 |
| `Perfact MIS`                                                            | Recorded when created                | Recorded when created                | Planned, start of P8                                                        |
| `Perfact Dev`                                                            | Recorded when created                | Recorded when created                | Planned, F6; every development app and local work                           |
| `Perfact Provisioning`                                                   | Recorded when created                | Recorded when created                | Planned, F6; no sign-in role                                                |

The enterprise application's object ID differs from the app registration's, and both are labelled "Object ID" on similar pages. Exchange RBAC needs the enterprise application's; the wrong one fails silently.

## Azure

| Item                 | Value                                                                                                                                                                                                                                                                                       |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Billing account      | PERFACT GROUP, Microsoft Customer Agreement                                                                                                                                                                                                                                                 |
| Subscription         | Perfact-Intranet, e0b665de-b85f-49ae-b9b7-0f83253c0445, for production and development. Budget ₹500 a month, alerts at 50, 90 and 100 per cent. At most ten Free Static Web Apps; nine are planned                                                                                          |
| Resource groups      | `rg-bd-pipeline` (BD, Central India, live); `rg-intranet-prod` (the other five production apps, Central India; the Intranet's and Assets' in F5, the rest in their phases); `rg-intranet-dev` (the three development apps, Central India; the Intranet's and BD's in F5, Accounts' in P4.1) |
| Application Insights | appi-perfact-intranet, Central India; every app logs under its own role name                                                                                                                                                                                                                |

| App      | Production Static Web App                                | Default address                                         | Custom domain                    | Development Static Web App                  |
| -------- | -------------------------------------------------------- | ------------------------------------------------------- | -------------------------------- | ------------------------------------------- |
| BD       | swa-perfact-intranet, Free plan (its name cannot change) | https://delightful-hill-04d74c200.7.azurestaticapps.net | bd.perfactgroup.in (P2.1)        | swa-pg-bd-dev (F5)                          |
| Intranet | swa-pg-intranet (F5)                                     | Recorded when created                                   | intranet.perfactgroup.in (P3.3)  | swa-pg-intranet-dev (F5)                    |
| Accounts | swa-pg-accounts (P4.1)                                   | Recorded when created                                   | accounts.perfactgroup.in (P4.12) | swa-pg-accounts-dev (P4.1)                  |
| Projects | swa-pg-projects (P7)                                     | Recorded when created                                   | projects.perfactgroup.in (P7.5)  | None; tested locally against `projects-dev` |
| Assets   | swa-pg-assets (F5)                                       | Recorded when created                                   | assets.perfactgroup.in (P5.5)    | None; tested locally against `assets-dev`   |
| MIS      | swa-pg-mis (P8)                                          | Recorded when created                                   | mis.perfactgroup.in (P8.2)       | None; tested locally against `mis-dev`      |

BD's default address keeps working after bd.perfactgroup.in is attached, so links in mails already sent still open.

## SharePoint

| Item                                    | Development                                                                                              | Production                                                                                               |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| BD address                              | https://perfactgroup933.sharepoint.com/sites/bd-pipeline-dev                                             | https://perfactgroup933.sharepoint.com/sites/bd-pipeline-prod                                            |
| BD site ID                              | perfactgroup933.sharepoint.com,989aee89-20bc-4be5-9d30-10ed63b1c2a8,a1b7a325-78af-4b81-b43a-abbe461d535e | perfactgroup933.sharepoint.com,379c982b-c09d-468b-b870-9a19c675b0c4,fdacc96a-ae01-48a7-aa32-101252c2248a |
| BD app permission today                 | `manage`, held by the production registration; `Perfact Dev` gets `write` in F7                          | `manage`; drops to `write` in W3                                                                         |
| BD created                              | August 2026, phase B0                                                                                    | 15-Sep-26                                                                                                |
| Intranet and Assets sites (planned, F7) | `intranet-dev`, `assets-dev`                                                                             | `intranet-prod`, `assets-prod`; addresses and site IDs recorded when created                             |
| Other sites (planned, in their phases)  | `accounts-dev` (P4.1), `projects-dev` (P7), `mis-dev` (P8)                                               | `accounts-prod`, `projects-prod`, `mis-prod`; addresses and site IDs recorded when created               |

The two BD site IDs differ only in their last two segments, which is easy to miss when reading output. A script's first line prints the site it is working on: production ends `c2248a`, development `d535e`.

In Graph Explorer, address sites by path, `perfactgroup933.sharepoint.com:/sites/bd-pipeline-prod:`, rather than by ID, since some operations mishandle the commas in the ID. Permission changes take about a minute to apply; a refusal seen inside that minute may be stale.

## Code

| Item                                           | Value                                                                                                                                                                                                                                     |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Account                                        | The IT Head's personal GitHub account `pmat101`, GitHub Free                                                                                                                                                                              |
| Repositories (planned, private, fresh history) | `perfact-platform` (F2), `perfact-bd` (F3), `perfact-intranet` and `perfact-assets` (F8), `perfact-accounts` (P4.1), `perfact-projects` (P7), `perfact-mis` (P8)                                                                          |
| Shared code                                    | Tags `shared-v1.0` (F2), `shared-v1.1` (P5.1), `shared-v1.2` (P5.4) in `perfact-platform`; each app's `shared.lock` names the version it uses                                                                                             |
| Publishing                                     | `.github/workflows/deploy.yml` in each app repository: a push to `main` by the IT Head publishes production; a push to `dev` publishes the development app where one exists                                                               |
| Scheduled jobs                                 | `.github/workflows/jobs.yml` in each app repository, from P5.1                                                                                                                                                                            |
| Old repositories                               | `pmat101/intranet-v2-msws` (BD today, private; publishing from `main` since 20-Nov-26) and `pmat101/perfact-intranet-26-27`, both retired in F4 to a bundle in IT's restricted library; `pmat101/pg_intranet_2.0`, public, reviewed in F4 |

## Mail

Policy set on 25 August 2026: `support@perfactgroup.in` sends for BD, Accounts and HR forms; `admin@perfactgroup.in` for the rest. The mapping is in `mail-senders.js`, and the two addresses are the settings `MAIL_SENDER_SUPPORT` and `MAIL_SENDER_ADMIN`. A third sender, `bd.pipeline@perfactgroup.in`, is proposed for BD mail (README, decision 14).

`Mail.Send` is an application permission, so without restriction an app could send as any mailbox. Two independent controls restrict it.

**Application access policy.** The mail-enabled security group `sg-intranet-senders@perfactgroup.in` holds only the sending mailboxes; the policy restricts the BD registration to that group. Verified: granted for both service mailboxes, denied for a staff mailbox. Microsoft has said this feature will be retired.

**RBAC for Applications.** The Exchange service principal for the BD registration was created against its enterprise application's object ID. The management scope `IntranetSenders` covers the sending mailboxes; the role assignment `Intranet-MailSend` grants `Application Mail.Send` within it. Verified with `Test-ServicePrincipalAuthorization`. Each new production sending registration (Intranet and Assets in F6, Accounts in P4.1, Projects in P7) gets its own service principal and assignment in the same scope, with no `Mail.Send` consent in Entra. `Perfact Dev` gets a separate scope, `IntranetDevSenders`, covering only a dedicated test mailbox, so a development secret cannot send as either service mailbox. MIS sends no mail.

Any new sending mailbox must be added to the security group and fall within the scope, or Exchange refuses it. The RBAC cmdlets load into a temporary session module; if they seem to be missing, the session has expired and needs reconnecting.

The BD registration's Entra `Mail.Send` consent remains until mail has been proved working under RBAC alone.

## Site separation, completed 15 September 2026

The production site was created as `bd-pipeline-prod`, granted `manage`, provisioned with `provision.js --site`, and seeded with `Sequences`, `Settings`, `UsersRoles` and a hand-made `PipelineStages`. Production's `SITE_ID` was changed in the Static Web App only; every local copy still points at development. From that date, real BD data goes only to production, and development holds test data only.
