
import type { CSSProperties } from "react";
import "./LessonDetail.css";

export type LessonDetailProps = {
  title: string;
  level: string;
  duration: string;
  description: string;
  objectives: string[];
  techniques: string[];
  commonMistakes: string[];
  videoTitle: string;
  style: CSSProperties;
  onBack: () => void;
};

export default function LessonDetail({
  title,
  level,
  duration,
  description,
  objectives,
  techniques,
  commonMistakes,
  videoTitle,
  style,
  onBack,
}: LessonDetailProps) {
  return (
    <main className="lesson-detail-page" style={style}>
      <button
        type="button"
        className="lesson-back-button"
        onClick={onBack}
      >
        ← Back to lessons
      </button>

      <header className="lesson-detail-header">
        <p className="lesson-detail-eyebrow">
          OMNI / LESSON LIBRARY
        </p>

        <span className="lesson-detail-level">{level}</span>

        <h1>{title}</h1>

        <p className="lesson-detail-duration">{duration}</p>

        <p className="lesson-detail-description">
          {description}
        </p>
      </header>

      <section className="lesson-video-section">
        <div
          className="lesson-video-placeholder"
          aria-label="Video tutorial placeholder"
        >
          <span aria-hidden="true">▶</span>
          <p>VIDEO TUTORIAL</p>
        </div>

        <h2>{videoTitle}</h2>
        <p>Video tutorial will be added here.</p>
      </section>

      <section className="lesson-detail-panel">
        <h2>What you'll learn</h2>

        {objectives.length > 0 ? (
          <ul>
            {objectives.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : (
          <p>Learning objectives will be added soon.</p>
        )}
      </section>

      <section className="lesson-detail-panel">
        <h2>Techniques covered</h2>

        {techniques.length > 0 ? (
          <ul>
            {techniques.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : (
          <p>Techniques will be added soon.</p>
        )}
      </section>

      <section className="lesson-detail-panel">
        <h2>Common mistakes and safety</h2>

        {commonMistakes.length > 0 ? (
          <ul>
            {commonMistakes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : (
          <p>Safety guidance will be added soon.</p>
        )}
      </section>

      <button
        type="button"
        className="lesson-back-button lesson-detail-bottom-back"
        onClick={onBack}
      >
        ← Back to lessons
      </button>
    </main>
  );
}
