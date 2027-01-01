# ADR-0002: Join Table Using QuestionResponseOption Instead of SelectedOptionIds
- Status: Approved
- Date: 2027-01-01
- Range: Backend / Database / Audit

## Context

The initial ERD included a SelectedOptionIds field in QuestionResponse, which, in a relational model, blurs integrity constraints and hinders analytical queries (e.g., option selection statistics).

## Decision
I am introducing a join table, `QuestionResponseOption` (`Id`, `QuestionResponseId`, `AnswerOptionId`), linking `QuestionResponse` and `AnswerOption`. In the migration/EF Core, I am adding a unique index on the pair (`QuestionResponseId`, `AnswerOptionId`), and I am implementing validation of the consistency between `AnswerOption.QuestionId` and `QuestionResponse.QuestionId` in the application layer.

## Consequences
- Pros: normalization, cleaner queries for statistics, and no Guid[] arrays in the schema.
- Cons: an additional join when reading responses; I’m postponing the issue of freezing question content after a certain time (in the MVP, I calculate the result when a attempt is submitted).
