
import { useEffect, useState } from "react";
import { martialArts } from "../martial-arts/data/martialArtsData";
import "./TrainingPage.css";

type TrainingSession = {
  id: number;
  martialArt: string;
  focus: string;
  duration: number;
  notes: string;
  date: string;
};

const trainingFocuses = [
  "Technique",
  "Fitness",
  "Forms / Kata",
  "Sparring",
  "Conditioning",
];

function formatTime(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [hours, minutes, seconds]
    .map((value) => String(value).padStart(2, "0"))
    .join(":");
}

export default function TrainingPage() {
  const [selectedArt, setSelectedArt] = useState(martialArts[0]?.name ?? "");
  const [selectedFocus, setSelectedFocus] = useState("Technique");
  const [notes, setNotes] = useState("");

  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [isRunning, setIsRunning] = useState(false);

  const [sessions, setSessions] = useState<TrainingSession[]>([]);

  useEffect(() => {
    if (!isRunning) return;

    const interval = window.setInterval(() => {
      setElapsedSeconds((current) => current + 1);
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isRunning]);

  function startTraining() {
    if (!selectedArt) return;

    setHasStarted(true);
    setIsRunning(true);
  }

  function pauseTraining() {
    setIsRunning(false);
  }

  function finishTraining() {
    setIsRunning(false);

    if (elapsedSeconds > 0) {
      const completedSession: TrainingSession = {
        id: Date.now(),
        martialArt: selectedArt,
        focus: selectedFocus,
        duration: elapsedSeconds,
        notes: notes.trim(),
        date: new Date().toLocaleDateString(),
      };

      setSessions((current) => [completedSession, ...current]);
    }

    setElapsedSeconds(0);
    setHasStarted(false);
    setNotes("");
  }

  const totalTrainingSeconds = sessions.reduce(
    (total, session) => total + session.duration,
    0
  );

  return (
    <main className="training-page">
      <section className="training-welcome">
        <p className="training-eyebrow">OMNI / TRAINING CENTRE</p>

        <h1>
          Your Training <span>Starts Here.</span>
        </h1>

        <p>
          Focus your mind, develop your technique and make every
          training session count.
        </p>
      </section>

      <section className="training-overview">
        <article className="training-stat-card">
          <span>COMPLETED SESSIONS</span>
          <strong>{sessions.length}</strong>
          <p>Recorded in this visit</p>
        </article>

        <article className="training-stat-card">
          <span>TOTAL TRAINING TIME</span>
          <strong>
            {Math.floor(totalTrainingSeconds / 3600)}h{" "}
            {Math.floor((totalTrainingSeconds % 3600) / 60)}m
          </strong>
          <p>From completed sessions</p>
        </article>

        <article className="training-stat-card">
          <span>CURRENT SESSION</span>
          <strong>{isRunning ? "ACTIVE" : "READY"}</strong>
          <p>{isRunning ? "Keep going, warrior." : "Ready when you are."}</p>
        </article>
      </section>

      <section className="training-workspace">
        <article className="training-panel training-setup-panel">
          <p className="training-eyebrow">01 / SESSION SETUP</p>
          <h2>Prepare Your Training</h2>

          <label htmlFor="training-art">Martial Art</label>
          <select
            id="training-art"
            value={selectedArt}
            onChange={(event) => setSelectedArt(event.target.value)}
            disabled={hasStarted}
          >
            {martialArts.map((art) => (
              <option key={art.slug} value={art.name}>
                {art.name}
              </option>
            ))}
          </select>

          <label htmlFor="training-focus">Training Focus</label>
          <select
            id="training-focus"
            value={selectedFocus}
            onChange={(event) => setSelectedFocus(event.target.value)}
            disabled={hasStarted}
          >
            {trainingFocuses.map((focus) => (
              <option key={focus} value={focus}>
                {focus}
              </option>
            ))}
          </select>

          <label htmlFor="training-notes">Session Notes</label>
          <textarea
            id="training-notes"
            placeholder="What do you want to practise today?"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            disabled={isRunning}
            rows={4}
          />

          <p className="training-helper">
            You can add notes before starting or while your session is paused.
          </p>
        </article>

        <article className="training-panel training-timer-panel">
          <p className="training-eyebrow">02 / LIVE SESSION</p>
          <h2>Training Timer</h2>

          <div className={isRunning ? "timer-display timer-active" : "timer-display"}>
            {formatTime(elapsedSeconds)}
          </div>

          <p className="timer-status">
            {isRunning
              ? "SESSION IN PROGRESS"
              : hasStarted
                ? "SESSION PAUSED"
                : "READY TO TRAIN"}
          </p>

          <div className="timer-controls">
            {!hasStarted ? (
              <button
                className="timer-button timer-start"
                onClick={startTraining}
                disabled={!selectedArt}
              >
                Start Training
              </button>
            ) : (
              <>
                {isRunning ? (
                  <button
                    className="timer-button timer-pause"
                    onClick={pauseTraining}
                  >
                    Pause
                  </button>
                ) : (
                  <button
                    className="timer-button timer-start"
                    onClick={() => setIsRunning(true)}
                  >
                    Resume
                  </button>
                )}

                <button
                  className="timer-button timer-finish"
                  onClick={finishTraining}
                >
                  Finish Session
                </button>
              </>
            )}
          </div>

          <p className="timer-reminder">
            Train with control. Prioritise good technique and safety.
          </p>
        </article>
      </section>

      <section className="training-history-section">
        <div className="training-history-heading">
          <div>
            <p className="training-eyebrow">03 / YOUR ACTIVITY</p>
            <h2>Completed Sessions</h2>
          </div>

          <span>{sessions.length} RECORDED</span>
        </div>

        {sessions.length === 0 ? (
          <div className="training-empty-state">
            <span>◷</span>
            <h3>Your training history starts here.</h3>
            <p>
              Finish your first session and it will appear in this section.
            </p>
          </div>
        ) : (
          <div className="training-session-list">
            {sessions.map((session) => (
              <article className="training-session-card" key={session.id}>
                <div className="session-card-main">
                  <h3>{session.martialArt}</h3>
                  <p>{session.focus}</p>
                  <span>{session.date}</span>
                  {session.notes && <p className="session-notes">{session.notes}</p>}
                </div>

                <div className="session-duration">
                  <strong>{formatTime(session.duration)}</strong>
                  <span>DURATION</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <p className="training-footer">
        OMNI MARTIAL ARTS TRAINER <span>///</span> TRAIN WITH PURPOSE
      </p>
    </main>
  );
}
