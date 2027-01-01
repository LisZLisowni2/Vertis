# ADR-0001: Seperate publication state of course (CoursePublish) and journal of publication events
- Status: Approved
- Date: 2027-01-01
- Range: Backend / Database / Audit

## Context

The initial draft of the data model for the course application introduced a cyclic dependency between `Course` and `CourseVersion`: `Course` had an optional `CurrentPublishedVersionId` field, while `CourseVersion` had `CourseId` and `PublishedAt`. This structure complicates migration sequencing, data seeding, and cascading deletes, and does not inherently prevent the assignment of a version belonging to another course. At the same time, the application requires fast retrieval of the currently published version and the ability to track the history of changes (publications, rollbacks, and withdrawals).

## Decision
- I remove the loop between Course and CourseVersion (I eliminate the CurrentPublishedVersionId field from Course and move the PublishedAt field out of CourseVersion).
- I introduce `CoursePublish` as a table representing the current publication status (a “what’s active now” projection for a given course, e.g., with uniqueness based on `CourseId` and a reference to `CourseVersionId`). One course = one row in CoursePublish.
- I introduce a domain-level publication event log named CourseJournal that stores CourseId, CourseVersionId, the timestamp of the change, the actor/user, and EventType (e.g., Published, Rollback, Unpublished).
- I ensure consistency at the database and transaction levels: `CourseVersion` is uniquely identified by `(CourseId, Id)` (via a composite foreign key from `CoursePublish` / the log), and updating `CoursePublish` and adding an entry to the event log occur within a single transaction (or via a transactional outbox, if the publication is intended to trigger subsequent actions).

## Consequences

### Positive
- No foreign key cycle - simpler migrations, seeding, and deletion policies.
- Fast retrieval of the active course version without scanning history or complex queries.
- Complete publication history and easier rollback/auditing.

### Negatives and Operational Costs
- Two additional structures to maintain and the risk of inconsistency with `CourseVersion.Status` (the source of truth must be clearly defined).
- More application code (transactional state saving + audit log entries, handling race conditions during concurrent publishing).
- The event log grows over time - requires indexes for queries (e.g., by course and date) and decisions regarding retention/archiving.
