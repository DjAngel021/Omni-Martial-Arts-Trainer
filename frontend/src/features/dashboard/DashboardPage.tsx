import "./DashboardPage.css";

const stats = [
  {
    label: "Training Hours",
    value: "24.5",
    detail: "Total time trained",
    icon: "◷",
  },
  {
    label: "Total XP",
    value: "2,450",
    detail: "Experience earned",
    icon: "✦",
  },
  {
    label: "Techniques",
    value: "32",
    detail: "Techniques practised",
    icon: "🥋",
  },
  {
    label: "Training Streak",
    value: "7 Days",
    detail: "Keep the momentum",
    icon: "🔥",
  },
];

const weeklyActivity = [
  { day: "MON", minutes: 45 },
  { day: "TUE", minutes: 30 },
  { day: "WED", minutes: 60 },
  { day: "THU", minutes: 20 },
  { day: "FRI", minutes: 50 },
  { day: "SAT", minutes: 75 },
  { day: "SUN", minutes: 0 },
];

export default function DashboardPage() {
  return (
    <main className="dashboard-page">
      {/* Dashboard heading */}
      <section className="dashboard-welcome">
        <div>
          <p className="dashboard-eyebrow">
            OMNI / TRAINING COMMAND CENTRE
          </p>

          <h1>
            Welcome back, <span>Warrior.</span>
          </h1>

          <p className="dashboard-subtitle">
            Every session makes you stronger. Keep moving forward.
          </p>
        </div>

        <div className="dashboard-status">
          <span className="status-indicator"></span>
          SYSTEM ONLINE
        </div>
      </section>

      {/* Statistics */}
      <section className="dashboard-stats">
        {stats.map((stat) => (
          <article className="stat-card" key={stat.label}>
            <div className="stat-card-top">
              <span className="stat-icon">{stat.icon}</span>
              <span className="stat-label">{stat.label}</span>
            </div>

            <h2>{stat.value}</h2>

            <p>{stat.detail}</p>
          </article>
        ))}
      </section>

      {/* Main dashboard content */}
      <section className="dashboard-main-grid">
        {/* Weekly activity */}
        <article className="dashboard-panel activity-panel">
          <div className="panel-heading">
            <div>
              <p className="panel-eyebrow">YOUR CONSISTENCY</p>
              <h2>Weekly Activity</h2>
            </div>

            <span className="panel-tag">THIS WEEK</span>
          </div>

          <div className="activity-chart">
            {weeklyActivity.map((activity) => (
              <div className="activity-day" key={activity.day}>
                <div className="activity-bar-container">
                  <div
                    className="activity-bar"
                    style={{
                      height: `${(activity.minutes / 75) * 100}%`,
                    }}
                    title={`${activity.minutes} minutes`}
                  ></div>
                </div>

                <span>{activity.day}</span>
              </div>
            ))}
          </div>

          <p className="activity-note">
            Your training activity will appear here as you record sessions.
          </p>
        </article>

        {/* Training path */}
        <article className="dashboard-panel training-panel">
          <div className="panel-heading">
            <div>
              <p className="panel-eyebrow">YOUR DEVELOPMENT</p>
              <h2>Training Path</h2>
            </div>
          </div>

          <div className="training-rank">
            <div className="rank-symbol">I</div>

            <div>
              <span className="rank-label">CURRENT LEVEL</span>
              <h3>Beginner</h3>
            </div>
          </div>

          <div className="progress-heading">
            <span>Learning progress</span>
            <strong>35%</strong>
          </div>

          <div className="progress-track">
            <div className="progress-fill"></div>
          </div>

          <p className="training-note">
            Keep practising and complete assessments to demonstrate your
            skills and unlock further levels.
          </p>
        </article>
      </section>

      {/* Bottom dashboard panels */}
      <section className="dashboard-bottom-grid">
        <article className="dashboard-panel">
          <p className="panel-eyebrow">NEXT STEP</p>
          <h2>Continue Training</h2>

          <p className="bottom-panel-description">
            Pick up where you left off and continue developing your martial
            arts skills.
          </p>

          <button
            className="dashboard-action-button"
            onClick={() => {
              window.location.href = "/training";
            }}
          >
            Go to Training <span>→</span>
          </button>
        </article>

        <article className="dashboard-panel">
          <p className="panel-eyebrow">YOUR JOURNEY</p>
          <h2>Explore Martial Arts</h2>

          <p className="bottom-panel-description">
            Discover different martial arts, explore their histories, and
            learn about their techniques.
          </p>

          <button
            className="dashboard-action-button secondary-action"
            onClick={() => {
              window.location.href = "/martial-arts";
            }}
          >
            Explore Arts <span>→</span>
          </button>
        </article>
      </section>

      <p className="dashboard-footer">
        OMNI MARTIAL ARTS TRAINER <span>///</span> TRAIN WITH PURPOSE
      </p>
    </main>
  );
}