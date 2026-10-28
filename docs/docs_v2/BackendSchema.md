# BackendSchema.md, data model, storage and authentication flow

| Control        | Value                                                          |
| -------------- | -------------------------------------------------------------- |
| Document       | PG/INT/IT-SCH-001                                              |
| Revision       | v1.0, 27-Oct-26. Supersedes PG/BD/IT-SCH-001 v1.1 of 12-Oct-26 |
| Owner          | IT                                                             |
| Approver       | CSO (schema owner: Governing Council)                          |
| Classification | INTERNAL                                                       |

The reference for every SharePoint list the intranet uses. Lists marked **Live** exist on both sites and are defined in `provisioning/schema.js` and the files it imports, which are the source of truth: if this document and those files disagree, the files win and this document is corrected. Lists marked **Planned** are the design for the sections still to be built; each becomes a `provisioning/schema-<section>.js` file before it is created.

## 1. Conventions

1. Lists and columns are PascalCase. A column's internal name is fixed when it is created, so columns are never renamed.
2. Keys are text columns holding issued IDs. Relationships ride on those keys and are enforced by the Functions, not by SharePoint lookups.
3. Timestamps are ISO 8601 in UTC, held as text in columns ending `Iso`. Dates without a time are `yyyy-mm-dd`. Display formatting happens in the browser.
4. **Money is integer paise.** ₹4,50,000 is stored as `45000000`; one lakh is `10000000`. Columns of type `money` are integers in paise.
5. **Single-line text holds 255 characters.** Links, payment terms, remarks and anything a person may paste at length belong in `note` (multi-line) columns. Several live link columns are still single-line and are converted in P0.5 (section 5.1). Anything copied into a single-line column is checked or truncated first.
6. `note` columns holding JSON (`Data`, `FieldChanges`, `ActionPlan`) are capped at 60,000 characters by the Functions.
7. Columns used in filters are indexed when created (marked `*` below). SharePoint allows 20 indexes per list.
8. Every register carries the audit tail `CreatedByEmail`, `CreatedAtIso`, `ModifiedByEmail`, `ModifiedAtIso`, written by the Functions from the verified sign-in. Logs (`ChangeLog`, `AccountsEvents`, `InventoryHistory`) carry their own who and when instead.
9. Rows are retired, not deleted. Allowed deletions are logged.
10. `provision.js` creates lists and adds missing columns. It never changes a column's type or a choice list; those changes are made by hand in list settings and recorded in `Memory.md`.

Types: `text` (single line), `note` (multi-line plain), `number`, `money` (integer paise), `boolean`, `choice`, `dateTime`.

## 2. Identifiers

| Identifier                                | Format                                                                                                                                           | Issued at                           | Rule                                                                  |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------- | --------------------------------------------------------------------- |
| P-Code                                    | Entity, two-digit financial year, four-digit serial, such as PE27nnnn                                                                            | BD01A                               | One per project, never re-issued. Entity prefixes PE, PR, PS, PW      |
| ProposalID                                | Entity, financial year, state code, serial, work type, sector, specification                                                                     | BD01A                               | Shares the P-Code's serial; byte-faithful to the legacy generator     |
| GroupID, CustomerID, ContactID            | `GRP-00020`, `CUS-00020`, `CON-00030`                                                                                                            | BD01A, after deduplication          | Exact match after normalising; never fuzzy                            |
| ProposalRecID, ApprovalID                 | `PRP-00005`, `APR-00014`                                                                                                                         | BD01B or BD02a; approval            |                                                                       |
| HandoverID, TermID, EntryID               | `HND-00004`, `TRM-000007`, `LED-000012`                                                                                                          | Handover, milestone, ledger row     |                                                                       |
| ClosureID, LessonID, DocumentID, ChangeID | Prefixed serials                                                                                                                                 | Closure, upload, edit               |                                                                       |
| Projects IDs                              | `UPD-`, `RGM-`, `STD-`, `OOS-`, `LIA-`, `COR-`, `FAE-` with six digits                                                                           | Each Projects record                | Planned                                                               |
| Accounts numbers                          | `SPA-2611-0001`, `BIL-2611-0001`, `PAY-2611-0001`, `RCT-2611-0001`, `VEN-00001`, `FAC-001`, `RUN-261113`, `AUD-2611-01`, `EXC-00001`, `IMP-0001` | Each Accounts record, by the server | Planned. Invoices carry the Tally number, unique per GST registration |
| Inventory code                            | Category prefix and running number: `PC/01`, `LAP/12`                                                                                            | New item                            | Planned. Never reused, even after deletion                            |
| SubmissionID                              | `FRM-000001`                                                                                                                                     | Form submission                     | Planned                                                               |

Every serial comes from `Sequences` with an ETag check, so two simultaneous requests cannot take the same number. Validation runs before a serial is allocated, so a refused request leaves no gap. Period-based Accounts serials use one row per prefix and month (for example `acc_SPA_2611`), created on first use.

## 3. The site

One site per environment: `bd-pipeline-dev` and `bd-pipeline-prod`.

| Group                | Lists                                                                                                                                                                                                                                                                                                               | Status                                      |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Shared and reference | `UsersRoles`, `ModuleAccess`, `Settings`, `Sequences`, `Teams`, `Vocabularies`, `PipelineStages`                                                                                                                                                                                                                    | Three live, one live by hand, three planned |
| BD                   | `GroupMaster`, `CustomerRegister`, `ContactRegister`, `ProjectRegister`, `QualificationApprovals`, `ProposalRegister`, `AcceptanceRegister`, `HandoverRegister`, `HandoverPersons`, `BillingMilestones`, `ExpenseLedger`, `ClosureRegister`, `LearningRegister`, `WinLossRegister`, `ProjectDocuments`, `ChangeLog` | Live                                        |
| Projects             | `DeliveryRegister`, `WeeklyUpdates`, `RegulatoryMilestones`, `ScopeBrief`, `OosStudies`, `LiaisonItems`, `VerificationCorrections`, `FaeAssignments`                                                                                                                                                                | Planned                                     |
| Accounts             | `AccountsRecords`, `AccountsEvents`, `AccountsReference`, `AccountsOutbox`                                                                                                                                                                                                                                          | Planned                                     |
| Inventory            | `InventoryCategories`, `InventoryItems`, `InventoryHistory`                                                                                                                                                                                                                                                         | Planned                                     |
| Forms                | `FormSubmissions`                                                                                                                                                                                                                                                                                                   | Planned                                     |

## 4. Shared and reference lists

**UsersRoles** (Live) `Email*`, `FullName`, `Role` (BD, LU, TechLead, CSO, COO, Accounts, Delivery, TeamHead, CSuiteOfficer, EIACoordinator, Admin, MIS), `Team`, `Active`. One main role per person. A signed-in perfactgroup.in account with no row is treated as Staff; it is never written here.

**ModuleAccess** (Planned; replaces the Accounts draft's `AccountsPeople`) `Email*`, `FullName`, `Module*` (Accounts, Projects, Inventory), `Capacities` (semicolon-separated), `PersonToken` (Accounts routing label), `Team`, `ValidFromIso`, `ValidToIso` (for cover during absence), `Active`, audit tail. One row per person per section, plus a dated row for each period of cover.

| Module    | Capacities                                                       |
| --------- | ---------------------------------------------------------------- |
| Accounts  | Requester, Maker, Checker, Approver, Admin, ViewerMgmt, BDEditor |
| Projects  | AdminHead, GeneralCoordinator, FAE                               |
| Inventory | InventoryEditor                                                  |

**Settings** (Live) `SettingKey*`, `SettingValue`, `Description`. Gate bounds `MarginFloorPct` 15, `MarginCeilingPct` 30, `VelocityFloorPerMonth` 15000000 (paise). New keys follow the same pattern; policy is data.

**Sequences** (Live) `SequenceKey*`, `NextValue`, `Notes`. Thirteen BD keys today (`project_serial`, `proposal_serial`, `group_serial`, `customer_serial`, `contact_serial`, `approval_serial`, `handover_serial`, `term_serial`, `ledger_serial`, `closure_serial`, `lesson_serial`, `document_serial`, `change_serial`), plus one key per new serial in section 2. Rows are never deleted.

**PipelineStages** (Live, made by hand) `StageNo`, `StageName`, `ClockDays`, `StallDays`, `ExitCriterion`, `Variant`, `Status`. To be added to `schema.js` before any new site is built.

**Teams** (Planned) `TeamName*`, `Kind` (Delivery, Function, WorkingGroup, Council, Management), `MailAlias`, `ColourHex`, `LegacyNames`, `Active`. Holds delivery teams with their colours, working groups (logistics, budget, IT, HR, editorial), councils and the management aliases. Mail reads aliases from here.

**Vocabularies** (Planned) `ListKey*`, `Value`, `SortOrder`, `Active`, `Notes`. Dropdown values maintained by Admin under document control, replacing the lists generated from the legacy `config.js`.

## 5. BD lists (Live)

Full column definitions are in `provisioning/schema.js`, `schema-stage5.js`, `schema-closure.js`, `schema-approval.js` and `schema-terminal.js`. Key columns:

| List                     | Holds                                        | Key columns                                                                                                                                                                                                                                                           |
| ------------------------ | -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GroupMaster`            | One canonical record per corporate group     | `GroupID*`, `CanonicalName*`, `AliasNames`, `Sector`, `Tier`, `Status`                                                                                                                                                                                                |
| `CustomerRegister`       | One row per client legal entity              | `CustomerID*`, `GroupID*`, `LegalName*`, `PGEntity`, `GSTStateCode`, `Address`                                                                                                                                                                                        |
| `ContactRegister`        | People at client companies                   | `ContactID*`, `CustomerID*`, `ContactName*`, `Email*`, `Phone`, `IsPrimary`, `StartDate`, `EndDate`                                                                                                                                                                   |
| `ProjectRegister`        | The project spine, one row per P-Code        | `PCode*`, `ProposalID*`, `ProjectName*`, `GroupID*`, `CustomerID*`, `PrimaryContactID`, `PGEntity`, `OwnerEmail*`, `Stage*`, `StageEnteredAtIso`, `Status*` (Active, OnHold, Lost, Closed), location, lead and classification fields                                  |
| `QualificationApprovals` | Decisions to pursue a lead                   | `ApprovalID*`, `PCode*`, `Decision*`, `ApprovedByEmail*`, `ApprovalRole`, `ObtainedHow`, `Superseded*`                                                                                                                                                                |
| `ProposalRegister`       | Quote ladder and commercials                 | `ProposalRecID*`, `PCode*`, twenty money columns of the cost stack and ladder, `MarginPct`, `DurationMonths`, `VelocityPerMonth`, gate results, `CSODecision`, links, `Status*`                                                                                       |
| `AcceptanceRegister`     | How the client accepted; one row per project | `PCode*`, `Mode`, `WONumber*`, `SONumber*`, `ReferenceNo`, `AcceptanceDateIso`, `WorkOrderValue`, links, GST, PAN and TAN flags and numbers, `GSTTreatment`, `PaymentTerms`, `Remarks`                                                                                |
| `HandoverRegister`       | Technical handover; one row per project      | `HandoverID*`, `PCode*`, `DeliveryPool*`, team head, C-suite officer and EIA Coordinator names and emails, `Category`, `NABETSector`, `BaselineSeason`, `EACName`, dates, links, terms, `Remarks`                                                                     |
| `HandoverPersons`        | Other people on a handover                   | `PCode*`, `HandoverID*`, `PersonName`, `PersonEmail`, `Purpose`                                                                                                                                                                                                       |
| `BillingMilestones`      | Billing schedule per project                 | `TermID*`, `PCode*`, `MilestoneName`, `MilestoneDetails`, `Sequence`, `Percent`, `Timeline`, `PlannedDateIso`, `AchievedDateIso`, `InvoiceNo`, `InvoiceDateIso`, `InvoiceAmount`, `PaymentDueIso`, `PaymentReceivedIso`, `Status` (Planned, Achieved, Invoiced, Paid) |
| `ExpenseLedger`          | Ledger rows per project                      | `EntryID*`, `PCode*`, `Source*`, `EntryType`, `InvoiceNo*`, `InvoiceDateIso`, `Amount`, `MilestoneRef`, `SentAtIso`, `PaidAtIso`                                                                                                                                      |
| `ClosureRegister`        | One row per closed project                   | `ClosureID*`, `PCode*`, links, final invoice and settlement, after-action review                                                                                                                                                                                      |
| `LearningRegister`       | Lessons for the Operations Council           | `LessonID*`, `PCode*`, `Lesson`, `Category*`, `Status*`                                                                                                                                                                                                               |
| `WinLossRegister`        | How each project ended                       | `PCode*`, `Outcome*`, `StageAtOutcome*`, `ReasonCategory*`, `Reason`, `CompetitorName`, `QuotedValue`                                                                                                                                                                 |
| `ProjectDocuments`       | Files held against a project                 | `DocumentID*`, `PCode*`, `DocumentType*`, `Label`, `FileName`, `FileUrl`, `SizeBytes`                                                                                                                                                                                 |
| `ChangeLog`              | Every edit: list, field, old, new, who, why  | `ChangeID*`, `PCode*`, `ListName*`, `FieldName`, `OldValue`, `NewValue`, `ChangedByEmail*`, `ChangedAtIso`, `Reason`                                                                                                                                                  |

**BD stage derivation.** The furthest step with evidence wins: closure, then acceptance or handover, agreed commercials, a sent date, a quote ladder, a live approval, a requested review, otherwise Lead Identified. The stored `Stage` is a cache, corrected when it drifts, and never moves backwards except by a deliberate migration flag. Lost and Closed projects are never moved.

### 5.1 Changes due on BD lists

| List                                                                                                                   | Change                                                                                                                                                                                                                                                                                                                                     | Why                                                                                                                                                                                 |
| ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AcceptanceRegister`, `ProposalRegister`, `HandoverRegister`, `ClosureRegister`, `ProjectRegister`, `ProjectDocuments` | Every link column from single-line to multi-line text, by hand on both sites and in the schema files: `WorkOrderLink`, `SalesOrderLink`, `CostComputerLink`, `FinalProposalLink`, `GanttChartLink`, `TimelineBaselineUrl`, `RelevantDocumentsUrl`, `CompletionCertificateLink`, `FeedbackFormLink`, `FNFLink`, `FilesFolderUrl`, `FileUrl` | A 474-character SharePoint link failed a billing start on 26-Oct-26; the same can happen at BD02a, BD03 and BD05                                                                    |
| `BillingMilestones`                                                                                                    | Add `PlannedAmount` (money), `MilestoneType` (Original, Additional), `AchievedByEmail`, `ProofUrl` (note); copy the planned amount from `InvoiceAmount` on existing rows still Planned                                                                                                                                                     | `InvoiceAmount` currently holds the planned amount, which Accounts would overwrite; additional milestones come from agreed out-of-scope studies; milestone achieved needs its proof |
| `ExpenseLedger`                                                                                                        | Add `AnswersEntryID*` (text). Set `Source` choices by hand to BD-WorkOrder, BD-Milestone, Milestone-Achieved, Accounts-Invoice, Manual, keeping BD02-open, TF07 and TF22 for old rows                                                                                                                                                      | The code writes BD-WorkOrder and BD-Milestone, which the schema's choices do not list; Accounts and Projects add two sources; reconciliation reads `AnswersEntryID`                 |
| `PipelineStages`                                                                                                       | Add to the schema files                                                                                                                                                                                                                                                                                                                    | Made by hand on production                                                                                                                                                          |

## 6. Projects lists (Planned)

A project enters `DeliveryRegister` when BD files the handover. Billing for Projects is read from `BillingMilestones` and Accounts; it is never kept twice.

**DeliveryRegister**, one row per P-Code, created at handover:

| Group           | Columns                                                                                                                                                                                                                                                                                                                                                      |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Identity        | `PCode*`, `ShortName`, `FullProjectName` (note), `PariveshProposalNo*`, `Proponent`, `Sector`, `EIACategory` (A, B1, B2), `ScheduleEntry`, `StateName`, `District`, `ProjectCost` (money), `LandAreaHa` (number)                                                                                                                                             |
| Committee       | `CommitteeCode` (IND1, IND2, IND3, INFRA1, INFRA2, THERMAL, COAL, NONCOAL, SEAC), `CommitteeName` (for state committees, such as "HAR SEAC"), `CommitteeFileNo`, `FollowUpStatus` (Under Examination, EDS1 Raised, EDS1 Closed, ToR Recommended, ToR Granted, EIA Uploaded, ADS Raised, ADS Closed, EC Recommended, EC Granted, Amendment Stage, Monitoring) |
| Team            | `Team*`, `AdminHeadEmail*`, `AdminHeadName`, `EIACoordinatorEmail*`, `EIACoordinatorName`, `GeneralCoordinatorEmail*`, `GeneralCoordinatorName`, `BDRepEmail`                                                                                                                                                                                                |
| Status          | `DeliveryStage*` (ToR Stage, ToR Appraisal, PH Stage, EC Stage, EC Appraisal, EC Amendment, Monitoring, Completed, Hold), `DeliveryStatus*` (On Track, At Risk, Critical, Completed, On Hold), `Priority` (HIGH, MEDIUM, LOW), `NextKeyAction` (note), `ActionDueIso*`, `LastUpdateIso`                                                                      |
| ToR and hearing | `ToRDateIso`, `ToRFileNo`, `ToRValidityIso`, `BaselinePeriod`, `PHRequired`, `PHStatus` (Not Required, Scheduled, Completed), `PHDateIso`, `PHCommitments` (note)                                                                                                                                                                                            |
| Links           | `KmlLink`, `EarlierEcLink`, `CtoLink`, `TeamsChannelLink`, `EiaUploadLink`, all notes                                                                                                                                                                                                                                                                        |
| Verification    | `VerificationStatus*` (Pending, Correction Raised, Verified), `VerifiedOnIso`, `VerifiedStage`, `VerifiedByEmail`                                                                                                                                                                                                                                            |
| Other           | `Source` (Handover, Import), `Remarks` (note), audit tail                                                                                                                                                                                                                                                                                                    |

`PariveshProposalNo` is never equal to the P-Code; the server refuses a value in P-Code form. `AdminHeadEmail` must name a person; a project without one waits as "Awaiting Admin Head".

**WeeklyUpdates** `UpdateID*`, `UpdateKey*` (P-Code and Monday date, unique), `PCode*`, `WeekOfIso*` (a Monday), `PreparedByEmail*`, `DeliveryStage`, `DeliveryStatus`, `Priority`, `NextKeyAction` (note), `ActionDueIso`, `WorkDone`, `PendingOnTeam`, `PendingOnProponent`, `PendingExternal` (notes), `AdsEdsPending` (number), `AdsEdsResponseDueIso`, `MoefccStatusNote` (note; required at EC Stage, EC Appraisal and EC Amendment), `KeyRemarks` (note; required when At Risk or Critical), `ActionPlan` (note, JSON of up to four rows: action, by, due), `NextSteps` (note), `NextReviewIso`, audit tail. Saving an update writes its stage, status, priority, next action and due date onto `DeliveryRegister`. An update can be changed only in its own week.

**RegulatoryMilestones** `MilestoneID*`, `PCode*`, `MilestoneType*` (ToR Granted, PH Conducted, EIA Uploaded, EC Applied, EC Granted, Groundwater Clearance Granted, CTO Validity, ADS Received, EDS Received), `MilestoneDateIso`, `ReferenceNo`, `Notes`, audit tail. Regulatory dates, not billing milestones.

**ScopeBrief** `StudyID*`, `PCode*`, `StudyNo`, `StudyName` (note), `StudyCategory` (Generic, Special), `InOriginalScope` (Yes, No, Partial), `OosFlag`, `FlaggedDateIso`, `FlaggedByEmail`, `StudyStatus` (Not Started, In Progress, Completed, Outsourced, On Hold), `Notes`, audit tail.

**OosStudies** `OosID*`, `PCode*`, `StudyID`, `StudyType` (WLCP, LCA, QRA, ECBA, EMMP, HRA, TIA, Archaeological, Socio-Economic, CIA, Mine Closure, Forest Study, CRZ Study, Other), `StudyName` (note), `FlaggedDateIso*`, `FlaggedByEmail*`, `BDRepEmail`, `BDStatus*` (Pending, In Discussion, Agreed, Declined), `DecisionDateIso`, `EstimatedFee`, `AgreedFee` (money), `AdditionalPORef`, `AccountsUpdated`, `TermID` (the additional milestone), `Notes`, audit tail. `AgreedFee` and `AdditionalPORef` are required when Agreed.

**LiaisonItems** `LiaisonID*`, `PCode*`, `Agency*` (PCB or SPCB, SEIAA, SEAC, EAC, IRO, MoEFCC, WRD, Forest Dept, CPCB, AAI, AERB, PESO, CRZ Authority, Revenue or DM, Other), `AgencyDetail`, `InteractionType` (Application, Follow-up, Response, Inspection, Other), `SubmissionDateIso*`, `ReferenceNo`, `Status*` (Pending, Responded, Completed), `ResponseDateIso` (not before submission), `ResponseSummary`, `NextAction` (notes), `NextActionDueIso`, audit tail. Days open is computed, never stored.

**VerificationCorrections** `CorrectionID*`, `PCode*`, `Field*` (P-Code, PARIVESH proposal number, Committee, EIA category, Sector and schedule entry, Team, Other), `Note` (note), `RaisedByEmail`, `RaisedAtIso`, `Status*` (Open, Corrected, Closed), `CorrectedByEmail`, `CorrectedAtIso`.

**FaeAssignments** `AssignmentID*`, `PCode*`, `PersonEmail*`, `PersonName`, `Discipline*` (such as HYDRO, ECOLOGY, AIR, NOISE), `AssignedDateIso`, `Active`, audit tail.

## 7. Accounts lists (Planned)

From the CSO's draft (`schema-accounts.js`), with `ModuleAccess` in place of `AccountsPeople`. Records of every type share one list, with the full record as JSON in `Data` and the columns needed for filtering lifted out.

**AccountsRecords** `Entity*`, `RecordKey*`, `DisplayID*`, `PCode*`, `Company*`, `Status*`, `AmountPaise` (money), `DocDateIso`, `Data` (note, JSON, amounts in paise), `RecordVersion` (number), audit tail. The key is `Entity` with `RecordKey`; `RecordVersion` guards against two people saving over each other.

| Entity                                       | Holds                                                                              |
| -------------------------------------------- | ---------------------------------------------------------------------------------- |
| `vendor`                                     | ACC01 registration: PAN, GSTIN, MSME, TDS section, bank details, Tally ledger name |
| `spend_approval`                             | ACC03 approval before spending, routed by amount                                   |
| `bill`                                       | ACC02 vendor bill quoting the approval, booked in Tally                            |
| `payable`                                    | Payables register lines, ranked by obligation class                                |
| `payment_run`                                | Tuesday and Friday runs and their decisions                                        |
| `facility`                                   | Loans, overdrafts and cards                                                        |
| `bill_request`                               | A claim raised from an achieved milestone                                          |
| `invoice`                                    | Invoice with its Tally number, checks and approval                                 |
| `receipt`                                    | Receipt with allocations and client TDS                                            |
| `finding`                                    | ACC05 audit finding                                                                |
| `task`, `task_instance`, `assigned_task`     | Calendar and routine tasks with evidence                                           |
| `exception`, `import_log`, `mapping_profile` | Tally import control                                                               |
| `party`, `tb_snapshot`, `return_status`      | Ledger clean-up, trial balance positions, GST and TDS return status                |

**AccountsEvents** `EventID*`, `EventAtIso*`, `UserEmail*`, `ActingRole`, `EntityType*`, `RecordID*`, `PCode*`, `Action`, `FieldChanges` (note, JSON), `Reason` (note), `Source`, `AppVersion`. Written only by the server, as part of the save it records; never edited.

**AccountsReference** `TabName*`, `Version`, `ChunkNo`, `ChunkCount`, `RowCount`, `Rows` (note, JSON), audit tail. Published reference tabs: authority matrix, statutory calendar, holidays, entities and GST registrations, ranks, tolerances, Tally mapping profiles and the rest. The highest complete version of each tab is current.

**AccountsOutbox** `MessageID*`, `ToEmail`, `Subject`, `Body` (note), `Status` (Queued, Sent, Failed), `QueuedAtIso`, `SentAtIso`, `Attempts`, `LastError`, audit tail. A record of every notice, sent at once by the API and retried by the jobs app.

Accounts reads `ProjectRegister`, `CustomerRegister`, `GroupMaster`, `AcceptanceRegister`, `ProposalRegister`, `HandoverRegister`, `BillingMilestones` and `DeliveryRegister`, and writes only `ExpenseLedger` (Accounts-Invoice rows) and `BillingMilestones` (invoice number, date, amount and status), after the invoice record itself is saved.

## 8. Inventory lists (Planned)

**InventoryCategories** `CategoryID*`, `Name*`, `Prefix*` (locked once the category has items), `GroupName`, `Fields` (note, JSON: key, label, type, options, whether it drives due-date alerts), `SortOrder`, `Active`, audit tail. Seeded with the thirty-three categories of the Admin draft.

**InventoryItems** `ItemCode*` (`PC/01`), `CategoryPrefix*`, `Status*` (Active, In Stock, Issued, Under Repair, Inactive, Lost, Scrapped), `Title`, `AssignedToEmail*`, `AssignedToName`, `Location`, `SerialNo*`, `PurchaseDateIso`, `PurchaseCost` (money), `Vendor`, `NextDueIso*` (the earliest alert date among its fields), `NextDueLabel`, `Data` (note, JSON of the category's other fields), `PhotoUrl`, audit tail. Licence keys and passwords are not stored.

**InventoryHistory** `HistoryID*`, `ItemCode*`, `EventType*` (Purchase, Issued or Assigned, Returned, Transferred, Repair or Service, Maintenance, Inspection, Reading, Payment or Invoice, Note, Other, System), `EventDateIso*`, `Note` (note), `Automatic`, `Attachments` (note, JSON of file links), `ByEmail`, `CreatedAtIso`.

## 9. Forms lists (Planned)

**FormSubmissions** `SubmissionID*`, `FormCode*`, `PCode*`, `SubmittedByEmail*`, `SubmittedAtIso*`, `Team*`, `Status` (Submitted, Approved, Returned, Rejected, Withdrawn), `Summary`, `Data` (note, JSON including any table rows), `Attachments` (note, JSON of links), `DecisionByEmail`, `DecisionAtIso`, `DecisionNote`, audit tail. One list for every form; each form's fields are defined in `api/src/forms/<code>.json`. Legacy submissions are archived as an Excel export in the site library, not loaded into this list.

## 10. Relationships

```mermaid
erDiagram
  GroupMaster ||--o{ CustomerRegister : groups
  CustomerRegister ||--o{ ContactRegister : employs
  CustomerRegister ||--o{ ProjectRegister : "is client of"
  ProjectRegister ||--o| AcceptanceRegister : "accepted by"
  ProjectRegister ||--o{ ProposalRegister : prices
  ProjectRegister ||--o| HandoverRegister : "handed over"
  ProjectRegister ||--o{ BillingMilestones : "bills by"
  ProjectRegister ||--o{ ExpenseLedger : records
  ProjectRegister ||--o| DeliveryRegister : "delivered as"
  DeliveryRegister ||--o{ WeeklyUpdates : "updated by"
  DeliveryRegister ||--o{ LiaisonItems : follows
  DeliveryRegister ||--o{ ScopeBrief : studies
  ScopeBrief ||--o| OosStudies : "out of scope"
  OosStudies ||--o| BillingMilestones : "adds milestone"
  BillingMilestones ||--o{ AccountsRecords : "invoiced in"
  ProjectRegister ||--o{ FormSubmissions : "referred by"
  InventoryCategories ||--o{ InventoryItems : contains
  InventoryItems ||--o{ InventoryHistory : records
```

Every project relationship joins on `PCode`. Accounts records join to milestones by `TermID` inside `Data`.

## 11. Who sees money

The rule for every response, enforced at the server, never on the page. The BD project view and work list do not yet meet it for team heads; P0.13 closes that.

| Data                                                  | BD  | TeamHead | EIA Coordinator, Delivery, FAE, General Coordinator | Admin Head                | Accounts capacities | Admin, MIS, CSO, COO |
| ----------------------------------------------------- | --- | -------- | --------------------------------------------------- | ------------------------- | ------------------- | -------------------- |
| Proposal and commercial amounts                       | Yes | No       | No                                                  | No                        | Yes                 | Yes                  |
| Work order value, client tax numbers, commercial mode | Yes | No       | No                                                  | No                        | Yes                 | Yes                  |
| Milestone names, percentages, timelines               | Yes | Yes      | Yes                                                 | Yes                       | Yes                 | Yes                  |
| Milestone and invoice amounts, receipts               | Yes | No       | No                                                  | Open (README, decision 3) | Yes                 | Yes                  |
| Out-of-scope fees                                     | Yes | No       | No                                                  | Open (README, decision 3) | Yes                 | Yes                  |
| Payables, vendors' bank details, facilities           | No  | No       | No                                                  | No                        | By capacity         | Yes                  |
| Inventory cost and vendor                             | No  | No       | No                                                  | No                        | Yes                 | Yes                  |

A requester in Accounts sees only their own requests. Vendors' bank account numbers are returned in full only to the capacity verifying them.

## 12. Access and authentication flow

1. The browser signs in with MSAL against the single-tenant registration; only perfactgroup.in accounts complete sign-in.
2. It obtains a version 2 access token for the API scope and sends it in `X-Perfact-Auth`.
3. The Function verifies signature, issuer, audience and expiry.
4. It resolves the main role from `UsersRoles`, Staff when there is no row, and refuses an inactive row.
5. It loads the caller's capacities for the section from `ModuleAccess`.
6. It checks the route allows the role or capacity, applies the rules, writes through Graph with the app's own identity, and shapes the response (section 11).

Staff hold no permissions on the site. The app's identity is limited to its own site: `manage` today, `write` once provisioning moves to its own registration (TRD.md, section 4).

## 13. Storage, exports and backups

1. Files sit in the site's document library in the folders listed in Architecture.md, section 10.
2. `provisioning/export-lists.js` reads every list to CSV and JSON under the gitignored `exports/` folder. Exports hold Confidential data, are never committed, and are moved to an access-controlled place or deleted when finished with.
3. SharePoint keeps version history on every list item and a 93-day recycle bin for files.
4. The legacy Google Sheet is exported once to Excel and kept in the production library, read-only, when the Apps Script intranet is switched off.

## 14. Environments

Development and production are separate sites built from the same provisioning files. Local work always uses development. Every script that writes to a site takes `--site`, must refuse an empty value (added in P0.14), and reaches production only with the provisioning registration.
