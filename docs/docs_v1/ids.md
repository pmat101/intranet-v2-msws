# ids.md, public identifiers

| Control | Value |
| --- | --- |
| Document | PG/BD/IT-IDS-001 |
| Revision | v0.2, 12-Oct-26. Supersedes v0.1 of 01-Aug-26 |
| Owner | IT |
| Classification | INTERNAL |

**What belongs here.** Public identifiers only: tenant and client IDs, subscription and resource names, site addresses. They travel in URLs and in the browser's own traffic, and anyone maintaining the system needs them.

**What never belongs here, or anywhere in the repository.** The client secret, connection strings, keys or any credential. Secrets live in the Static Web App's environment variables and the password manager. A secret committed here stays in the Git history after deletion and must be rotated.

## Microsoft 365 and Entra ID

| Item | Value |
| --- | --- |
| Tenant | perfactgroup.in |
| Tenant ID | 62acdb32-484e-47ca-9e3a-0b58359edbb5 |
| App registration | Perfact-Intranet, single tenant |
| Application (client) ID | a0640e62-6b90-4c4b-999c-0ed595a6b4c8 |
| API scope | api://a0640e62-6b90-4c4b-999c-0ed595a6b4c8/access_as_user |
| Access token version | 2 (`requestedAccessTokenVersion` set to 2 in the manifest) |
| Enterprise application object ID | 3755c710-0ae7-4b1e-8f12-b008e0d7bbee |
| Sign-in authority | https://login.microsoftonline.com/62acdb32-484e-47ca-9e3a-0b58359edbb5 |
| Client secret | Not recorded here |

The enterprise application's object ID differs from the app registration's, and both are labelled "Object ID" on similar pages. Exchange RBAC needs the enterprise application's; the wrong one fails silently.

## Azure

| Item | Value |
| --- | --- |
| Billing account | PERFACT GROUP, Microsoft Customer Agreement |
| Subscription | Perfact-Intranet, e0b665de-b85f-49ae-b9b7-0f83253c0445 |
| Resource group | rg-bd-pipeline, Central India |
| Static Web App | swa-perfact-intranet, Free plan |
| Default address | https://delightful-hill-04d74c200.7.azurestaticapps.net |
| Planned custom domain | intranet.perfactgroup.in |
| Application Insights | appi-perfact-intranet, Central India |
| Budget | ₹500 a month, alerts at 50, 90 and 100 per cent |

## SharePoint

| Item | Development | Production |
| --- | --- | --- |
| Address | https://perfactgroup933.sharepoint.com/sites/bd-pipeline-dev | https://perfactgroup933.sharepoint.com/sites/bd-pipeline-prod |
| Site ID | perfactgroup933.sharepoint.com,989aee89-20bc-4be5-9d30-10ed63b1c2a8,a1b7a325-78af-4b81-b43a-abbe461d535e | perfactgroup933.sharepoint.com,379c982b-c09d-468b-b870-9a19c675b0c4,fdacc96a-ae01-48a7-aa32-101252c2248a |
| App permission | `manage` | `manage` |
| Created | August 2026, phase B0 | 15-Sep-26 |

The two site IDs differ only in their last two segments, which is easy to miss when reading output. A script's first line prints the site it is working on: production ends `c2248a`, development `d535e`.

In Graph Explorer, address sites by path, `perfactgroup933.sharepoint.com:/sites/bd-pipeline-prod:`, rather than by ID, since some operations mishandle the commas in the ID. Permission changes take about a minute to apply; a refusal seen inside that minute may be stale.

## Code

| Item | Value |
| --- | --- |
| GitHub repository | pmat101/intranet-v2-msws, private |
| Deploys from | `main`, through the Static Web App's GitHub Action |

## Mail

Policy set 25 August 2026: `support@perfactgroup.in` sends for BD, Accounts and HR forms; `admin@perfactgroup.in` for the rest. The mapping is in `api/src/lib/mail-senders.js`, and the two addresses are the settings `MAIL_SENDER_SUPPORT` and `MAIL_SENDER_ADMIN`. A third sender, `bd.pipeline@perfactgroup.in`, is proposed for BD mail.

`Mail.Send` is an application permission, so without restriction the app could send as any mailbox. Two independent controls restrict it.

**Application access policy.** The mail-enabled security group `sg-intranet-senders@perfactgroup.in` holds only the sending mailboxes; the policy restricts the app to that group. Verified: granted for both service mailboxes, denied for a staff mailbox. Microsoft has said this feature will be retired.

**RBAC for Applications.** The Exchange service principal "Perfact Intranet" was created against the enterprise application's object ID. The management scope `IntranetSenders` covers the sending mailboxes; the role assignment `Intranet-MailSend` grants `Application Mail.Send` within it. Verified with `Test-ServicePrincipalAuthorization`.

Any new sending mailbox must be added to the security group and fall within the scope, or Exchange refuses it. The RBAC cmdlets load into a temporary session module; if they seem to be missing, the session has expired and needs reconnecting.

The Entra `Mail.Send` consent remains until mail has been proved working under RBAC alone (ImplementationPlan.md, H1.4).

## Site separation, completed 15 September 2026

The production site was created as `bd-pipeline-prod`, granted `manage`, provisioned with `provision.js --site`, and seeded with `Sequences`, `Settings`, `UsersRoles` and a hand-made `PipelineStages`. Production's `SITE_ID` was changed in the Static Web App only; every local copy still points at development. From that date, real BD data goes only to production, and development holds test data only.
