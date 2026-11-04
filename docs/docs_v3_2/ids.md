# ids.md, public identifiers

| Control        | Value                                         |
| -------------- | --------------------------------------------- |
| Document       | PG/INT/IT-IDS-001                             |
| Revision       | v0.4, 04-Nov-26. Supersedes v0.3 of 03-Nov-26 |
| Owner          | IT                                            |
| Classification | INTERNAL                                      |

**Changes from v0.3.** The Intranet's resources are created first, in phase PE: the development subscription, `swa-pg-intranet` and `swa-pg-intranet-dev`, the `Perfact Intranet`, `Perfact Dev` and `Perfact Provisioning` registrations, and the two Intranet sites. The rest follow in P1. The repository was made private on 4 November 2026.

**Changes from v0.2.** The intranet becomes six apps (decision of 3 November 2026). This revision adds the planned subscription, apps, sites, registrations and addresses by name. Each identifier is recorded here when the resource is created, never before.

**What belongs here.** Public identifiers only: tenant and client IDs, subscription and resource names, site addresses. They travel in URLs and in the browser's own traffic, and anyone maintaining the system needs them.

**What never belongs here, or anywhere in the repository.** Client secrets, deploy tokens, job keys, connection strings or any other credential. Secrets live in each Static Web App's environment variables and the password manager; development deploy tokens and production job keys are GitHub secrets; production deploy tokens are only in the password manager. A secret committed here stays in the Git history after deletion and must be rotated.

## Microsoft 365 and Entra ID

| Item                 | Value                                                                  |
| -------------------- | ---------------------------------------------------------------------- |
| Tenant               | perfactgroup.in                                                        |
| Tenant ID            | 62acdb32-484e-47ca-9e3a-0b58359edbb5                                   |
| Sign-in authority    | https://login.microsoftonline.com/62acdb32-484e-47ca-9e3a-0b58359edbb5 |
| Access token version | 2 (`requestedAccessTokenVersion` set to 2 in each manifest)            |

| Registration                                                               | Application (client) ID              | Enterprise application object ID     | Status                                                                      |
| -------------------------------------------------------------------------- | ------------------------------------ | ------------------------------------ | --------------------------------------------------------------------------- |
| `Perfact BD` (today named Perfact-Intranet; renamed in P1.3, ID unchanged) | a0640e62-6b90-4c4b-999c-0ed595a6b4c8 | 3755c710-0ae7-4b1e-8f12-b008e0d7bbee | Live. API scope `api://a0640e62-6b90-4c4b-999c-0ed595a6b4c8/access_as_user` |
| `Perfact Intranet`                                                         | Recorded when created                | Recorded when created                | Planned, PE (E3)                                                            |
| `Perfact Accounts`                                                         | Recorded when created                | Recorded when created                | Planned, P1.3                                                               |
| `Perfact Projects`                                                         | Recorded when created                | Recorded when created                | Planned, P1.3                                                               |
| `Perfact Assets`                                                           | Recorded when created                | Recorded when created                | Planned, P1.3                                                               |
| `Perfact MIS`                                                              | Recorded when created                | Recorded when created                | Planned, P1.3                                                               |
| `Perfact Dev`                                                              | Recorded when created                | Recorded when created                | Planned, PE (E3); every development app                                     |
| `Perfact Provisioning`                                                     | Recorded when created                | Recorded when created                | Planned, PE (E3); no sign-in role                                           |

The enterprise application's object ID differs from the app registration's, and both are labelled "Object ID" on similar pages. Exchange RBAC needs the enterprise application's; the wrong one fails silently.

## Azure

| Item                     | Value                                                                                                                                                                                                                                                                  |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Billing account          | PERFACT GROUP, Microsoft Customer Agreement                                                                                                                                                                                                                            |
| Production subscription  | Perfact-Intranet, e0b665de-b85f-49ae-b9b7-0f83253c0445. Budget ₹500 a month, alerts at 50, 90 and 100 per cent                                                                                                                                                         |
| Development subscription | Perfact-Intranet-Dev, planned (PE, E2). Budget ₹100 a month, alerting on any spend                                                                                                                                                                                     |
| Resource groups          | `rg-bd-pipeline` (BD, Central India, live); `rg-intranet-prod` (the other five production apps, Central India, planned; the Intranet's in PE, the rest in P1); `rg-intranet-dev` in the development subscription (the six development apps, Central India, planned PE) |
| Application Insights     | appi-perfact-intranet, Central India; every app logs under its own role name                                                                                                                                                                                           |

| App      | Production Static Web App                                | Default address                                         | Custom domain                    | Development Static Web App |
| -------- | -------------------------------------------------------- | ------------------------------------------------------- | -------------------------------- | -------------------------- |
| BD       | swa-perfact-intranet, Free plan (its name cannot change) | https://delightful-hill-04d74c200.7.azurestaticapps.net | bd.perfactgroup.in (P1.15)       | swa-pg-bd-dev              |
| Intranet | swa-pg-intranet (PE)                                     | Recorded when created                                   | intranet.perfactgroup.in (P3.3)  | swa-pg-intranet-dev (PE)   |
| Accounts | swa-pg-accounts                                          | Recorded when created                                   | accounts.perfactgroup.in (P4.12) | swa-pg-accounts-dev        |
| Projects | swa-pg-projects                                          | Recorded when created                                   | projects.perfactgroup.in (P7.5)  | swa-pg-projects-dev        |
| Assets   | swa-pg-assets                                            | Recorded when created                                   | assets.perfactgroup.in (P5.5)    | swa-pg-assets-dev          |
| MIS      | swa-pg-mis                                               | Recorded when created                                   | mis.perfactgroup.in (P8.2)       | swa-pg-mis-dev             |

BD's default address keeps working after bd.perfactgroup.in is attached, so links in mails already sent still open.

## SharePoint

| Item                             | Development                                                                                              | Production                                                                                                |
| -------------------------------- | -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| BD address                       | https://perfactgroup933.sharepoint.com/sites/bd-pipeline-dev                                             | https://perfactgroup933.sharepoint.com/sites/bd-pipeline-prod                                             |
| BD site ID                       | perfactgroup933.sharepoint.com,989aee89-20bc-4be5-9d30-10ed63b1c2a8,a1b7a325-78af-4b81-b43a-abbe461d535e | perfactgroup933.sharepoint.com,379c982b-c09d-468b-b870-9a19c675b0c4,fdacc96a-ae01-48a7-aa32-101252c2248a  |
| BD app permission today          | `manage`, held by the production registration                                                            | `manage`; drops to `write` in P1.10                                                                       |
| BD created                       | August 2026, phase B0                                                                                    | 15-Sep-26                                                                                                 |
| Intranet sites (planned, PE, E4) | `intranet-dev`                                                                                           | `intranet-prod`; address and site ID recorded when created                                                |
| Other sites (planned, P1.4)      | `accounts-dev`, `projects-dev`, `assets-dev`, `mis-dev`                                                  | `accounts-prod`, `projects-prod`, `assets-prod`, `mis-prod`; addresses and site IDs recorded when created |

The two BD site IDs differ only in their last two segments, which is easy to miss when reading output. A script's first line prints the site it is working on: production ends `c2248a`, development `d535e`.

In Graph Explorer, address sites by path, `perfactgroup933.sharepoint.com:/sites/bd-pipeline-prod:`, rather than by ID, since some operations mishandle the commas in the ID. Permission changes take about a minute to apply; a refusal seen inside that minute may be stale.

## Code

| Item               | Value                                                                                                                                                       |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GitHub repository  | pmat101/intranet-v2-msws, private (again from 04-Nov-26), in the IT Head's account                                                                          |
| Production release | `scripts/release.js <app>` from the IT Head's machine, built in PE (E12); until then `swa deploy` by hand from P0.4; nothing deploys production from GitHub |
| Development deploy | `.github/workflows/dev.yml` on push to `dev` (P1.13)                                                                                                        |

## Mail

Policy set on 25 August 2026: `support@perfactgroup.in` sends for BD, Accounts and HR forms; `admin@perfactgroup.in` for the rest. The mapping is in `mail-senders.js`, and the two addresses are the settings `MAIL_SENDER_SUPPORT` and `MAIL_SENDER_ADMIN`. A third sender, `bd.pipeline@perfactgroup.in`, is proposed for BD mail (README, decision 14).

`Mail.Send` is an application permission, so without restriction an app could send as any mailbox. Two independent controls restrict it.

**Application access policy.** The mail-enabled security group `sg-intranet-senders@perfactgroup.in` holds only the sending mailboxes; the policy restricts the BD registration to that group. Verified: granted for both service mailboxes, denied for a staff mailbox. Microsoft has said this feature will be retired.

**RBAC for Applications.** The Exchange service principal for the BD registration was created against its enterprise application's object ID. The management scope `IntranetSenders` covers the sending mailboxes; the role assignment `Intranet-MailSend` grants `Application Mail.Send` within it. Verified with `Test-ServicePrincipalAuthorization`. Each new production sending registration (Intranet in PE, then Accounts, Projects and Assets in P1.3) gets its own service principal and assignment in the same scope, with no `Mail.Send` consent in Entra. `Perfact Dev` gets a separate scope, `IntranetDevSenders`, covering only a dedicated test mailbox, so a development secret cannot send as either service mailbox. MIS sends no mail.

Any new sending mailbox must be added to the security group and fall within the scope, or Exchange refuses it. The RBAC cmdlets load into a temporary session module; if they seem to be missing, the session has expired and needs reconnecting.

The BD registration's Entra `Mail.Send` consent remains until mail has been proved working under RBAC alone.

## Site separation, completed 15 September 2026

The production site was created as `bd-pipeline-prod`, granted `manage`, provisioned with `provision.js --site`, and seeded with `Sequences`, `Settings`, `UsersRoles` and a hand-made `PipelineStages`. Production's `SITE_ID` was changed in the Static Web App only; every local copy still points at development. From that date, real BD data goes only to production, and development holds test data only.
