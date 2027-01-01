# Data

This file presents the ERD (Entity Relationship Diagram) of the Learning Management System.

```mermaid
erDiagram
    User ||--o{ Course : instructs
    Course ||--|| CoursePublish : tracks
    CourseVersion ||--|{ CoursePublish : tracks
    Course ||--|{ CourseJournal : logs
    CourseVersion ||--|{ CourseJournal : logs
    CourseVersion ||--o{ CourseModule : contains
    CourseModule ||--o{ Lesson : contains
    Lesson ||--o{ ContentBlock : contains
    ContentBlock }o--o| MediaAsset : references
    User ||--|{ CourseJournal : changes

    User ||--o{ Enrollment : has
    Course ||--o{ Enrollment : receives
    CourseVersion ||--o{ Enrollment : uses

    Enrollment ||--o{ LessonProgress : tracks
    Lesson ||--o{ LessonProgress : tracks

    Lesson ||--o| Quiz : may_contain
    Quiz ||--o{ Question : contains
    Question ||--o{ AnswerOption : contains

    Enrollment ||--o{ QuizAttempt : creates
    Quiz ||--o{ QuizAttempt : receives
    QuizAttempt ||--o{ QuestionResponse : contains
    AnswerOption ||--|{ QuestionResponseOption : contains
    QuestionResponse ||--|{ QuestionResponseOption : contains

    Enrollment ||--o| Certificate : earns

    subgraph COURSES[Course management]
        Course {
            Guid Id	
            string Title	
            string Description	
            Guid InstructorId			
            bool SelfEnrollmentEnabled		
            DateTime CreatedAt		
            DateTime? ArchivedAt	
        }

        CoursePublish {
            Guid Id
            Guid CourseId
            Guid CourseVersionId
            Guid PublishedById
            DateTime PublishedAt
            bool IsActive
        }

        CourseJournal {
            Guid Id
            Guid CourseId
            Guid CourseVersionId
            enum EventType
            jsonb Content
            DateTime OccuredAt
            Guid ChangedById
        }

        CourseVersion {
            Guid Id	
            Guid CourseId
            int VersionNumber
            string Title
            string Description
            enum Status
            DateTime CreatedAt
        }

        CourseModule {
            Guid Id	
            Guid CourseVersionId	
            string Title
            string Description
            int Position
        }

        Lesson {
            Guid Id
            Guid CourseModuleId
            string Title
            string Description
            bool isRequired
            int Position
            int EstimatedDurationMinutes
        }

        ContentBlock {
            Guid Id
            Guid LessonId
            enum Type
            int Position
            string TextContent
            Guid? MediaAssetId
        }
    end

    subgraph ENROLLMENT[Enrollment]
        Enrollment {
            Guid Id
            Guid StudentId
            Guid CourseId
            Guid CourseVersionId
            DateTime EnrollmentAt
            enum EnrollmentSource
            enum Status
            DateTime? CompletedAt 
        }

        LessonProgress {
            Guid Id
            Guid EnrollmentId
            Guid LessonId
            enum Status
            int LastPositionSeconds
            Datetime LastAccessedAt
            Datetime? CompletedAt
        }
    end

    subgraph ASSESSMENT[Assessment]
        Quiz {
            Guid Id
            Guid LessonId
            string Title
            int PassingScore
            int AttemptsLimit
            bool IsRequired
        }

        Question {
            Guid Id
            Guid QuizId
            string Content
            enum Type
            int Points
            int Position
        }

        AnswerOption {
            Guid Id
            Guid QuestionId
            string Content
            bool IsCorrect
        }

        QuizAttempt {
            Guid Id
            Guid EnrollmentId
            Guid QuizId
            int Score
            enum Status
            DateTime StartedAt
            DateTime? SubmittedAt
        }

        QuestionResponse {
            Guid Id
            Guid QuizAttemptId
            Guid QuestionId
        }

        QuestionResponseOption {
            Guid Id
            Guid QuestionResponseId
            Guid AnswerOptionId
        }
    end

    User {
        Guid Id
        string Email
        string DisplayName
        enum Status
        DateTime CreatedAt
    }

    MediaAsset {
        Guid Id
        Guid UploadedById
        string OriginalFilename
        string ContentType
        long FileSizeBytes
        string StorageKey
        enum Status
        DateTime CreatedAt
    }

    Certificate { 
        Guid Id
        Guid EnrollmentId
        int CertificationNumber
        DateTime IssuedAt
        string StorageKey
        enum Status
    }
```
