# Martial Arts Trainer

A data-driven martial arts learning, training, and mastery platform. The
application combines a martial arts catalogue, technique and exercise
prerequisites, personal training logs, skill progression, rank trials,
video lessons, and a daily martial-wisdom quote.

> **Project status:** Architecture and implementation blueprint. Build
> the MVP in phases; do not implement every historical martial art or
> advanced feature before the core training loop works.

## 1. Product goals

The app should help a learner:

1.  Discover martial arts and understand their focus, history,
    equipment, and training requirements.
2.  Learn techniques through structured lessons and approved video
    embeds.
3.  See what prerequisites are needed for each technique.
4.  Follow an achievable training prescription.
5.  Record training and observe progress over time.
6.  Develop separate physical, technical, and applied proficiency.
7.  Qualify for app ranks through clearly defined physical and technical
    assessments.
8.  Explore traditional, historical, and less-documented martial arts
    with evidence labels.
9.  Receive a Quote of the Day with a short reflection.

The app is a learning and practice aid. Its ranks are **app progression
labels**, not official belt ranks, instructor credentials, or
certification from a martial arts organization.

## 2. Technology stack

  -----------------------------------------------------------------------
  Layer                   Technology              Role
  ----------------------- ----------------------- -----------------------
  Web frontend            React, TypeScript, Vite Responsive user
                                                  interface

  Backend                 Django, Django REST     API, validation,
                          Framework               permissions, business
                                                  logic

  Main database           PostgreSQL              Relational catalogue
                                                  and user records

  Lesson documents        MongoDB, accessed       Flexible video/lesson
                          through PyMongo         metadata

  Cache                   Redis                   Cache, rate-limit
                                                  counters, temporary
                                                  state

  Local services          Docker Compose          Repeatable development
                                                  environment

  Video                   YouTube official embed  Video delivery; do not
                          player                  download/rehost videos

  Initial hosting         Free-tier services      Prototype and early
                          where suitable          testing
  -----------------------------------------------------------------------

Use one Django backend initially. Do not add FastAPI or microservices
unless measured needs justify them.

## 3. System architecture

``` mermaid
flowchart TD
    User[User / Learner] --> FE[React + TypeScript + Vite]
    FE -->|HTTPS JSON API| API[Django + Django REST Framework]

    API --> PG[(PostgreSQL)]
    API --> MDB[(MongoDB / PyMongo)]
    API --> R[(Redis)]

    PG -->|Stable IDs and relational data| API
    MDB -->|Video lesson documents| API
    R -->|Cached response / temporary data| API

    FE -->|YouTube iframe embed| YT[YouTube]
    API -->|Optional background jobs later| Worker[Worker]
    Worker --> PG
    Worker --> MDB
    Worker --> R
```

### Request example: technique detail

1.  React requests `GET /api/v1/techniques/{slug}/`.
2.  Django reads the technique, prerequisites, linked exercises, and
    stable video-document IDs from PostgreSQL.
3.  Django retrieves the associated lesson documents from MongoDB.
4.  Django may cache the combined response in Redis.
5.  React displays the lesson and uses the YouTube embed player for the
    video.

PostgreSQL remains authoritative for technique identity and
relationships. MongoDB lesson documents refer to PostgreSQL records
using stable UUIDs or slugs; MongoDB does not become a second technique
catalogue.

## 4. Data ownership

### PostgreSQL --- source of truth

Store:

-   Martial arts and their catalogue metadata
-   Techniques and technique relationships
-   Exercises and exercise relationships
-   Skills and prerequisites
-   Rank definitions and rank requirements
-   Physical and technical trials
-   Users and profile settings
-   Training sessions and exercise sets
-   User skill/technique mastery
-   Completion attempts and assessment results
-   Quote records and quote attribution status
-   Stable references to MongoDB lesson documents

### MongoDB --- flexible lesson library

Store documents such as:

``` json
{
  "_id": "lesson-document-id",
  "template_type": "technique_tutorial",
  "youtube_video_id": "VIDEO_ID",
  "title": "Example lesson title",
  "language": "en",
  "difficulty": "beginner",
  "source_channel": "Channel or instructor",
  "review_status": "needs_review",
  "sections": [
    {
      "title": "Introduction",
      "start_seconds": 0
    },
    {
      "title": "Demonstration",
      "start_seconds": 95
    }
  ],
  "linked_content": [
    {
      "content_type": "technique",
      "postgres_id": "stable-postgres-uuid"
    }
  ],
  "safety_notes": [],
  "editor_notes": "",
  "created_at": "ISO-8601 timestamp",
  "updated_at": "ISO-8601 timestamp"
}
```

The IDs above are examples, not real video IDs or records. Validate the
YouTube ID and lesson metadata before publishing.

### Redis --- non-durable support

Use Redis for:

-   Cached technique detail responses
-   Cached catalogue filters
-   Rate-limit counters
-   Temporary task state
-   Background task broker/result backend if Celery is introduced

Never store the only copy of training history, mastery, rank, or user
profile data in Redis.

## 5. Catalogue design

Use database records and relationships---not hardcoded lists in frontend
components---to represent martial arts.

### Initial modern martial arts catalogue

Begin with a manageable set such as:

-   Boxing
-   Kickboxing
-   Muay Thai
-   Karate
-   Taekwondo
-   Judo
-   Brazilian Jiu-Jitsu
-   Wrestling
-   Sambo
-   Mixed Martial Arts
-   Jeet Kune Do
-   Wushu
-   Aikido
-   Hapkido
-   Kendo
-   Capoeira

Add more after the catalogue, detail pages, and training loop work.

### Later catalogue expansion

**Chinese traditional arts:** Shaolin, Wing Chun, Hung Gar, Choy Li Fut,
Baguazhang, Xingyiquan, Taijiquan, Bajiquan, Shuai Jiao, and traditional
weapons systems.

**Indian arts:** Kalaripayattu, Silambam, Gatka, Thang-ta, Sarit Sarak,
Mukna, Inbuan, Mallakhamb, Kushti/Pehlwani, Mardani Khel, Paika Akhada,
Lathi Khela, Pari-khanda, and Vajra Mushti.

Historical and less-documented arts must carry an evidence
classification:

-   `living_tradition`
-   `historically_documented`
-   `partially_reconstructed`
-   `fragmentary_evidence`
-   `legendary_or_uncertain`

Do not claim an uninterrupted ancient syllabus when the evidence only
supports a modern reconstruction or partial historical record.

## 6. Core relational model

Use UUID primary keys for stable identifiers. Use Django migrations to
create and evolve the schema.

### Catalogue entities

-   `MartialArt`
    -   `id`, `name`, `slug`, `summary`, `origin_region`
    -   `category`, `evidence_status`, `is_published`
-   `Technique`
    -   `id`, `martial_art_id`, `name`, `slug`, `description`
    -   `difficulty`, `safety_notes`, `is_published`
-   `Exercise`
    -   `id`, `name`, `slug`, `description`
    -   `movement_category`, `difficulty`, `safety_notes`
-   `Skill`
    -   `id`, `name`, `description`, `skill_category`
-   `TechniquePrerequisite`
    -   `technique_id`, `prerequisite_technique_id` or `skill_id`
-   `ExerciseSkill`
    -   `exercise_id`, `skill_id`, contribution/relationship notes
-   `TechniqueExercise`
    -   `technique_id`, `exercise_id`, `purpose`, `prescription`
-   `Rank`
    -   `id`, `martial_art_id` (nullable for shared app ranks)
    -   `name`, `level`, `description`
-   `RankRequirement`
    -   `rank_id`, `requirement_type`, `requirement_config`
-   `VideoLessonReference`
    -   `id`, `content_type`, `postgres_content_id`, `mongo_document_id`

Use explicit through-models for many-to-many relationships when the
relationship needs ordering, notes, prescription, or validation.

### User and progression entities

-   `UserProfile`
    -   user, preferred units, experience level, training preferences
-   `TrainingSession`
    -   user, date/time, duration, session notes, session type
-   `TrainingSet`
    -   session, exercise, reps/time/distance, load, set order, notes
-   `UserSkillProgress`
    -   user, skill, stage, confidence/proficiency, updated_at
-   `UserTechniqueProgress`
    -   user, technique, stage, attempts, assessment notes
-   `RankAttempt`
    -   user, rank, attempt date, status, assessor mode
-   `RequirementResult`
    -   rank attempt, requirement, measured value, pass/fail, evidence
-   `Quote`
    -   text, author, source URL/reference, attribution status,
        category, reflection

Use Django's built-in user model for authentication. If using a custom
user model, configure it **before the first migration**.

## 7. Mastery and rank system

Keep three concepts separate:

### A. Training completion

A user completed a session or prescription. Completion is a record of
activity, not proof of mastery.

### B. Skill/technique mastery

Suggested progression stages:

1.  `locked`
2.  `discovered`
3.  `learning`
4.  `developing`
5.  `proficient`
6.  `mastered`

A user may repeat lower-level skills after advancing. Mastery should be
based on evidence and assessment criteria, not XP alone.

### C. Rank qualification

A rank can require a combination of:

-   Required technique proficiency
-   Physical trial(s)
-   Technical demonstration(s)
-   Consistency or prerequisite rank
-   Optional coach/instructor verification

Example requirement configuration:

``` json
{
  "type": "consecutive_repetitions",
  "exercise_slug": "push-up",
  "target": 12,
  "valid_form_required": true,
  "rest_allowed": false
}
```

This is only an illustrative beginner target, not a universal standard.
Each test must define:

-   Whether reps are consecutive or in sets
-   Valid form and range of motion
-   Time limit, if any
-   Rest rules
-   How invalid reps are handled
-   Whether self-recording or instructor verification is accepted
-   Safe alternatives or accommodations

Rank names such as Initiate, Apprentice, Practitioner, Adept, Expert,
Master, and Grandmaster are app progression labels unless tied to a
verified organization and its permission.

XP may encourage consistency, but XP must not automatically unlock
mastery or certify rank.

## 8. Training and safety rules

The app should prescribe progressive, skill-appropriate practice---not
force every beginner into a fixed high-repetition test.

-   Include warm-up, main practice, and cooldown where appropriate.
-   Allow the user to record repetitions, time, distance, sets, and
    perceived effort.
-   Use clear form descriptions and stop conditions.
-   Label partner drills, sparring, throws, weapons, and advanced aerial
    skills as requiring appropriate supervision/equipment.
-   Do not encourage users to test dangerous techniques on people.
-   Provide an option to mark a session as stopped or modified.
-   Keep safety notes visible on exercise and technique pages.

The app is not a substitute for a qualified coach, medical assessment,
or emergency care.

## 9. YouTube lesson templates

Support reusable lesson types:

-   `exercise_demonstration`
-   `technique_tutorial`
-   `training_drill`
-   `forms_kata`
-   `sparring_analysis`
-   `historical_documentary`
-   `theory_lesson`

Lesson fields should include:

-   YouTube video ID and title
-   Lesson type
-   Language and difficulty
-   Channel/instructor/source
-   Timestamped sections
-   Linked technique/exercise IDs
-   Safety notes
-   Review status
-   Editor notes
-   Attribution/source link

Use YouTube's official embed player. Do not download, mirror, or rehost
copyrighted video content without permission. A video should be reviewed
before it is published in the app.

## 10. Quote of the Day

The dashboard can display:

-   Quote text
-   Author
-   Category: discipline, courage, self-mastery, martial wisdom,
    enlightenment
-   Short reflection
-   Source/attribution status
-   Save/favorite action

Attribution status should be explicit:

-   `verified`
-   `attribution_uncertain`
-   `traditional_or_anonymous`
-   `original_app_quote`

Do not invent historical attribution. If a quote's author cannot be
verified, label it as uncertain or anonymous.

## 11. API outline

Prefix endpoints with `/api/v1/`.

### Catalogue

-   `GET /martial-arts/`
-   `GET /martial-arts/{slug}/`
-   `GET /techniques/`
-   `GET /techniques/{slug}/`
-   `GET /exercises/`
-   `GET /exercises/{slug}/`
-   `GET /skills/`

### Training and progress

-   `POST /training-sessions/`
-   `GET /training-sessions/`
-   `GET /training-sessions/{id}/`
-   `POST /training-sessions/{id}/sets/`
-   `GET /progress/skills/`
-   `GET /progress/techniques/`
-   `POST /rank-attempts/`
-   `GET /rank-attempts/{id}/`

### Lessons and quotes

-   `GET /techniques/{slug}/lessons/`
-   `GET /exercises/{slug}/lessons/`
-   `GET /quote-of-the-day/`
-   `POST /quotes/{id}/favorite/`

Use serializers for validation and keep business rules in service/domain
functions rather than placing all logic in viewsets.

## 12. Suggested project structure

``` text
martial-arts-trainer/
├── README.md
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DATA_MODEL.md
│   ├── API.md
│   └── CONTENT_GUIDELINES.md
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── features/
│   │   │   ├── catalogue/
│   │   │   ├── techniques/
│   │   │   ├── training/
│   │   │   ├── progression/
│   │   │   ├── lessons/
│   │   │   └── quotes/
│   │   ├── services/
│   │   ├── types/
│   │   └── routes/
│   └── package.json
├── backend/
│   ├── manage.py
│   ├── config/
│   ├── apps/
│   │   ├── catalogue/
│   │   ├── techniques/
│   │   ├── exercises/
│   │   ├── training/
│   │   ├── progression/
│   │   ├── lessons/
│   │   └── quotes/
│   ├── infrastructure/
│   │   ├── mongodb/
│   │   └── redis/
│   ├── requirements.txt
│   └── .env.example
├── infra/
│   └── docker-compose.yml
└── .gitignore
```

Keep configuration, seed data, and content separate from code. Avoid
hardcoding video links, rank thresholds, catalogue entries, query
windows, or environment-specific endpoints throughout the application.

## 13. Environment configuration

Create `backend/.env.example` (commit this template, never real
credentials):

``` dotenv
DJANGO_SECRET_KEY=replace-me
DJANGO_DEBUG=True
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1

POSTGRES_DB=martial_arts
POSTGRES_USER=app_user
POSTGRES_PASSWORD=replace-me
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
DATABASE_URL=

MONGODB_URI=mongodb://localhost:27017/
MONGODB_DATABASE=martial_arts_lessons

REDIS_URL=redis://localhost:6379/0

YOUTUBE_EMBED_BASE_URL=https://www.youtube.com/embed
```

Prefer one database connection setting approach consistently (for
example, a parsed `DATABASE_URL` in deployment and explicit local
variables in development). Do not commit `.env` files, passwords, API
keys, or cloud connection strings.

## 14. Local implementation setup

### Prerequisites

Install:

-   Git
-   Python supported by the selected Django release
-   Node.js LTS
-   Docker Desktop / Docker Engine with Compose

### Start local services

Create `infra/docker-compose.yml` with PostgreSQL, MongoDB, and Redis
services, named volumes, health checks, and environment variables. Keep
local credentials for development only.

Example service plan:

``` yaml
services:
  postgres:
    image: postgres:16
    environment:
      POSTGRES_DB: martial_arts
      POSTGRES_USER: app_user
      POSTGRES_PASSWORD: local_dev_password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  mongodb:
    image: mongo:8
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db

  redis:
    image: redis:7
    ports:
      - "6379:6379"

volumes:
  postgres_data:
  mongodb_data:
```

Pin tested image versions and add health checks before relying on this
for a team workflow. Never expose these local database ports publicly in
production.

### Backend setup

From the repository root:

``` bash
cd backend
python -m venv .venv
```

Activate the virtual environment:

Windows PowerShell:

``` powershell
.\.venv\Scripts\Activate.ps1
```

Install dependencies after creating `requirements.txt`:

``` bash
pip install django djangorestframework psycopg[binary] pymongo redis python-dotenv
```

Create the Django project and apps:

``` bash
django-admin startproject config .
python manage.py startapp catalogue apps/catalogue
python manage.py startapp techniques apps/techniques
python manage.py startapp exercises apps/exercises
python manage.py startapp training apps/training
python manage.py startapp progression apps/progression
python manage.py startapp lessons apps/lessons
python manage.py startapp quotes apps/quotes
```

Django's `startapp` command expects the destination package to exist.
Create the `apps/` directory and package `__init__.py` files first, or
create each app in a temporary location and move it into the package
structure before configuring `INSTALLED_APPS`.

Then:

``` bash
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### Frontend setup

From the repository root:

``` bash
npm create vite@latest frontend -- --template react-ts
cd frontend
npm install
npm run dev
```

Create a typed API client in `frontend/src/services/` and keep API URLs
in frontend environment configuration, not inside feature components.

## 15. Implementation roadmap

Build in this order.

### Phase 1 --- Foundation

-   Repository and Docker Compose
-   Django configuration and environment loading
-   PostgreSQL connection and migrations
-   MongoDB and Redis connection modules
-   Health-check endpoint
-   React shell and API connectivity

**Exit condition:** frontend can call Django; Django can verify all
three services.

### Phase 2 --- Catalogue MVP

-   Martial art list/detail
-   Technique list/detail
-   Exercise list/detail
-   Seed a small set of curated records
-   Django admin for content entry

**Exit condition:** add a martial art and its techniques through admin
without changing code.

### Phase 3 --- Lessons

-   MongoDB lesson document model
-   YouTube template types
-   PostgreSQL lesson references
-   Technique/exercise lesson API
-   Reviewed YouTube embeds

**Exit condition:** a technique detail page can display its related
lesson and timestamped sections.

### Phase 4 --- Training log

-   Create training session
-   Add sets/reps/time
-   View history
-   Basic progress summaries

**Exit condition:** a user can record a workout and retrieve it after
restarting the app.

### Phase 5 --- Mastery and ranks

-   Skill prerequisites
-   Technique progression
-   Rank requirements
-   Physical and technical assessment attempts
-   Validation rules and result history

**Exit condition:** rank qualification is reproducible from saved
requirements and assessment results.

### Phase 6 --- Dashboard

-   Today's training
-   Current martial arts and rank
-   Next mastery requirement
-   Progress overview
-   Quote of the Day

### Phase 7 --- Expansion

-   Add more modern arts
-   Add Chinese and Indian traditional arts
-   Historical evidence/source references
-   Advanced training plans
-   Optional instructor review
-   Background tasks and caching where needed

## 16. Testing strategy

-   Unit-test rank requirement evaluation and progression rules.
-   Test invalid reps, incomplete prerequisites, and failed assessments.
-   Test API permissions: users must only read or modify their own
    private training records.
-   Test PostgreSQL persistence and MongoDB lesson references.
-   Test graceful behavior when MongoDB or Redis is temporarily
    unavailable:
    -   catalogue and training records should still work without lesson
        metadata/cache.
    -   Redis failure should fall back to uncached reads.
-   Test YouTube IDs and lesson metadata validation.
-   Keep seed data deterministic and separate from production user data.

## 17. Free cloud deployment notes

Free plans change; confirm current limits before deploying and set
billing alerts or usage caps where available.

Current published examples:

-   **Supabase Free:** 500 MB PostgreSQL database, 1 GB file storage, 5
    GB egress; free projects may pause after one week of inactivity.
    [Supabase pricing](https://supabase.com/pricing)
-   **MongoDB Atlas Free:** 512 MB storage; free clusters have feature
    and throughput limits and may pause after 30 days with no
    connections. [Atlas free cluster
    limits](https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/)
-   **Redis Cloud Free:** 30 MB database. [Redis Cloud free
    database](https://redis.io/docs/latest/operate/rc/databases/create-database/create-free-database/)
-   **Google Cloud Storage Always Free:** 5 GB-months in eligible US
    regions; this does not mean the allowance is available in every
    region. [Cloud Storage
    pricing](https://cloud.google.com/storage/pricing)

Do not assume the app has one combined cloud quota. Each provider has
separate storage, bandwidth, compute, connection, and inactivity
restrictions. Keep local backups and test restore procedures.

For the MVP, the catalogue and lesson metadata are small. Avoid storing
actual video files; use official YouTube embeds. Store user training
data in PostgreSQL and back it up.

## 18. Content, copyright, and attribution

-   Martial arts names, broad ideas, and methods are generally not the
    same as copyrighted instructional expression.
-   Write original descriptions and training instructions.
-   Respect copyright in videos, books, photos, diagrams, translations,
    and transcripts.
-   Embed videos using the official YouTube player and follow YouTube
    terms.
-   Track source/credit for historical claims and lesson material.
-   Keep trademarks, official organization names, belt systems, and
    certification claims accurate.
-   Label reconstructed or uncertain historical material clearly.

This is practical project guidance, not legal advice.

## 19. Definition of a successful MVP

The first usable release is complete when a user can:

1.  Browse a small martial arts catalogue.
2.  Open a technique and understand its prerequisites.
3.  View an associated reviewed YouTube lesson.
4.  See the exercises that develop the required skills.
5.  Record a training session.
6.  See progress saved in PostgreSQL.
7.  Complete a clearly defined beginner assessment.
8.  View their current app rank and next requirement.
9.  See a Quote of the Day.

Build this end-to-end before expanding to hundreds of martial arts. A
working, maintainable training loop is the foundation for the larger
catalogue.
