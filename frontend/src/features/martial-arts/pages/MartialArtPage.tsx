
import { useState, type CSSProperties } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { martialArts } from "../data/martialArtsData";
import LessonDetail, { type LessonDetailProps } from "./LessonDetail";
import "./MartialArts.css";

type Lesson = Omit<LessonDetailProps, "onBack" | "style"> & {
  id: number;
};

const karateLessons: Lesson[] = [
  {
    id: 1,
    title: "Karate Fundamentals",
    level: "Beginner",
    duration: "15 minutes",
    description:
      "Learn the foundations of Karate, including correct posture, movement and basic dojo etiquette.",
    objectives: [
      "Understand basic Karate posture",
      "Learn how to position your hands",
      "Develop awareness of balance and movement",
    ],
    techniques: [
      "Ready stance - Hachiji-dachi",
      "Front stance - Zenkutsu-dachi",
      "Basic guard positioning",
    ],
    commonMistakes: [
      "Standing with poor posture",
      "Keeping the feet too close together",
      "Losing balance while changing stance",
    ],
    videoTitle: "Karate Fundamentals Demonstration",
  },
  {
    id: 2,
    title: "Basic Karate Punches",
    level: "Beginner",
    duration: "20 minutes",
    description:
      "Understand the mechanics of basic straight punches, including fist positioning, alignment and controlled movement.",
    objectives: [
      "Learn correct fist formation",
      "Understand basic punching alignment",
      "Practise controlled punching movement",
    ],
    techniques: [
      "Straight punch - Choku-zuki",
      "Reverse punch - Gyaku-zuki",
      "Returning the hand to guard",
    ],
    commonMistakes: [
      "Incorrect fist formation",
      "Overextending the elbow",
      "Dropping the opposite hand",
    ],
    videoTitle: "Basic Karate Punches Demonstration",
  },
  {
    id: 3,
    title: "Basic Karate Blocks",
    level: "Beginner",
    duration: "20 minutes",
    description:
      "Learn introductory defensive movements and how to coordinate your arms with your stance.",
    objectives: [
      "Understand basic blocking positions",
      "Coordinate arm and body movement",
      "Maintain balance while defending",
    ],
    techniques: [
      "Downward block - Gedan-barai",
      "Rising block - Age-uke",
      "Outside block - Soto-uke",
    ],
    commonMistakes: [
      "Using only the arm without body coordination",
      "Leaving the guard exposed",
      "Losing stance stability",
    ],
    videoTitle: "Basic Karate Blocks Demonstration",
  },
];

export default function MartialArtPage() {
  const { slug } = useParams<{ slug: string }>();

  const [expandedLesson, setExpandedLesson] = useState<number | null>(1);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  const art = martialArts.find((item) => item.slug === slug);

  if (!art) {
    return <Navigate to="/martial-arts" replace />;
  }

  const lessons: Lesson[] =
    art.slug === "karate" ? karateLessons : [];

  const themeStyle = {
    "--art-background": art.theme.colors.background,
    "--art-surface": art.theme.colors.surface,
    "--art-primary": art.theme.colors.primary,
    "--art-secondary": art.theme.colors.secondary,
    "--art-accent": art.theme.colors.accent,
    "--art-text": art.theme.colors.text,
    "--art-muted": art.theme.colors.muted,
    "--art-border": art.theme.colors.border,
  } as CSSProperties;

  const openLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openFirstLesson = () => {
    if (lessons.length > 0) {
      openLesson(lessons[0]);
    }
  };

  const closeLesson = () => {
    setSelectedLesson(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Show the reusable full lesson detail component when a lesson is selected.
  if (selectedLesson) {
    return (
      <LessonDetail
        {...selectedLesson}
        onBack={closeLesson}
        style={themeStyle}
      />
    );
  }

  return (
    <main
      className={`martial-art-detail-page theme-${art.slug}`}
      style={themeStyle}
    >
      <Link to="/martial-arts" className="martial-back-link">
        ← Back to Martial Arts Library
      </Link>

      <div className="martial-quick-actions">
        <Link to="/training">
          Go to Training →
        </Link>

        <button
          type="button"
          className="secondary"
          onClick={openFirstLesson}
          disabled={lessons.length === 0}
        >
          Open Full Lessons →
        </button>
      </div>

      <section className="martial-art-hero">
        <div className="martial-art-hero-content">
          <p className="martial-arts-eyebrow">
            OMNI / MARTIAL ARTS LIBRARY
          </p>

          <span className="martial-art-hero-category">
            {art.category}
          </span>

          <h1>{art.name}</h1>

          <p className="martial-art-hero-origin">
            ORIGIN / {art.origin}
          </p>

          <p className="martial-art-hero-description">
            {art.summary}
          </p>
        </div>

        <div className="martial-art-hero-symbol" aria-hidden="true">
          {art.name.charAt(0)}
        </div>
      </section>

      <section className="martial-art-detail-grid">
        <article className="martial-detail-panel">
          <p className="martial-arts-eyebrow">01 / OVERVIEW</p>
          <h2>About {art.name}</h2>
          <p>{art.description}</p>
        </article>

        <article className="martial-detail-panel">
          <p className="martial-arts-eyebrow">02 / HISTORY</p>
          <h2>Origins and History</h2>
          <p>{art.history}</p>
        </article>
      </section>

      <section className="martial-detail-panel martial-characteristics">
        <p className="martial-arts-eyebrow">03 / DISCIPLINE</p>
        <h2>Key Characteristics</h2>

        <div className="martial-detail-list">
          {art.characteristics.map((characteristic, index) => (
            <div className="martial-detail-list-item" key={characteristic}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{characteristic}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="martial-detail-panel martial-characteristics">
        <p className="martial-arts-eyebrow">04 / GETTING STARTED</p>
        <h2>Beginner Training Focus</h2>

        <div className="martial-detail-list">
          {art.beginnerFocus.map((focus, index) => (
            <div className="martial-detail-list-item" key={focus}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{focus}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="martial-lessons-section" id="martial-lessons">
        <div className="martial-lessons-heading">
          <div>
            <p className="martial-arts-eyebrow">
              05 / LEARNING LIBRARY
            </p>
            <h2>{art.name} Lessons</h2>
            <p>
              Follow structured lessons, learn techniques and develop
              your understanding step by step.
            </p>
          </div>

          <span className="martial-lesson-count">
            {lessons.length} LESSONS
          </span>
        </div>

        {lessons.length > 0 ? (
          <div className="martial-lessons-list">
            {lessons.map((lesson) => {
              const isExpanded = expandedLesson === lesson.id;

              return (
                <article className="martial-lesson-card" key={lesson.id}>
                  <button
                    type="button"
                    className="martial-lesson-toggle"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedLesson(
                        isExpanded ? null : lesson.id
                      )
                    }
                  >
                    <span className="martial-lesson-number">
                      {String(lesson.id).padStart(2, "0")}
                    </span>

                    <span className="martial-lesson-title-group">
                      <strong>{lesson.title}</strong>
                      <span>
                        {lesson.level} · {lesson.duration}
                      </span>
                    </span>

                    <span
                      className="martial-lesson-expand"
                      aria-hidden="true"
                    >
                      {isExpanded ? "−" : "+"}
                    </span>
                  </button>

                  {!isExpanded && (
                    <div className="martial-lesson-preview">
                      <p>{lesson.description}</p>

                      <div className="martial-lesson-preview-objectives">
                        <strong>What you'll learn</strong>

                        <div className="martial-lesson-tags">
                          {lesson.objectives.map((objective) => (
                            <span key={objective}>{objective}</span>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        className="martial-open-lesson-button"
                        onClick={() => openLesson(lesson)}
                      >
                        Open Full Lesson →
                      </button>
                    </div>
                  )}

                  {isExpanded && (
                    <div className="martial-lesson-content">
                      <p className="martial-lesson-description">
                        {lesson.description}
                      </p>

                      <div className="martial-lesson-detail-grid">
                        <div>
                          <h3>Learning objectives</h3>
                          <ul>
                            {lesson.objectives.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3>Techniques covered</h3>
                          <ul>
                            {lesson.techniques.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="martial-lesson-mistakes">
                        <h3>Common mistakes to watch for</h3>
                        <ul>
                          {lesson.commonMistakes.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="martial-video-panel">
                        <div className="martial-video-placeholder">
                          <span>▶</span>
                        </div>

                        <div>
                          <p className="martial-arts-eyebrow">
                            VIDEO TUTORIAL
                          </p>
                          <h3>{lesson.videoTitle}</h3>
                          <p>
                            The authorised video tutorial will appear here
                            when its video reference is added to the lesson.
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="martial-open-lesson-button"
                        onClick={() => openLesson(lesson)}
                      >
                        Open Full Lesson →
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        ) : (
          <div className="martial-lessons-empty">
            <h3>{art.name} lessons are being prepared</h3>
            <p>
              This martial art will use the same lesson library. Its
              curriculum and tutorials can be added through the database.
            </p>
          </div>
        )}
      </section>

      <section className="martial-ai-section">
        <div className="martial-ai-content">
          <p className="martial-arts-eyebrow">
            06 / INTELLIGENT COACHING
          </p>
          <h2>AI Technique Checker</h2>
          <p>
            Practise a technique and receive movement feedback from
            camera-based pose analysis. The checker will help identify
            possible issues with posture, stance and balance.
          </p>

          <div className="martial-ai-status">
            <span className="martial-ai-status-dot" />
            Future feature — camera analysis is not connected yet
          </div>
        </div>

        <div className="martial-ai-visual">
          <span>AI</span>
          <p>TECHNIQUE ANALYSIS</p>
        </div>
      </section>

      <section className="martial-art-next-step">
        <div>
          <p className="martial-arts-eyebrow">
            YOUR TRAINING JOURNEY
          </p>
          <h2>Ready to start learning?</h2>
          <p>
            Build your knowledge and develop your skills through
            structured practice and future assessments.
          </p>
        </div>

        <Link to="/training" className="martial-start-button">
          Go to Training <span>→</span>
        </Link>
      </section>
    </main>
  );
}
