# Martial Arts Trainer --- Architecture

## Architectural decision

Use a modular monolith:

-   React + TypeScript + Vite frontend
-   Django + Django REST Framework backend
-   PostgreSQL as the relational source of truth
-   MongoDB for flexible lesson/video documents
-   Redis for cache and temporary task support

A modular monolith means one deployable Django backend organized into
domain apps. It is easier to develop, test, and deploy than several
independently operated services while still allowing future separation.

## Context and container diagram

``` mermaid
flowchart LR
    L[Learner] --> UI[React frontend]
    UI -->|REST / JSON| D[Django API]
    D --> P[(PostgreSQL)]
    D --> M[(MongoDB)]
    D --> R[(Redis)]
    UI -->|Official embed| Y[YouTube]
```

## Responsibilities and consistency

### PostgreSQL

PostgreSQL owns:

-   Catalogue records and stable IDs
-   Martial art → technique relationships
-   Technique → prerequisite relationships
-   Exercise → skill relationships
-   Rank requirements
-   User profile and training history
-   Progress, mastery stages, rank attempts
-   Quotes and attribution status
-   MongoDB lesson-document references

Use UUIDs for primary keys. Use database constraints and Django
validation to enforce integrity. PostgreSQL migrations define the
schema.

### MongoDB

MongoDB owns flexible lesson documents:

-   YouTube video ID and metadata
-   Lesson template type
-   Language and difficulty
-   Timestamped lesson sections
-   Source/channel information
-   Review state and editorial notes
-   Safety notes
-   Links to PostgreSQL UUIDs

MongoDB does not own technique/exercise identity or user progression. A
MongoDB failure must not prevent users from viewing the basic catalogue
or saving training records.

### Redis

Redis owns no permanent user data. Use it for:

-   Response caching
-   Rate-limiting counters
-   Temporary task state
-   Optional Celery broker/results if asynchronous tasks are added

Cache keys should include versioning or be invalidated when catalogue
content changes.

## Domain modules

``` text
catalogue   MartialArt, source/evidence classification
techniques  Technique, prerequisite graph, related lessons
exercises   Exercise, movement category, prescriptions
training    TrainingSession, TrainingSet, workout history
progression Skill progress, technique progress, ranks, trials
lessons     PostgreSQL references + MongoDB repository/service
quotes      Quote of the Day, attribution, favorites
```

Keep API views thin. Put business rules into tested domain/service
functions. Avoid circular imports between domain apps.

## Relationship outline

``` mermaid
erDiagram
    MARTIAL_ART ||--o{ TECHNIQUE : includes
    TECHNIQUE ||--o{ TECHNIQUE_PREREQUISITE : requires
    TECHNIQUE ||--o{ TECHNIQUE_EXERCISE : trains_with
    EXERCISE ||--o{ TECHNIQUE_EXERCISE : supports
    EXERCISE ||--o{ EXERCISE_SKILL : develops
    SKILL ||--o{ EXERCISE_SKILL : developed_by
    USER ||--o{ TRAINING_SESSION : logs
    TRAINING_SESSION ||--o{ TRAINING_SET : contains
    EXERCISE ||--o{ TRAINING_SET : performed
    USER ||--o{ USER_SKILL_PROGRESS : tracks
    SKILL ||--o{ USER_SKILL_PROGRESS : progress
    USER ||--o{ USER_TECHNIQUE_PROGRESS : tracks
    TECHNIQUE ||--o{ USER_TECHNIQUE_PROGRESS : progress
    RANK ||--o{ RANK_REQUIREMENT : requires
    USER ||--o{ RANK_ATTEMPT : attempts
    RANK_ATTEMPT ||--o{ REQUIREMENT_RESULT : records
```

## API flow: technique detail

1.  Request: `GET /api/v1/techniques/{slug}/`
2.  Django fetches technique, prerequisites, and exercise prescriptions
    from PostgreSQL.
3.  Django fetches lesson reference IDs from PostgreSQL.
4.  Lesson service retrieves matching MongoDB documents.
5.  Redis may cache the combined response.
6.  API returns a stable response to React.

The API should still return the technique data if MongoDB is temporarily
unavailable; lessons can be omitted with a non-fatal service
warning/log.

## Progression model

Do not conflate workout completion, proficiency, and rank.

-   Training completion records what was done.
-   Skill/technique mastery reflects demonstrated capability.
-   Rank qualification evaluates a defined set of requirements.

Suggested mastery stages: `locked`, `discovered`, `learning`,
`developing`, `proficient`, `mastered`.

Rank requirements should be data-driven and typed, for example: -
required technique stage - consecutive valid repetitions - timed hold or
movement - technical demonstration - prerequisite rank - optional
instructor verification

Each test stores the target, measurement unit, form rules, timing/rest
rules, result, and evidence. XP is motivational and cannot independently
certify mastery.

## Lesson templates

Use reusable template types:

-   exercise demonstration
-   technique tutorial
-   training drill
-   forms/kata
-   sparring analysis
-   historical documentary
-   theory lesson

Embed YouTube through its official player. Store video IDs and
timestamps; do not download or rehost videos without permission.

## Historical catalogue evidence

Every historical/traditional record should use an evidence label:

-   living tradition
-   historically documented
-   partially reconstructed
-   fragmentary evidence
-   legendary/uncertain

Store references/sources for historical claims. Clearly distinguish
modern reconstruction from an uninterrupted historical curriculum.

## Security and resilience

-   Use Django authentication and per-user object permissions.
-   Users can only modify their own training and progression records.
-   Keep secrets in environment variables/secret manager, never in Git.
-   Use HTTPS in deployment.
-   Validate all request payloads and YouTube IDs.
-   Add rate limiting to authentication and write endpoints.
-   Redis outage: disable cache and continue.
-   MongoDB outage: omit lesson metadata and continue core features.
-   PostgreSQL outage: report service unavailable; do not pretend writes
    succeeded.
-   Back up PostgreSQL and test restoration.

## Deployment shape

Initial deployment can use managed PostgreSQL, managed MongoDB Atlas,
managed Redis, and one Django API plus frontend hosting. Confirm
provider region, bandwidth, inactivity pause, backup, and free-tier
limits before choosing providers.

For local development, Docker Compose runs PostgreSQL, MongoDB, and
Redis with named volumes. The frontend and Django backend run locally
during development.

## MVP build order

1.  Local infrastructure and health checks
2.  PostgreSQL models, migrations, and Django admin
3.  Catalogue APIs and seed data
4.  MongoDB lesson repository and YouTube embeds
5.  Training log
6.  Progress and rank requirement evaluator
7.  Quote of the Day and dashboard
8.  Historical catalogue expansion
9.  Caching/background tasks only where useful

The MVP is complete when a user can browse a martial art, study a
technique and lesson, log practice, save progress, and complete a
beginner assessment with a visible next step.
