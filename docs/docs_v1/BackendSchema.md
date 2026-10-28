# BackendSchema.md, data model, storage and authentication flow

| Control | Value |
| --- | --- |
| Document | PG/BD/IT-SCH-001 |
| Revision | v1.1, 12-Oct-26. Supersedes v1.0 of 19-Jul-26 |
| Owner | IT |
| Approver | CSO (schema owner: Governing Council) |
| Classification | INTERNAL |

This is the reference for every SharePoint list the app uses. It is written from the provisioning files (`provisioning/schema.js` and the files it imports), which are the source of truth: if the two ever disagree, the provisioning files win and this document is corrected. Both sites, `bd-pipeline-dev` and `bd-pipeline-prod`, are built from the same files and hold the same nineteen lists, plus one list made by hand.

## 1. Conventions

Lists and columns are PascalCase, and a column's internal name is fixed when it is created, so columns are never renamed. Keys are text columns holding minted IDs; relationships ride on those keys and are enforced by the Functions, not by SharePoint lookups. Timestamps are ISO 8601 in UTC, held as text in columns ending `Iso`; formatting for display happens in the browser.

**Money is stored as integer paise.** ₹4,50,000 is stored as `45000000`; one lakh is `10000000`. The ten-field cost stack is summed and divided into a margin, which is where decimal rounding drift appears, and integers remove it. Conversion to lakh and crore happens once, in the display layer. Columns of type `money` in the provisioning files are integers in paise.

Every register except `ChangeLog` carries the audit tail `CreatedByEmail`, `CreatedAtIso`, `ModifiedByEmail`, `ModifiedAtIso`, written by the Functions from the verified sign-in, independently of SharePoint's own metadata. Rows are never deleted from registers, with one deliberate exception: a `WinLossRegister` row is removed when a lost project is reopened (section 3.6).

## 2. Identifiers

| Identifier | Format | Minted at | Rule |
| --- | --- | --- | --- |
| P-Code | Entity, financial year (2), serial: `PE274118` | Lead (BD01A) | One per project, never re-minted. The entity prefix (PE, PR, PS, PW) makes cross-entity work for one client separate projects, joined by GroupID and CustomerID |
| ProposalID | Entity, financial year, state code, serial, work type, sector, specification: `PE27JH3853ECR1AGPL` | Lead (BD01A) | Shares the P-Code's serial. Ported from the legacy `genProposalIDnPCODE` and proved byte for byte against 50 live rows. A blank sector leaves an empty segment, as in the legacy data |
| GroupID, CustomerID, ContactID | `GRP-00020`, `CUS-00020`, `CON-00030` | Lead, after deduplication | One canonical group per corporate group; matching is exact after normalising punctuation and case, never fuzzy |
| ProposalRecID | `PRP-00005` | Quote ladder or commercials | One proposal row per project |
| ApprovalID | `APR-00014` | Approval record | Superseded rows stay, flagged |
| HandoverID, TermID, EntryID | `HND-00004`, `TRM-000007`, `LED-000012` | Handover, milestone, ledger row | |
| ClosureID, LessonID | Prefixed serials | Closure | |
| DocumentID, ChangeID | `DOC-000001`, `CHG-000001` | Upload, reopen | |

All serials come from the `Sequences` list (section 4), allocated with an ETag check so two simultaneous requests cannot take the same number. Validation runs before a serial is allocated, so a refused submission never leaves a gap.

## 3. Registers

### 3.1 Identity

**GroupMaster** `GroupID`, `CanonicalName`, `AliasNames` (note), `Sector`, `Tier`, `Notes`, `Status` (Active, Retired).

**CustomerRegister** `CustomerID`, `GroupID`, `LegalName`, `PGEntity`, `GSTStateCode`, `Address`, `Status`.

**ContactRegister** `ContactID`, `CustomerID`, `ContactName`, `Designation`, `Email`, `Phone`, `IsPrimary`, `StartDate`, `EndDate`, `Notes`. The phone captured on the lead form lands here and is shown, never retyped, on BD02 and BD03.

### 3.2 The project spine

**ProjectRegister**, one row per P-Code. Identity: `PCode`, `ClientRef` (the browser's duplicate-submission guard), `ProposalID`, `ProjectName`, `Nickname`, `GroupID`, `CustomerID`, `PrimaryContactID`, `PGEntity`. Lead: `LeadDate`, `LeadSource`, `LeadSourceName`, `LeadSourceEmail`, `StateCode`, `Sector`, `Scope`, `Specification`, `TypeOfWork`, `Service`, `ActivityProposed` (note), `CustomerClass`, `OwnerEmail`. State: `Stage`, `StageEnteredAtIso`, `Status` (Active, OnHold, Lost, Closed), `LostReason`, `LostDate`. Location: `AddressLine1`, `Village`, `Taluka`, `District`, `StateName`, `PostalCode`, `Country`. Also `FilesFolderUrl`.

`ProjectName` is a single-line text column, which SharePoint limits to 255 characters. It holds the activity description, truncated to 250, until the handover names the project properly. `Stage` is a cache of a derived value (section 5) and is never set by hand.

### 3.3 Qualification

**QualificationApprovals** `ApprovalID`, `PCode`, `Decision` (Approved, Declined, OnHold), `ApprovedByName`, `ApprovedByEmail`, `ApprovalRole`, `ObtainedHow` (including InSystem, reserved for routed approvals), `DecisionDateIso`, `Conditions`, `TechnicalNotes`, `DeclineReason`, `Superseded` (boolean), `RecordedByEmail`, `RecordedAtIso`.

This records a decision made elsewhere; it does not route one. A new decision marks earlier rows `Superseded` rather than replacing them, and only unsuperseded rows count. A `Declined` decision also writes a `WinLossRegister` row and sets the project Lost.

### 3.4 Commercials

**ProposalRegister**, one row per project, created by the quote ladder (BD01B) and updated by commercials (BD02a).

| Group | Columns |
| --- | --- |
| Identity | `ProposalRecID`, `PCode`, `Version` |
| Revenue side | `GrossFee`, `PRLab`, `PSCompliance`, `Liaison`, `SubContractor`, `NetPerfactRevenue` |
| Cost stack | `OverheadCosts`, `TestingCharges`, `AdminExpenses`, `ManpowerCosts`, `OutsourcingCosts`, `Commissions`, `OutsourcedManpower`, `SecondaryDataCosts`, `ContingencyCosts`, `SiteVisitCosts` |
| Quote ladder | `PBLBaseCost` (the sum of the stack), `PBL2Minimum` (floor), `PBL3First` (opening quote), `PBL10Final` (agreed quote) |
| Derived, server only | `MarginPaise`, `MarginPct`, `DurationMonths`, `VelocityPerMonth`, `GateMarginResult`, `GateVelocityResult`, `NeedsEscalation`, `EscalationRef`, `EscalationReason` |
| Despatch | `CSODecision`, `CSORemarks`, `CSODecidedAtIso`, `SentToClientAtIso` |
| Documents and mode | `WorkOrderLink`, `SalesOrderLink`, `CostComputerLink`, `FinalProposalLink`, `GSTTreatment`, `PRMode`, `Remarks`, `Status` |

Commercials must not overwrite `PBL2Minimum` or `PBL3First` unless it was sent them, since they belong to the quote ladder. Negotiation rounds were planned as a separate `ProposalVersionRegister`; management decided on 11 September 2026 that they are not needed, and proposal versions are kept as labelled uploads instead (section 3.7).

### 3.5 Won and delivered

**AcceptanceRegister**, one row per project. `PCode`, `Mode` (WorkOrder, Email, Verbal), `ReferenceNo`, `WONumber`, `SONumber`, `AcceptanceDateIso`, `WorkOrderValue`, `WorkOrderValidity`, `WorkOrderLink`, `SalesOrderLink`, `GSTAvailable`, `GSTNumber`, `PANAvailable`, `PANNumber`, `TANAvailable`, `TANNumber`, `GSTTreatment` (the Perfact registration billed from), `PaymentTerms`, `Remarks`.

Tax numbers are stored upper case without spaces, after format checks: PAN `AAAAA9999A`, TAN `AAAA99999A`, GSTIN `99AAAAA9999A9Z9`, and where both are given, characters three to twelve of the GSTIN must equal the PAN.

**ExpenseLedger** `EntryID`, `PCode`, `Source`, `EntryType`, `InvoiceNo`, `InvoiceDateIso`, `Amount`, `MilestoneRef`, `SentAtIso`, `PaidAtIso`, `Notes`. Billing start writes one `BD-WorkOrder` commitment row; the handover writes one `BD-Milestone` row per milestone; Accounts and the delivery bridge will add invoice rows. Received and outstanding amounts are computed from these rows, never typed.

**HandoverRegister**, one row per project. `HandoverID`, `PCode`, `DeliveryPool` (Fountain, Ocean, Pond, Pool, Reservoir, Spring, Tributary), `TeamHeadName`, `TeamHeadEmail`, `CSuiteOfficerName`, `CSuiteOfficerEmail`, `EIACoordinatorName`, `EIACoordinatorEmail`, `ScopeOfWork`, `Category`, `CategoryOtherSpecify`, `NABETSector`, `BaselineSeason`, `BaselineSeasonOtherSpecify`, `EACName`, `EACNameOtherSpecify`, `PreviousECAndConsents`, `GeneralConditionsApplicability`, `ProjectStartDate`, `GanttChartLink`, `TimelineBaselineUrl`, `TagSet`, `RelevantDocumentsUrl`, `TermsAndConditions`, `TravellingBorneBy`, `TravellingBorneByOtherSpecify`, `OverheadExpensesBorneBy`, `CurrentStatus`, `DateOfUpdatingIso`, `HandoverAtIso`, `Remarks`.

**HandoverPersons** `PCode`, `HandoverID`, `PersonName`, `PersonEmail`, `Purpose`.

**BillingMilestones** `TermID`, `PCode`, `MilestoneName`, `MilestoneDetails`, `Sequence`, `Percent`, `Timeline`, `PlannedDateIso`, `AchievedDateIso`, `InvoiceNo`, `InvoiceDateIso`, `InvoiceAmount`, `PaymentDueIso`, `PaymentReceivedIso`, `Status` (Planned, Achieved, Invoiced, Paid), `Notes`. Percentages total 100; each amount is its share of the work order, with the last milestone taking the remainder so the schedule sums exactly.

**ClosureRegister** `ClosureID`, `PCode`, `TF08Reference`, `CompletionCertificateLink`, `FeedbackFormLink`, `FNFLink`, `FinalInvoiceNo`, `FNFAmount`, `FNFDateIso`, `AARWhatWentWell`, `AARWhatDidNot`, `AARWhatWeLearned`, `AARWhatWeWouldChange`, `RemarksByBDTeam`, `RemarksByAccounts`, `ClosedByEmail`, `ClosedAtIso`.

**LearningRegister** `LessonID`, `PCode`, `Lesson`, `Category`, `OwnerCouncil`, `Status`, `RaisedByEmail`, `RaisedAtIso`.

### 3.6 Outcomes and change

**WinLossRegister** `PCode`, `Outcome` (Won, Lost), `StageAtOutcome`, `ReasonCategory` (PriceTooHigh, LostToCompetitor, ClientDeferred, ClientWithdrew, TechnicalDecline, ScopeMismatch, NoResponse, Other), `Reason`, `CompetitorName`, `QuotedValue`, `MarginPct`, `CostIncurred`, `DecidedAtIso`, `RecordedByEmail`. A loss keeps the project's stage, so the register records where in the funnel work is lost. Reopening a project deletes its loss row, by management decision of 11 September 2026: a project brought back is treated as a win.

**ChangeLog** `ChangeID`, `PCode`, `ListName`, `FieldName`, `OldValue`, `NewValue`, `ChangedByEmail`, `ChangedAtIso`, `Reason`. Append only, no audit tail. Today it records reopenings, which preserves the fact of a loss the register no longer holds. It will record every field changed by admin editing when that is built.

### 3.7 Documents

**ProjectDocuments** `DocumentID`, `PCode`, `DocumentType` (Proposal, ClientConfirmation, PurchaseOrder, WorkOrder, Correspondence, Other), `Label` (free text, such as "Round 2"), `FileName`, `FileUrl`, `SizeBytes`, `UploadedByEmail`, `UploadedAtIso`, `Notes`. The files themselves sit in the site's Documents library in one folder per P-Code, named with their type and a timestamp so two uploads cannot collide.

## 4. Configuration lists

**UsersRoles** `Email`, `FullName`, `Role`, `Team`, `Active`. Roles: BD, LU, TechLead, CSO, COO, Accounts, Delivery, TeamHead, CSuiteOfficer, EIACoordinator, Admin, MIS. Each site has its own copy, so a person needs a row on the development site to use the app locally.

**Settings** `SettingKey`, `SettingValue`, `Description`. Gate bounds: `MarginFloorPct` 15, `MarginCeilingPct` 30, `VelocityFloorPerMonth` 15000000 (paise, ₹1.5 lakh a month). Policy is data; changing a bound is a list edit, not a code change.

**Sequences** `SequenceKey`, `NextValue`, `Notes`. Thirteen keys: `project_serial`, `proposal_serial`, `group_serial`, `customer_serial`, `contact_serial`, `approval_serial`, `handover_serial`, `term_serial`, `ledger_serial`, `closure_serial`, `lesson_serial`, `document_serial`, `change_serial`. Rows are never deleted.

**PipelineStages** `StageNo`, `StageName`, `ClockDays`, `StallDays`, `ExitCriterion`, `Variant`, `Status`. Made by hand on the production site, not by the provisioning files, so it must be added to `schema.js` before the next site is built.

| No. | Stage | Clock days |
| --- | --- | --- |
| 1 | Lead Identified | 0 |
| 2 | Qualification | 7 |
| 3 | Proposal Under Preparation | 7 |
| 4 | Proposal Under Review | 3 |
| 5 | Proposal Sent | 7 |
| 6 | Negotiation | stall at 15 |
| 7 | Won and Onboarded | 5 |
| 8 | Delivered and Closed | 0 |

## 5. Stage derivation

A project's stage is computed from which records exist, never set by a person. The furthest step with evidence wins: a closure means Delivered and Closed; an acceptance or handover means Won and Onboarded; agreed commercials mean Negotiation; a sent date means Proposal Sent; a quote ladder means Proposal Under Review; a live approval means Proposal Under Preparation; a requested review means Qualification; otherwise Lead Identified. The stored `Stage` is a cache, corrected when it drifts, and never moves backwards except by a deliberate one-off migration flag. Lost and Closed projects are never moved.

## 6. Planned lists not yet built

| List | Status |
| --- | --- |
| ActivityLog, BridgeEvents, MilestoneAchievements | Planned for the delivery bridge and audit, phase B10 |
| DocumentControl | Planned for masters under document control |
| Decoder, RateCard, SectorBenchmark, TagTaxonomy, FormMapping, DeliveryPools, PGEntities, MilestoneTemplates | Reference masters awaiting management content; today the dropdowns are generated from the legacy configuration |
| QualificationReviews | Replaced by QualificationApprovals |
| ProposalVersionRegister | Dropped by management decision, 11 September 2026 |

## 7. Access and authentication

Staff never touch the SharePoint sites directly; every read and write goes through the Functions, which use the app's own identity with the `manage` role on each site and nothing wider. Security therefore lives in the Functions, not in list permissions.

1. The browser signs in with MSAL against the single-tenant app registration; only perfactgroup.in accounts can complete sign-in.
2. It obtains a version 2 access token for the app's API scope and sends it in the `X-Perfact-Auth` header. The `Authorization` header cannot be used, because Static Web Apps replaces it on the way to managed Functions.
3. Every Function verifies the token's signature, issuer, audience and expiry, then looks up the caller in `UsersRoles`; an unknown or inactive person is refused.
4. The handler checks the role, applies the business rules, writes through Graph, and shapes the response to the role. Contract values, milestone amounts and client tax numbers are never returned to delivery roles.

## 8. Environments and backups

Development and production are separate sites built from the same provisioning files; local work always uses development. Each script that writes to a site takes a `--site` value so a developer never edits local settings to reach production. A full export of every list, as CSV and JSON, is produced on demand by `provisioning/export-lists.js`, which only reads; the export holds Confidential data and is never committed.
