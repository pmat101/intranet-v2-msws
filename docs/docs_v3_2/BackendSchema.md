# BackendSchema.md, data model, storage and authentication flow

| Control        | Value                                         |
| -------------- | --------------------------------------------- |
| Document       | PG/INT/IT-SCH-001                             |
| Revision       | v2.1, 04-Nov-26. Supersedes v2.0 of 03-Nov-26 |
| Owner          | IT                                            |
| Approver       | IT Head; COO for scope                        |
| Classification | INTERNAL                                      |

**Changes from v2.0.** The Intranet site gains the three lists of the induction exam (`ExamQuestions`, `ExamPapers`, `ExamAttempts`) and the ExamAdmin capacity, and its directory lists are created in PE rather than P1; `UsersRoles` is still copied in P1.8.

**Changes from v1.0.** One site per environment becomes twelve, one per app per environment, and every list belongs to one app's site. The directory moves to the Intranet site, with `ModuleAccess` as one row per person per app or capacity. Ten `Share` lists carry what other apps may read. Out-of-scope decisions and fees move from Projects' `OosStudies` to BD's new `OosDecisions`; Projects gains `MilestoneAchievements` and MIS `MisSnapshots`. Accounts no longer writes BD's lists; `BillingMilestones` gains `PlannedAmount` and `MilestoneType`; `ProjectRegister.Status` gains `Cancelled`. Inventory becomes the Assets app, with the same lists.

Lists marked **Live** exist on both BD sites and are defined in `provisioning/schema.js` and its imports (in `provisioning/schemas/bd/` from P1), which are the source of truth. Lists marked **Planned** go into `provisioning/schemas/<app>/` before they are created.

## 1. Conventions

1. Lists and columns are PascalCase. A column's internal name is fixed when it is created, so columns are never renamed.
2. Keys are text columns holding issued IDs. Relationships ride on those keys and are enforced by the Functions, not by SharePoint lookups, which cannot cross sites in any case.
3. Timestamps are ISO 8601 in UTC, held as text in columns ending `Iso`. Dates without a time are `yyyy-mm-dd`. Display formatting happens in the browser.
4. **Money is integer paise.** ₹4,50,000 is stored as `45000000`; one lakh is `10000000`. Columns of type `money` are integers in paise.
5. **Single-line text holds 255 characters.** Links, payment terms, remarks and anything a person may paste at length belong in `note` columns. Anything copied into a single-line column is checked or truncated first.
6. `note` columns holding JSON (`Data`, `FieldChanges`, `ActionPlan`, `People`, `MilestoneAmounts`) are capped at 60,000 characters by the Functions.
7. Columns used in filters are indexed when created (marked `*` below). SharePoint allows 20 indexes per list.
8. Every register carries the audit tail `CreatedByEmail`, `CreatedAtIso`, `ModifiedByEmail`, `ModifiedAtIso`, written by the Functions from the signed-in caller. Logs (`ChangeLog`, `AccountsEvents`, `InventoryHistory`) carry their own who and when instead.
9. Rows are retired, not deleted, and allowed deletions are logged. Share rows, being derived, are the exception.
10. `provision.js` creates lists and adds missing columns. It never changes a column's type, a choice list or a uniqueness setting; those are changed by hand and recorded in `Memory.md`.
11. **Share lists** are named `Share...`, live on the owner's site and hold only the columns the sharing register `provisioning/access.json` lists for them. Every row carries `PCode*` and `PublishedAtIso` and has one key: a P-Code, a TermID or an OosID. `publish(pcode)` rebuilds a project's rows after every write that affects them (updating, adding, and deleting rows whose source is gone), and the nightly job republishes the projects whose source changed since its last run and every project once a week. Each owner site (BD, Projects, Accounts) also has a `ShareStatus` list, one row per share list (`ShareList*`, `LastRunIso`, `LastFullRunIso`, `RowCount`), which readers use for "as of" and the integrity check for freshness. Readers never write to them. Column types follow the source column.

Types: `text` (single line), `note` (multi-line plain), `number`, `money` (integer paise), `boolean`, `choice`, `dateTime`.

## 2. Identifiers

| Identifier                                | Format                                                                                                                                           | Issued by                                                    | Rule                                                                                |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| P-Code                                    | Entity, two-digit financial year, serial, such as PE27nnnn                                                                                       | BD, at BD01A                                                 | One per project, never re-issued, minted only by BD. Entity prefixes PE, PR, PS, PW |
| ProposalID                                | Entity, financial year, state code, serial, work type, sector, specification                                                                     | BD, at BD01A                                                 | Shares the P-Code's serial; byte-faithful to the legacy generator                   |
| GroupID, CustomerID, ContactID            | `GRP-00020`, `CUS-00020`, `CON-00030`                                                                                                            | BD, after deduplication                                      | Exact match after normalising; never fuzzy                                          |
| ProposalRecID, ApprovalID                 | `PRP-00005`, `APR-00014`                                                                                                                         | BD                                                           |                                                                                     |
| HandoverID, TermID, EntryID               | `HND-00004`, `TRM-000007`, `LED-000012`                                                                                                          | BD: handover, milestone (Original or Additional), ledger row |                                                                                     |
| ClosureID, LessonID, DocumentID, ChangeID | Prefixed serials                                                                                                                                 | BD                                                           |                                                                                     |
| Projects IDs                              | `UPD-`, `RGM-`, `STD-`, `OOS-`, `LIA-`, `COR-`, `FAE-` with six digits; `AchievementID` in the same pattern                                      | Projects                                                     | Planned                                                                             |
| Accounts numbers                          | `SPA-2611-0001`, `BIL-2611-0001`, `PAY-2611-0001`, `RCT-2611-0001`, `VEN-00001`, `FAC-001`, `RUN-261113`, `AUD-2611-01`, `EXC-00001`, `IMP-0001` | Accounts, by the server                                      | Planned. Invoices carry the Tally number, unique per GST registration               |
| Asset code                                | Category prefix and running number: `PC/01`, `LAP/12`                                                                                            | Assets                                                       | Planned. Never reused, even after deletion                                          |
| SubmissionID                              | `FRM-000001`                                                                                                                                     | Intranet                                                     | Planned                                                                             |
| SnapshotID                                | Built from `MonthIso` and `Kind`                                                                                                                 | MIS job                                                      | Planned. A rerun for the same month and kind replaces its row                       |

Every app that issues numbers keeps its own `Sequences` list with its own keys and prefixes; MIS issues none. Serials are allocated with an ETag check, so two simultaneous requests cannot take the same number, and only after validation, so a refused request leaves no gap. BD's thirteen keys are `project_serial`, `proposal_serial`, `group_serial`, `customer_serial`, `contact_serial`, `approval_serial`, `handover_serial`, `term_serial`, `ledger_serial`, `closure_serial`, `lesson_serial`, `document_serial` and `change_serial`. Period-based Accounts serials use one row per prefix and month (for example `acc_SPA_2611`), created on first use; Assets uses one key per category prefix. Sequence rows are never deleted.

## 3. The twelve sites

| App      | Production site    | Development site  | Status                                                                              |
| -------- | ------------------ | ----------------- | ----------------------------------------------------------------------------------- |
| Intranet | `intranet-prod`    | `intranet-dev`    | Planned: directory lists and the exam in PE, `UsersRoles` copied in P1, forms in P3 |
| BD       | `bd-pipeline-prod` | `bd-pipeline-dev` | Live; `OosDecisions` and share lists in P2                                          |
| Accounts | `accounts-prod`    | `accounts-dev`    | Planned, P4                                                                         |
| Projects | `projects-prod`    | `projects-dev`    | Planned, P7                                                                         |
| Assets   | `assets-prod`      | `assets-dev`      | Planned, P5                                                                         |
| MIS      | `mis-prod`         | `mis-dev`         | Planned, P8                                                                         |

Every site is a communication site with no Microsoft 365 group, IT as its only owner and no staff permissions. The BD sites exist and keep their data. Site addresses and IDs are in ids.md.

## 4. Intranet site: the directory, the exam and forms (Planned)

The directory lists (`UsersRoles`, `ModuleAccess`, `Teams`, `Vocabularies`, `Holidays`) are read by all six apps.

**UsersRoles** (Live on the BD sites; created here in PE and filled by script in P1.8) `Email*`, `FullName`, `Role` (BD, LU, TechLead, CSO, COO, Accounts, Delivery, TeamHead, CSuiteOfficer, EIACoordinator, Admin, MIS), `Team`, `Active`. No audit tail. One main role per person; an account with no row is Staff and is never written here. After the switch BD reads this copy and its own is kept read-only.

**ModuleAccess** (Planned, PE) `Email*`, `App*` (Intranet, BD, Accounts, Projects, Assets, MIS), `Capacity`, `Active`, audit tail. One row per person per app or capacity, so a Maker and Checker in Accounts has two rows. A row admits the person to the app it names; a capacity adds rights there without changing the main role, and must belong to that app. It replaces the Accounts draft's `AccountsPeople`.

| App      | Capacities                                                                                                                             |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Intranet | DirectoryAdmin, held by IT only; ExamAdmin, held by HR                                                                                 |
| Accounts | Requester, Maker, Checker, Approver, Admin, ViewerMgmt, AccountOwner (the project's team head, who confirms scope and sees no amounts) |
| Projects | AdminHead, GeneralCoordinator, FAE                                                                                                     |
| Assets   | InventoryEditor                                                                                                                        |
| MIS      | Viewer                                                                                                                                 |

**Teams** (Planned) `TeamName*`, `Kind` (Delivery, Function, WorkingGroup, Council, Management), `MailAlias`, `ColourHex`, `LegacyNames`, `Active`. Delivery teams with their colours, working groups (logistics, budget, IT, HR, editorial), councils and management aliases. Mail reads aliases from here.

**Vocabularies** (Planned) `ListKey*`, `Value`, `SortOrder`, `Active`, `Notes`. Dropdown values maintained by Admin under document control, replacing the lists generated from the legacy `config.js`.

**Holidays** (Planned) `HolidayDateIso*`, `Name`, `Active`. Used for every working-day count: the integrity check, Accounts clocks and Projects ageing.

**Settings** `SettingKey*`, `SettingValue`, `Description`, and **Sequences** `SequenceKey*`, `NextValue`, `Notes`: the same shape on every site that has them, holding only that app's values.

**The induction exam** (Planned, PE). Three lists, CONFIDENTIAL: the bank because it carries the answers, the sittings because they are personal results that bear on confirmation. Only the Intranet reads or writes them; they are not in the sharing register and no other app is granted them.

**ExamQuestions** `QuestionID*` (its group and position in HR's bank, such as `G5-12`), `Chapter` (number, 1 to 8), `Level` (choice: E, M, H, V; empty for a question in no paper), `QuestionText` (note), `CorrectOption`, `WrongOption1`, `WrongOption2`, `WrongOption3` (text), `InPaper` (boolean), `BankVersion*`. Written only by `scripts/exam-import.js`, so no audit tail. In the bank of November 2026 the longest option is 103 characters, so options fit single-line text; the import refuses a longer one.

**ExamPapers** `PaperCode*` (P01 to P10), `QuestionIDs` (note: the 18 IDs in the paper's built order), `LevelMix` (text, `3-6-6-3`), `Active` (boolean), `BankVersion`. Written only by the import.

**ExamAttempts** `AttemptID*` (`EX-0001`, from `Sequences`), `Email*`, `FullName`, `Team` (choice: the 17 departments of the exam package, until the `Teams` list replaces them; README, decision 4), `Purpose` (choice: Week 1, Probation confirmation), `PaperCode*`, `Status*` (choice: Assigned, InProgress, Completed, Cancelled), `AssignedByEmail`, `AssignedAtIso`, `StartedAtIso`, `DeadlineIso`, `CompletedAtIso`, `Layout` (note, JSON: the question IDs in this sitting's order, each with its option order; never sent to the browser), `Answers` (note, JSON: each position's option as shown and the server time it was saved), `DurationMinutes` and `PassMark` (numbers, as given to this sitting), `Score`, `Total` (numbers), `Passed` (boolean), `ByLevel`, `ChaptersMissed` (note, JSON), `TimeRanOut` (boolean), `CompletedBy` (choice: Joiner, HR, Job), `ResultMailedAtIso`, `CancelReason` (note), `BankVersion`, audit tail. One open sitting (Assigned or InProgress) per `Email`, checked by `assign`. A cancelled sitting keeps its row.

**FormSubmissions** (Planned, P3) `SubmissionID*`, `FormCode*`, `PCode*`, `SubmittedByEmail*`, `SubmittedAtIso*`, `Team*`, `Status` (Submitted, Approved, Returned, Rejected, Withdrawn), `Summary`, `Data` (note, JSON including any table rows), `Attachments` (note, JSON of links), `DecisionByEmail`, `DecisionAtIso`, `DecisionNote`, audit tail. One list for every form; each form's fields are defined in `apps/intranet/api/src/forms/<code>.json`. Legacy submissions are archived as an Excel export, not loaded.

## 5. BD site (Live)

Full column definitions are in `schema.js`, `schema-stage5.js`, `schema-closure.js`, `schema-approval.js` and `schema-terminal.js`. Key columns:

| List                     | Holds                                                                                                              | Key columns                                                                                                                                                                                                                                                           |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GroupMaster`            | One canonical record per corporate group                                                                           | `GroupID*`, `CanonicalName*`, `AliasNames`, `Sector`, `Tier`, `Status`                                                                                                                                                                                                |
| `CustomerRegister`       | One row per client legal entity                                                                                    | `CustomerID*`, `GroupID*`, `LegalName*`, `PGEntity`, `GSTStateCode`, `Address`                                                                                                                                                                                        |
| `ContactRegister`        | People at client companies                                                                                         | `ContactID*`, `CustomerID*`, `ContactName*`, `Email*`, `Phone`, `IsPrimary`, `StartDate`, `EndDate`                                                                                                                                                                   |
| `ProjectRegister`        | The project spine, one row per P-Code                                                                              | `PCode*`, `ProposalID*`, `ProjectName*`, `GroupID*`, `CustomerID*`, `PrimaryContactID`, `PGEntity`, `OwnerEmail*`, `Stage*`, `StageEnteredAtIso`, `Status*` (Active, OnHold, Lost, Closed; Cancelled from P2), location, lead and classification fields               |
| `QualificationApprovals` | Decisions to pursue a lead                                                                                         | `ApprovalID*`, `PCode*`, `Decision*`, `ApprovedByEmail*`, `ApprovalRole`, `ObtainedHow`, `Superseded*`                                                                                                                                                                |
| `ProposalRegister`       | Quote ladder and commercials                                                                                       | `ProposalRecID*`, `PCode*`, twenty money columns of the cost stack and ladder, `MarginPct`, `DurationMonths`, `VelocityPerMonth`, gate results, `CSODecision`, links, `Status*`                                                                                       |
| `AcceptanceRegister`     | How the client accepted; one row per project                                                                       | `PCode*`, `Mode`, `WONumber*`, `SONumber*`, `ReferenceNo`, `AcceptanceDateIso`, `WorkOrderValue`, links, GST, PAN and TAN flags and numbers, `GSTTreatment`, `PaymentTerms`, `Remarks`                                                                                |
| `HandoverRegister`       | Technical handover; one row per project                                                                            | `HandoverID*`, `PCode*`, `DeliveryPool*`, team head, C-suite officer and EIA Coordinator names and emails, `Category`, `NABETSector`, `BaselineSeason`, `EACName`, dates, links, terms, `Remarks`                                                                     |
| `HandoverPersons`        | Other people on a handover                                                                                         | `PCode*`, `HandoverID*`, `PersonName`, `PersonEmail`, `Purpose`                                                                                                                                                                                                       |
| `BillingMilestones`      | Billing schedule per project                                                                                       | `TermID*`, `PCode*`, `MilestoneName`, `MilestoneDetails`, `Sequence`, `Percent`, `Timeline`, `PlannedDateIso`, `AchievedDateIso`, `InvoiceNo`, `InvoiceDateIso`, `InvoiceAmount`, `PaymentDueIso`, `PaymentReceivedIso`, `Status` (Planned, Achieved, Invoiced, Paid) |
| `ExpenseLedger`          | BD's ledger rows per project                                                                                       | `EntryID*`, `PCode*`, `Source*`, `EntryType`, `InvoiceNo*`, `InvoiceDateIso`, `Amount`, `MilestoneRef`, `SentAtIso`, `PaidAtIso`                                                                                                                                      |
| `ClosureRegister`        | One row per closed project                                                                                         | `ClosureID*`, `PCode*`, links, final invoice and settlement, after-action review                                                                                                                                                                                      |
| `LearningRegister`       | Lessons for the Operations Council                                                                                 | `LessonID*`, `PCode*`, `Lesson`, `Category*`, `Status*`                                                                                                                                                                                                               |
| `WinLossRegister`        | How each project ended                                                                                             | `PCode*`, `Outcome*`, `StageAtOutcome*`, `ReasonCategory*`, `Reason`, `CompetitorName`, `QuotedValue`                                                                                                                                                                 |
| `ProjectDocuments`       | Files held against a project                                                                                       | `DocumentID*`, `PCode*`, `DocumentType*`, `Label`, `FileName`, `FileUrl`, `SizeBytes`                                                                                                                                                                                 |
| `ChangeLog`              | Every edit: list, field, old, new, who, why                                                                        | `ChangeID*`, `PCode*`, `ListName*`, `FieldName`, `OldValue`, `NewValue`, `ChangedByEmail*`, `ChangedAtIso`, `Reason`                                                                                                                                                  |
| `PipelineStages`         | Stage clocks, made by hand                                                                                         | `StageNo`, `StageName`, `ClockDays`, `StallDays`, `ExitCriterion`, `Variant`, `Status`                                                                                                                                                                                |
| `Settings`, `Sequences`  | Gate bounds `MarginFloorPct` 15, `MarginCeilingPct` 30, `VelocityFloorPerMonth` 15000000 (paise); thirteen serials | As section 4                                                                                                                                                                                                                                                          |

**BD stage derivation.** The furthest step with evidence wins: closure, then acceptance or handover, agreed commercials, a sent date, a quote ladder, a live approval, a requested review, otherwise Lead Identified. The stored `Stage` is a cache, corrected when it drifts, and never moves backwards except by a deliberate migration flag. Lost, Closed and Cancelled projects are never moved.

### 5.1 Changes due on BD lists

| List                                                                                                                   | Change                                                                                                                                                                                                                                                                                                                                                     | When     |
| ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `AcceptanceRegister`, `ProposalRegister`, `HandoverRegister`, `ClosureRegister`, `ProjectRegister`, `ProjectDocuments` | The 14 single-line link columns become multi-line, by hand on both sites and in the schema files: `WorkOrderLink` and `SalesOrderLink` (two lists each), `CostComputerLink`, `FinalProposalLink`, `GanttChartLink`, `TimelineBaselineUrl`, `RelevantDocumentsUrl`, `CompletionCertificateLink`, `FeedbackFormLink`, `FNFLink`, `FilesFolderUrl`, `FileUrl` | P0       |
| `BillingMilestones`                                                                                                    | Add `PlannedAmount` (money, copied from `InvoiceAmount` on rows still Planned) and `MilestoneType` (Original, Additional). Once Accounts is live the five invoice and payment columns are no longer written and stay as history; status is derived from `ShareMilestonesAchieved` and `ShareInvoiceStatus`                                                 | P2       |
| `ExpenseLedger`                                                                                                        | BD history only. `Source` choices set by hand to BD-WorkOrder, BD-Milestone and Manual, keeping BD02-open, TF07 and TF22 for old rows. No Accounts rows are written here                                                                                                                                                                                   | P0 to P2 |
| `ProjectRegister`                                                                                                      | `Status` gains `Cancelled`: a won project the client withdraws, allowed only after Won and Onboarded, with a reason                                                                                                                                                                                                                                        | P2       |
| `PipelineStages`                                                                                                       | Added to the schema files                                                                                                                                                                                                                                                                                                                                  | P1       |
| `UsersRoles`                                                                                                           | Retired once BD reads the Intranet directory; kept read-only                                                                                                                                                                                                                                                                                               | P1       |
| New                                                                                                                    | `OosDecisions` (section 5.2) and the five BD share lists (section 10)                                                                                                                                                                                                                                                                                      | P2       |

### 5.2 OosDecisions (Planned, P2)

`OosID*` (from Projects' `ShareOosFlags`), `PCode*`, `BDStatus*` (Pending, In Discussion, Agreed, Declined), `DecisionDateIso`, `AgreedFee` (money), `AdditionalPORef`, `AdditionalTermID`, `DecidedByEmail`, `Notes`, audit tail. `AgreedFee` and `AdditionalPORef` are required when Agreed. BD creates a Pending row for each published flag that has none (`OosID` unique). An Agreed decision adds an Additional milestone to `BillingMilestones` and records its TermID in `AdditionalTermID`. BD publishes the decision in `ShareOosDecisions` without the fee, and the fee in `ShareCommercials` as part of `AgreedOosFees`.

## 6. Projects site (Planned, P7)

A project enters `DeliveryRegister` when Projects takes up a published handover. Projects holds no Perfact money: no fee, milestone amount, invoice or receipt. A milestone's status comes from `ShareMilestones`, its own `MilestoneAchievements` and `ShareInvoiceStatus`.

**DeliveryRegister**, one row per P-Code (`PCode` unique):

| Group           | Columns                                                                                                                                                                                                                                                                                                                                                             |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identity        | `PCode*`, `HandoverID` (from `ShareHandovers`; empty for imported projects), `ShortName`, `FullProjectName` (note), `PariveshProposalNo*`, `Proponent`, `Sector`, `EIACategory` (A, B1, B2), `ScheduleEntry`, `StateName`, `District`, `ProjectCost` (number; the proponent's capital cost as declared for the clearance, not a Perfact fee), `LandAreaHa` (number) |
| Committee       | `CommitteeCode` (IND1, IND2, IND3, INFRA1, INFRA2, THERMAL, COAL, NONCOAL, SEAC), `CommitteeName` (for state committees, such as "HAR SEAC"), `CommitteeFileNo`, `FollowUpStatus` (Under Examination, EDS1 Raised, EDS1 Closed, ToR Recommended, ToR Granted, EIA Uploaded, ADS Raised, ADS Closed, EC Recommended, EC Granted, Amendment Stage, Monitoring)        |
| Team            | `Team*`, `AdminHeadEmail*`, `AdminHeadName`, `EIACoordinatorEmail*`, `EIACoordinatorName`, `GeneralCoordinatorEmail*`, `GeneralCoordinatorName`, `BDRepEmail`                                                                                                                                                                                                       |
| Status          | `DeliveryStage*` (ToR Stage, ToR Appraisal, PH Stage, EC Stage, EC Appraisal, EC Amendment, Monitoring, Completed, Hold), `DeliveryStatus*` (On Track, At Risk, Critical, Completed, On Hold), `Priority` (HIGH, MEDIUM, LOW), `NextKeyAction` (note), `ActionDueIso*`, `LastUpdateIso`                                                                             |
| ToR and hearing | `ToRDateIso`, `ToRFileNo`, `ToRValidityIso`, `BaselinePeriod`, `PHRequired`, `PHStatus` (Not Required, Scheduled, Completed), `PHDateIso`, `PHCommitments` (note)                                                                                                                                                                                                   |
| Links           | `KmlLink`, `EarlierEcLink`, `CtoLink`, `TeamsChannelLink`, `EiaUploadLink`, all notes                                                                                                                                                                                                                                                                               |
| Checking        | `VerificationStatus*` (Pending, Correction Raised, Verified), `VerifiedOnIso`, `VerifiedStage`, `VerifiedByEmail`                                                                                                                                                                                                                                                   |
| Other           | `Source` (Handover, Import), `Remarks` (note), audit tail                                                                                                                                                                                                                                                                                                           |

`PariveshProposalNo` is never equal to the P-Code; the server refuses a value in P-Code form. `AdminHeadEmail` must name a person; a project without one waits as "Awaiting Admin Head".

**WeeklyUpdates** `UpdateID*`, `UpdateKey*` (P-Code and Monday date, unique), `PCode*`, `WeekOfIso*` (a Monday), `PreparedByEmail*`, `DeliveryStage`, `DeliveryStatus`, `Priority`, `NextKeyAction` (note), `ActionDueIso`, `WorkDone`, `PendingOnTeam`, `PendingOnProponent`, `PendingExternal` (notes), `AdsEdsPending` (number), `AdsEdsResponseDueIso`, `MoefccStatusNote` (note; required at EC Stage, EC Appraisal and EC Amendment), `KeyRemarks` (note; required when At Risk or Critical), `ActionPlan` (note, JSON of up to four rows: action, by, due), `NextSteps` (note), `NextReviewIso`, audit tail. Saving an update writes its stage, status, priority, next action and due date onto `DeliveryRegister`. An update can be changed only in its own week.

**RegulatoryMilestones** `MilestoneID*`, `PCode*`, `MilestoneType*` (ToR Granted, PH Conducted, EIA Uploaded, EC Applied, EC Granted, Groundwater Clearance Granted, CTO Validity, ADS Received, EDS Received), `MilestoneDateIso`, `ReferenceNo`, `Notes`, audit tail. Regulatory dates, not billing milestones.

**ScopeBrief** `StudyID*`, `PCode*`, `StudyNo`, `StudyName` (note), `StudyCategory` (Generic, Special), `InOriginalScope` (Yes, No, Partial), `OosFlag`, `FlaggedDateIso`, `FlaggedByEmail`, `StudyStatus` (Not Started, In Progress, Completed, Outsourced, On Hold), `Notes`, audit tail.

**OosStudies** (the flag only) `OosID*`, `PCode*`, `StudyID`, `StudyType` (WLCP, LCA, QRA, ECBA, EMMP, HRA, TIA, Archaeological, Socio-Economic, CIA, Mine Closure, Forest Study, CRZ Study, Other), `StudyName` (note), `FlaggedDateIso*`, `FlaggedByEmail*`, `BDRepEmail`, `Notes`, audit tail. v1.0's `BDStatus`, `DecisionDateIso`, `EstimatedFee`, `AgreedFee`, `AdditionalPORef`, `AccountsUpdated` and `TermID` are removed; the decision is read from `ShareOosDecisions`.

**LiaisonItems** `LiaisonID*`, `PCode*`, `Agency*` (PCB or SPCB, SEIAA, SEAC, EAC, IRO, MoEFCC, WRD, Forest Dept, CPCB, AAI, AERB, PESO, CRZ Authority, Revenue or DM, Other), `AgencyDetail`, `InteractionType` (Application, Follow-up, Response, Inspection, Other), `SubmissionDateIso*`, `ReferenceNo`, `Status*` (Pending, Responded, Completed), `ResponseDateIso` (not before submission), `ResponseSummary`, `NextAction` (notes), `NextActionDueIso`, audit tail. Days open is computed, never stored.

**VerificationCorrections** `CorrectionID*`, `PCode*`, `Field*` (P-Code, PARIVESH proposal number, Committee, EIA category, Sector and schedule entry, Team, Other), `Note` (note), `RaisedByEmail`, `RaisedAtIso`, `Status*` (Open, Corrected, Closed), `CorrectedByEmail`, `CorrectedAtIso`.

**FaeAssignments** `AssignmentID*`, `PCode*`, `PersonEmail*`, `PersonName`, `Discipline*` (such as HYDRO, ECOLOGY, AIR, NOISE), `AssignedDateIso`, `Active`, audit tail.

**MilestoneAchievements** (new) `AchievementID*`, `TermID*` (unique), `PCode*`, `AchievedDateIso*`, `AchievedByEmail*`, `ProofUrl` (note), `Notes`, audit tail. The server accepts only a TermID published in `ShareMilestones` for that P-Code. Publishing it feeds Accounts' "Achieved, not yet billed" and replaces TF07 and TF22.

**Settings** and **Sequences** as section 4.

## 7. Accounts site (Planned, P4)

From the CSO's draft (`schema-accounts.js`), with `ModuleAccess` on the Intranet site in place of `AccountsPeople`. Records of every type share one list, with the full record as JSON in `Data` and the columns needed for filtering lifted out.

**AccountsRecords** `Entity*`, `RecordKey*`, `DisplayID*`, `PCode*`, `Company*`, `Status*`, `AmountPaise` (money), `DocDateIso`, `Data` (note, JSON, amounts in paise), `RecordVersion` (number), audit tail. The key is `Entity` with `RecordKey`; `RecordVersion` guards against two people saving over each other.

| Entity                                                                                | Holds                                                                                                                                                               |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `vendor`, `spend_approval`, `bill`                                                    | ACC01 registration (PAN, GSTIN, MSME, TDS section, bank details, Tally ledger); ACC03 approval before spending, routed by amount; ACC02 vendor bill booked in Tally |
| `payable`, `payment_run`, `facility`                                                  | Payables ranked by obligation class; Tuesday and Friday runs; loans, overdrafts and cards                                                                           |
| `bill_request`, `invoice`, `receipt`                                                  | Claim from an achieved milestone, one per TermID; invoice with its Tally number, checks and approval; receipt with allocations and client TDS                       |
| `finding`, `task`, `task_instance`, `assigned_task`                                   | ACC05 audit findings; calendar and routine tasks with evidence                                                                                                      |
| `exception`, `import_log`, `mapping_profile`, `party`, `tb_snapshot`, `return_status` | Tally import control; ledger clean-up, trial balance positions, GST and TDS return status                                                                           |

**AccountsEvents** `EventID*`, `EventAtIso*`, `UserEmail*`, `ActingRole`, `EntityType*`, `RecordID*`, `PCode*`, `Action`, `FieldChanges` (note, JSON), `Reason` (note), `Source`, `AppVersion`. Written only by the server, as part of the save it records; never edited.

**AccountsReference** `TabName*`, `Version`, `ChunkNo`, `ChunkCount`, `RowCount`, `Rows` (note, JSON), audit tail. Published reference tabs: authority matrix, statutory calendar, entities and GST registrations, ranks, tolerances, Tally mapping profiles and the rest. The highest complete version of each tab is current.

**AccountsOutbox** `MessageID*`, `ToEmail`, `Subject`, `Body` (note), `Status` (Queued, Sent, Failed), `QueuedAtIso`, `SentAtIso`, `Attempts`, `LastError`, audit tail. A record of every notice, sent at once by the API and retried by the outbox job.

**Settings** and **Sequences** as section 4.

Accounts reads `ShareProjects`, `ShareHandovers` (team and account owner), `ShareMilestones`, `ShareCommercials`, `ShareMilestonesAchieved` and the directory, and writes only to `accounts-*`. For each achieved TermID with no `bill_request` it creates one, with the amount from `ShareCommercials.MilestoneAmounts`; SharePoint cannot enforce uniqueness inside `Data`, so the server refuses a second. Each invoice or receipt change republishes that TermID's rows in `ShareInvoiceStatus` and `ShareReceivables`.

## 8. Assets site (Planned, P5)

**InventoryCategories** `CategoryID*`, `Name*`, `Prefix*` (locked once the category has items), `GroupName`, `Fields` (note, JSON: key, label, type, options, whether it drives due-date alerts), `SortOrder`, `Active`, audit tail. Seeded with the thirty-three categories of the Admin draft.

**InventoryItems** `ItemCode*` (`PC/01`), `CategoryPrefix*`, `Status*` (Active, In Stock, Issued, Under Repair, Inactive, Lost, Scrapped), `Title`, `AssignedToEmail*`, `AssignedToName`, `Location`, `SerialNo*`, `PurchaseDateIso`, `PurchaseCost` (money), `Vendor`, `NextDueIso*` (the earliest alert date among its fields), `NextDueLabel`, `Data` (note, JSON of the category's other fields), `PhotoUrl`, audit tail.

**InventoryHistory** `HistoryID*`, `ItemCode*`, `EventType*` (Purchase, Issued or Assigned, Returned, Transferred, Repair or Service, Maintenance, Inspection, Reading, Payment or Invoice, Note, Other, System), `EventDateIso*`, `Note` (note), `Automatic`, `Attachments` (note, JSON of file links), `ByEmail`, `CreatedAtIso`.

**Settings** and **Sequences** as section 4. No passwords, Wi-Fi keys or licence keys are stored: the draft's "SSID Password" and "License Key" fields are dropped from the seeded categories.

## 9. MIS site (Planned, P8)

**MisSnapshots** `SnapshotID*`, `MonthIso*` (`yyyy-mm`), `Kind*` (Portfolio, Money), `Data` (note, JSON), `CreatedAtIso`. A frozen copy of the portfolio and the money totals, written by the snapshot job on the 1st of each month, for month-on-month trends only. **Settings** as section 4. MIS owns nothing else; every current view reads the share lists live.

## 10. Share lists

The content of the sharing register. Every list also carries `PCode*` and `PublishedAtIso`.

| Share list                | Owner site | One row per                    | Columns                                                                                                                                                                                                                                                                                                                                                                                                   | Money                 | Readers                           |
| ------------------------- | ---------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | --------------------------------- |
| `ShareProjects`           | BD         | P-Code                         | `ProposalID`, `ProjectName`, `Entity` (PE, PR, PS, PW), `CustomerID`, `CustomerName`, `GroupID`, `Stage`, `StageEnteredAtIso`, `Status` (Open, Won and Onboarded, Closed, Lost, Cancelled), `ReasonCategory` and `StageAtOutcome` (for Lost), `OwnerEmail`, `LeadDateIso`, `WonAtIso`, `ClosedAtIso`, `Sector`, `StateName`, `District`                                                                   | No                    | Intranet, Projects, Accounts, MIS |
| `ShareHandovers`          | BD         | P-Code                         | `HandoverID`, `HandoverAtIso`, `DeliveryPool`, `TeamHeadName`, `TeamHeadEmail`, `CSuiteOfficerName`, `EIACoordinatorName`, `EIACoordinatorEmail`, `ScopeOfWork`, `Category`, `NABETSector`, `BaselineSeason`, `EACName`, `ProjectStartDate`, `GanttChartLink`, `RelevantDocumentsUrl`, `TermsAndConditions`, `TravellingBorneBy`, `OverheadExpensesBorneBy`, `People` (note, JSON from `HandoverPersons`) | No                    | Projects, Accounts, MIS           |
| `ShareMilestones`         | BD         | TermID                         | `TermID*`, `MilestoneName`, `MilestoneDetails`, `Sequence`, `Percent`, `Timeline`, `PlannedDateIso`, `MilestoneType`                                                                                                                                                                                                                                                                                      | No (percentages only) | Projects, Accounts, MIS           |
| `ShareOosDecisions`       | BD         | OosID                          | `OosID*`, `BDStatus`, `DecisionDateIso`, `AdditionalTermID`                                                                                                                                                                                                                                                                                                                                               | No                    | Projects                          |
| `ShareCommercials`        | BD         | P-Code with agreed commercials | `AgreedQuote`, `MarginPct`, `VelocityPerMonth`, `WorkOrderValue`, `AgreedOosFees`, `ContractValue` (the two added), `WONumber`, `SONumber`, `AcceptanceDateIso`, `GSTTreatment`, `GSTNumber`, `PANNumber`, `TANNumber`, `PaymentTerms`, `MilestoneAmounts` (note, JSON of TermID and planned amount)                                                                                                      | Yes                   | Accounts, MIS                     |
| `ShareDelivery`           | Projects   | P-Code                         | `Team`, `AdminHeadEmail`, `EIACoordinatorEmail`, `DeliveryStage`, `DeliveryStatus`, `Priority`, `NextKeyAction`, `ActionDueIso`, `LastUpdateIso`, `VerificationStatus`, `PariveshProposalNo`, `CommitteeCode`, `FollowUpStatus`, `ToRDateIso`, `ECGrantedDateIso`                                                                                                                                         | No                    | BD, MIS                           |
| `ShareMilestonesAchieved` | Projects   | TermID                         | `TermID*`, `AchievedDateIso`, `AchievedByEmail`, `ProofUrl`                                                                                                                                                                                                                                                                                                                                               | No                    | Accounts, BD, MIS                 |
| `ShareOosFlags`           | Projects   | OosID                          | `OosID*`, `StudyType`, `StudyName`, `FlaggedDateIso`, `FlaggedByEmail`                                                                                                                                                                                                                                                                                                                                    | No                    | BD, MIS                           |
| `ShareInvoiceStatus`      | Accounts   | TermID (or invoice)            | `TermID`, `InvoiceNo`, `InvoiceDateIso`, `Status` (Requested, Invoiced, Part paid, Paid, Cancelled), `PaidDateIso`                                                                                                                                                                                                                                                                                        | No                    | BD, Projects, MIS                 |
| `ShareReceivables`        | Accounts   | TermID (or invoice)            | `TermID`, `InvoiceNo`, `InvoiceDateIso`, `InvoiceAmount`, `ReceivedAmount`, `ClientTDS`, `OutstandingAmount`, `DueIso`                                                                                                                                                                                                                                                                                    | Yes                   | BD, MIS                           |

1. **Sources.** `Entity` is the register's `PGEntity`; `CustomerName` is the customer's `LegalName`. `Status` in `ShareProjects` is worked out by `publish` from the register's `Status` and `Stage`. `ECGrantedDateIso` comes from the EC Granted row in `RegulatoryMilestones`. `MilestoneAmounts` carries each TermID's `PlannedAmount`.
2. **The integrity job.** The Intranet app is also a registered reader of the eight lists without money, for its nightly check. Only BD, Accounts and MIS read `ShareCommercials` or `ShareReceivables`.
3. **Never shared.** Payables, vendors, bank details, payment runs, facilities, Accounts audit findings and anything on the Assets site.
4. **Freshness.** Readers show "as of" from the `ShareStatus` heartbeat of each list used, the oldest when several; the integrity check reports heartbeats older than 26 hours.
5. **Tax numbers.** `ShareCommercials` carries the client's GSTIN, PAN and TAN for Accounts; MIS reads the list for amounts and never shows them.

## 11. Relationships across sites

| Key        | Issued by                                       | Carried in                                                                                                                                                                                           |
| ---------- | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P-Code     | BD                                              | Every share list; every Projects and Accounts record about a project; `FormSubmissions`                                                                                                              |
| TermID     | BD, at handover or an agreed out-of-scope study | `BillingMilestones`, `ShareMilestones`, `ShareCommercials.MilestoneAmounts`, `MilestoneAchievements`, `ShareMilestonesAchieved`, a `bill_request`'s `Data`, `ShareInvoiceStatus`, `ShareReceivables` |
| OosID      | Projects, at the flag                           | `OosStudies`, `ShareOosFlags`, `OosDecisions`, `ShareOosDecisions`                                                                                                                                   |
| HandoverID | BD, at handover                                 | `HandoverRegister`, `HandoverPersons`, `ShareHandovers`, `DeliveryRegister`                                                                                                                          |

```mermaid
erDiagram
  ProjectRegister ||--|| ShareProjects : publishes
  HandoverRegister ||--|| ShareHandovers : publishes
  BillingMilestones ||--|| ShareMilestones : publishes
  ShareHandovers ||--o| DeliveryRegister : "taken up as"
  OosStudies ||--|| ShareOosFlags : publishes
  ShareOosFlags ||--o| OosDecisions : "decided in"
  OosDecisions ||--o| BillingMilestones : "adds Additional"
  ShareMilestones ||--o| MilestoneAchievements : "achieved as"
  MilestoneAchievements ||--|| ShareMilestonesAchieved : publishes
  ShareMilestonesAchieved ||--o| AccountsRecords : "bill request"
  AccountsRecords ||--o{ ShareInvoiceStatus : publishes
  AccountsRecords ||--o{ ShareReceivables : publishes
```

Within a site, relationships are as in v1.0: groups, customers and contacts behind each project; acceptance, proposals, handover, milestones and ledger per P-Code in BD; updates, liaison, scope brief and studies per P-Code in Projects; items per category and history per item in Assets.

Where a receiving app must hold at most one record per source key, uniqueness is set by hand with `enforceUniqueValues` on both sites after the list is created, and recorded in `Memory.md`. The column must be indexed, and a refused second insert is treated as "already done".

| List                               | Unique column | Why                              |
| ---------------------------------- | ------------- | -------------------------------- |
| `DeliveryRegister` (Projects)      | `PCode`       | One delivery record per handover |
| `MilestoneAchievements` (Projects) | `TermID`      | One achievement per milestone    |
| `OosDecisions` (BD)                | `OosID`       | One decision per flag            |
| `WeeklyUpdates` (Projects)         | `UpdateKey`   | One update per project per week  |

The `bill_request` per TermID in Accounts is guarded by the server (section 7).

## 12. Who sees money

Placement first: Perfact amounts live only on the BD and Accounts sites, and only `ShareCommercials` and `ShareReceivables` carry them to another app. Then shaping: BD, Accounts and MIS servers shape every response by an allow-list of roles and capacities; a page never hides money as protection. The BD project view and work list still return amounts to team heads until P0.

| Data                                                               | Held in                                                               | BD  | TeamHead | EIA Coordinator, Delivery, FAE, General Coordinator | Admin Head  | Accounts           | Admin, MIS role, CSO, COO; MIS Viewers         |
| ------------------------------------------------------------------ | --------------------------------------------------------------------- | --- | -------- | --------------------------------------------------- | ----------- | ------------------ | ---------------------------------------------- |
| Proposal and commercial amounts                                    | `ProposalRegister`                                                    | Yes | No       | No                                                  | No          | Yes                | Yes                                            |
| Work order and contract value, client tax numbers, commercial mode | `AcceptanceRegister`; `ShareCommercials`                              | Yes | No       | No                                                  | No          | Yes                | Yes                                            |
| Milestone names, percentages, timelines, status                    | `ShareMilestones`, `ShareInvoiceStatus`                               | Yes | Yes      | Yes                                                 | Yes         | Yes                | Yes                                            |
| Milestone planned amounts, invoices, receipts, outstanding         | `BillingMilestones`; Accounts; `ShareCommercials`, `ShareReceivables` | Yes | No       | No                                                  | No (README) | Yes                | Yes                                            |
| Out-of-scope fees                                                  | `OosDecisions`; `ShareCommercials`                                    | Yes | No       | No                                                  | No (README) | Yes                | Yes                                            |
| Payables, vendors' bank details, facilities                        | Accounts only, never shared                                           | No  | No       | No                                                  | No          | By capacity        | In the Accounts app by capacity; never in MIS  |
| Asset cost and vendor                                              | Assets only, never shared                                             | No  | No       | No                                                  | No          | Yes, inside Assets | Admin, CSO and COO inside Assets; never in MIS |

A requester in Accounts sees only their own requests. Vendors' bank account numbers are returned in full only to the capacity checking them. `DeliveryRegister.ProjectCost` is the proponent's capital cost and is not Perfact money.

## 13. Access and authentication flow

1. The browser reads its app's client ID and tenant from `/api/public-config` and signs in with MSAL (`loginRedirect` with a login hint); only perfactgroup.in accounts complete sign-in. The built-in sign-in of Static Web Apps is never used, and answers 404 (TRD.md, section 8).
2. It sends a version 2 access token for the app's own API scope in `X-Perfact-Auth`.
3. The Function checks signature, issuer, audience (the app's own client ID) and expiry.
4. It resolves the main role from `UsersRoles` on the Intranet site (Staff when there is no row; an inactive row is refused) and the caller's `ModuleAccess` rows for this app, and checks admission.
5. It checks the route allows the role or capacity, applies the rules, writes to its own site with the app's own identity, publishes affected share rows, and shapes the response (section 12).

Staff hold no permissions on any site. Each app's registration holds `Sites.Selected` `write` on its own site, `Lists.SelectedOperations.Selected` `read` on the five directory lists of the Intranet site and on exactly the share lists that name it as a reader (section 10, including the Intranet's integrity reads), and an explicit `write` on its own listed lists (the Intranet's directory lists among them), because a list-level grant breaks inheritance on that list. No app holds a site-level grant on another app's site, so `FormSubmissions` and every unshared list stay with their owner. The IT Head makes the site-level grants in Graph Explorer, since a site grant needs `Sites.FullControl.All`; `grants.js` applies the list-level grants from the register; on the development sites the same register is applied to `Perfact Dev`, which holds `write` on all six. `Perfact Provisioning` holds `fullcontrol` on all twelve sites. The grant table per app is in TRD.md, section 4.

## 14. Storage, exports and backups

1. Files sit in each site's own document library, in the folders listed in Architecture.md, section 11.
2. `provisioning/export-lists.js` writes every list on a site to CSV and JSON under the gitignored `exports/`. Exports hold CONFIDENTIAL data, are never committed, and are moved to an access-controlled place or deleted when done.
3. SharePoint keeps version history on every list item and a 93-day recycle bin for files, on every site.
4. Share lists need no backup of their own; the nightly republish rebuilds them. `MisSnapshots` are the only stored copies of other apps' figures.
5. The legacy Google Sheet is exported once to Excel and kept read-only in the Intranet production library when the Apps Script intranet is switched off.

## 15. Environments

Development and production are separate sites built from the same schema files and the same sharing register. Local work always uses development. `provision.js --app <name> --env <dev|prod>` and `grants.js` run only from the IT Head's machine with `Perfact Provisioning`, development first; until P1, BD's scripts take `--site` and refuse an empty value. Development holds test data only; for the exam, a made-up bank of two papers. `scripts/exam-import.js` also runs only from the IT Head's machine, reading HR's bank from HR's folder.
