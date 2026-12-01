# Martial Arts Trainer App --- Design Plan

## Purpose

Build a full-stack martial arts learning and mastery platform. It should
help students explore martial arts, learn techniques, practice safely,
record training, track progress, and demonstrate skill through
structured assessments. It is not only a workout tracker.

This plan is a working design document. Keep the existing README and
project directory structure mostly unchanged; add or update files only
when needed.

## Product principles

-   Teach and build incrementally, with beginner-friendly explanations.
-   Use a data-driven catalogue rather than hardcoding martial arts and
    techniques into React.
-   Separate practice, experience, demonstrated mastery, app-level
    progression, and official rank.
-   Practice can earn experience; mastery requires demonstrated ability;
    passing a defined assessment unlocks the next app level.
-   Do not claim the app's internal levels are official martial arts
    certifications.
-   Prioritize safety, privacy, accessibility, responsive design, and
    testable behavior.
-   Keep the first implementation manageable; add advanced
    infrastructure when the core product is working.

## Planned technology

-   Frontend: React, TypeScript, Vite, React Router.
-   Backend: Python, Django, Django REST Framework.
-   Main transactional database: PostgreSQL.
-   Flexible lesson/video metadata: MongoDB, introduced when needed.
-   Cache and temporary task support: Redis.
-   Analytics: Apache Spark + Apache Iceberg, added after core
    application data and workflows are stable.
-   Object storage for Iceberg data files: local MinIO during
    development or cloud object storage later; use an appropriate
    Iceberg catalog.
-   Local development: Docker Compose as infrastructure is introduced.
-   Video: official YouTube embeds; do not download or rehost videos
    without authorization.

Start as a modular monolith. Do not split into microservices or
introduce FastAPI at the beginning.

## Data and service responsibilities

-   React communicates with the Django REST API.
-   Django owns validation, authorization, business logic, assessment
    decisions, rank/XP rules, and database access.
-   React must not connect directly to databases or contain secret API
    keys.
-   PostgreSQL is the source of truth for structured durable records:
    users, martial arts, techniques, prerequisites, exercises, skill
    criteria, app ranks, progress, training records, assessment
    attempts, quotes, and references to lesson documents.
-   MongoDB may store flexible lesson documents such as YouTube video
    IDs, lesson templates, languages, difficulty, timestamps/sections,
    linked PostgreSQL UUIDs, safety notes, and review status.
-   Redis is disposable infrastructure for caching, rate limits, and
    temporary state; it is not the source of truth.
-   Spark processes larger-scale data and analytics. Iceberg is a table
    format, not a database server. Keep analytics data separate from the
    transactional application.
-   Analytics can use logical Bronze/Silver/Gold layers. Spark jobs
    ingest, clean, and aggregate data; Django serves approved results to
    the frontend. The frontend never queries Spark or Iceberg directly.

## Frontend experience and pages

### Initial implementation priority

1.  Login page (frontend demonstration only initially; backend
    authentication comes later).
2.  Student portal layout and navigation.
3.  Dashboard.
4.  Profile page.
5.  Reusable page templates and route registry.
6.  Public site pages and catalogue pages.
7.  Training, lesson, progress, and assessment workflows.
8.  Store and community features when core learning is stable.

### Public and informational pages

-   Home
-   About Us
-   Our Story / Lineage
-   Training Philosophy
-   Facility / Virtual Tour
-   Instructors / Coaches
-   Individual Instructor Bio
-   Contact
-   Location / Directions

### Programs

-   Programs Overview
-   Kids
-   Little Ninjas / Toddlers (ages 3--5)
-   Youth / Teens
-   Adult
-   Women's Self-Defense
-   Beginner / Fundamentals
-   Advanced / Competition
-   Private Lessons
-   Online / Virtual Dojo
-   After-School
-   Summer / Holiday Camps
-   Birthday Parties
-   Corporate Workshops

### Martial arts disciplines

-   Brazilian Jiu-Jitsu
-   Muay Thai / Kickboxing
-   Karate
-   Taekwondo
-   MMA
-   Boxing
-   Judo
-   Krav Maga / Self-Defense
-   Kali / Eskrima / Weapons

The catalogue should eventually support a broad global range of modern,
traditional, regional, historical, indigenous, armed, and unarmed
martial arts. Historical confidence should be labelled carefully: living
tradition, historically documented, partially reconstructed,
fragmentary, or legendary/uncertain.

### Conversion and enrollment

-   Class Schedule
-   Book Free Trial
-   Intro Offer / Web Special
-   Pricing / Memberships
-   First Class Guide
-   Digital Liability Waiver
-   Registration / Enrollment

### Social proof and media

-   Testimonials / Reviews
-   Success Stories
-   Photo Gallery
-   Video Gallery / Fight / Sparring Highlights
-   Press / Media
-   Awards / Affiliations

### Student learning and portal

-   Student Portal / Login
-   Dashboard
-   Profile
-   Belt Requirements / Curriculum
-   Technique Video Library
-   Dojo Etiquette / Rules
-   Belt Testing / Grading Schedule
-   Events / Seminars
-   Tournaments / Competitions
-   Blog / Articles
-   News / Announcements
-   FAQ

### Store

-   Pro Shop
-   Uniforms / Gis
-   Sparring Gear / Gloves
-   Apparel / Merchandise
-   Product Detail
-   Cart
-   Checkout
-   Order Tracking

### Legal, utility, and completion pages

-   Privacy Policy
-   Terms
-   Refund / Cancellation
-   Membership Freeze / Hold
-   Code of Conduct / SafeSport
-   Cookie Policy
-   Accessibility
-   Sitemap
-   Search Results
-   Thank You / Confirmation
-   404 Not Found

Register routes and build reusable placeholder/page templates first. Do
not create dozens of unrelated bespoke components before shared layouts
and routing are in place. Use separate public and student-portal
layouts.

## Camera-based movement tracking (later phase)

Add a modular camera-training feature after the basic frontend, backend,
catalogue, and assessment workflow are functional.

Potential capabilities: - Body pose and joint landmark tracking. -
Repetition counting and timing. - Range-of-motion estimates. - Comparing
a student's movement with a reference technique. - Feedback on
observable posture, balance, alignment, and movement criteria. -
Camera-assisted assessment feedback.

Investigate pose-estimation technologies such as MediaPipe or equivalent
when implementation begins. Keep video processing privacy-first,
preferably on-device where feasible. Save assessment results by default;
recordings should be saved only with explicit user choice.

Camera analysis is an aid, not an automatic guarantee of perfect
technique. It cannot reliably judge every aspect of martial arts,
including impact, distance, control, partner safety, or
instructor-specific standards. Qualified instructor evaluation remains
necessary for appropriate advanced, contact, weapon, or official-rank
testing.

## Pixel-art and UI animation

Use CSS and small sprite assets to give the interface a distinctive,
game-like martial arts identity without sacrificing usability.

Possible animations: - Pixel-art martial artist punching or kicking on
the login page. - Pixel dojo or training-room scene. - Stance-transition
sprite animations. - Pixel loading indicators and small mascots. -
Rank-up, belt, and achievement effects. - Hover feedback, card
transitions, and page transitions.

Use sprite sheets with CSS `steps()` timing and
`image-rendering: pixelated` for crisp pixel-art. Respect reduced-motion
preferences, avoid distracting continuous animation, and ensure
animations do not block navigation or accessibility.

## Training, mastery, and assessment rules

Progression must distinguish: - Practice completed - Experience earned -
Skill developing - Skill demonstrated - App-level assessment passed -
Official rank awarded by a qualified organization/instructor

A student cannot pass simply by clicking a checklist or accumulating XP.
A test should define observable criteria for each skill, such as correct
form, control, balance, required repetitions or duration, and safety.

Record assessment attempts, criteria, result, feedback, date, and
evaluator where applicable. Support pass, fail/retest, and review. The
next app level unlocks only after the required assessment is passed.
Never represent internal app progress as an official belt or rank.

## AI, calorie estimates, and predictions

-   AI assistant for training explanations, exercise suggestions, and
    personalized insights; provider to be decided.
-   Keep AI credentials on the backend.
-   Start with a transparent calorie-estimation formula using suitable
    inputs such as activity, duration, intensity, and user-provided body
    mass. Label results as estimates, not exact measurements.
-   Add training-consistency trends and workout-frequency analysis from
    historical sessions.
-   Do not claim prediction accuracy without validating models against
    appropriate data. Introduce machine learning only when enough
    suitable data exists.

## API direction

Use versioned endpoints under `/api/v1/`, organized by domain, such
as: - `/catalogue/` - `/training/` - `/progress/` - `/lessons/` -
`/quotes/` - `/assessments/` - `/profile/`

Exact endpoint contracts will be defined as each feature is implemented.

## Build roadmap

### Phase 1 --- Frontend foundation

-   Verify existing Vite React TypeScript setup.
-   Add routing and reusable public/portal layouts.
-   Build Login, Dashboard, and Profile pages.
-   Register planned routes using reusable page templates.
-   Add responsive styling and initial pixel-art/CSS animation system.

### Phase 2 --- Backend foundation

-   Create Django project and Django REST Framework API.
-   Configure PostgreSQL and environment-based settings.
-   Add authentication and profile endpoints.
-   Connect frontend through a small API service layer.
-   Add tests for API validation and permissions.

### Phase 3 --- Catalogue and lessons

-   Build martial arts, technique, prerequisite, exercise, and lesson
    data models.
-   Add catalogue and lesson API endpoints.
-   Add approved video embeds and safety notes.

### Phase 4 --- Training and progress

-   Add training logs, XP, progress states, and dashboard data.
-   Add calorie estimates and basic training trends.
-   Validate business rules with automated tests.

### Phase 5 --- Mastery and assessments

-   Define technique-specific assessment criteria.
-   Record attempts and evaluator feedback.
-   Enforce pass/retest and app-level unlock rules server-side.
-   Add instructor review workflows where appropriate.

### Phase 6 --- Camera assistance

-   Prototype pose tracking with a small set of safe, observable
    techniques.
-   Compare landmarks/movement against defined criteria.
-   Evaluate reliability, device performance, accessibility, and privacy
    before expanding.

### Phase 7 --- Analytics lakehouse

-   Add event/data export and appropriate privacy controls.
-   Introduce object storage, Iceberg catalog/tables, and Spark jobs.
-   Build tested Bronze/Silver/Gold transformations and approved
    analytics endpoints.

### Phase 8 --- Expansion

-   Add programs, scheduling, enrollment, community, store, and broader
    catalogue coverage.
-   Add AI assistance and validated predictive features.
-   Expand tests, documentation, and deployment readiness.

## Immediate next implementation

Start with the frontend only: 1. Confirm the existing `frontend`
directory and Vite app run. 2. Install React Router. 3. Build the Login
page. 4. Create the portal layout and navigation. 5. Build Dashboard and
Profile. 6. Register all planned routes with reusable placeholder pages.
7. Add the initial CSS animation foundation.

Backend functionality will be connected after the frontend page
structure is established. Keep each implementation step small, explain
which file to create or replace, and test it before moving on.
