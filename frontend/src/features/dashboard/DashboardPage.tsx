
import StatCard from "./components/StatCard";
import "./DashboardPage.css";

const statistics = [
  {
    label: "TRAINING SESSIONS",
    value: "0",
    description: "Sessions completed",
    icon: "◷",
  },
  {
    label: "TRAINING HOURS",
    value: "0.0",
    description: "Total hours practiced",
    icon: "◴",
  },
  {
    label: "TECHNIQUES LEARNED",
    value: "0",
    description: "Techniques discovered",
    icon: "⚔",
  },
  {
    label: "CURRENT LEVEL",
    value: "01",
    description: "Beginner",
    icon: "武",
  },
];

export default function DashboardPage() {
  return (
    <div className="dashboard-page">
      <section className="dashboard-welcome">
        <div>
          <p className="dashboard-eyebrow">YOUR TRAINING JOURNEY</p>
          <h1>Welcome back, Student.</h1>
          <p>
            Every training session brings you one step closer to mastery.
          </p>
        </div>

        <span className="dashboard-welcome-tag">
          DISCIPLINE · RESPECT · PERSEVERANCE
        </span>
      </section>

      <section className="dashboard-statistics">
        {statistics.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </section>

      <div className="dashboard-grid">
        <section className="dashboard-panel">
          <div className="dashboard-panel-heading">
            <h2>My martial arts journey</h2>
            <span>CURRENT STATUS</span>
          </div>

          <div className="dashboard-rank">
            <div className="dashboard-rank-symbol">初</div>

            <div>
              <h3>Beginner</h3>
              <p>
                Your journey starts here. Learn the foundations,
                develop your technique, and build consistency.
              </p>
            </div>
          </div>

          <div className="dashboard-progress-track">
            <div className="dashboard-progress-fill" />
          </div>

          <p className="dashboard-progress-caption">
            Your mastery progress will appear here.
          </p>
        </section>

        <section className="dashboard-panel">
          <div className="dashboard-panel-heading">
            <h2>Next steps</h2>
          </div>

          <div className="dashboard-next-step">
            <span>01</span>
            <div>
              <h3>Explore martial arts</h3>
              <p>Discover disciplines and training styles.</p>
            </div>
          </div>

          <div className="dashboard-next-step">
            <span>02</span>
            <div>
              <h3>Learn your first technique</h3>
              <p>Start building your fundamentals.</p>
            </div>
          </div>

          <div className="dashboard-next-step">
            <span>03</span>
            <div>
              <h3>Record your first session</h3>
              <p>Begin tracking your training progress.</p>
            </div>
          </div>
        </section>
      </div>

      <section className="dashboard-panel dashboard-activity">
        <div className="dashboard-panel-heading">
          <h2>Recent training activity</h2>
          <span>TRAINING HISTORY</span>
        </div>

        <div className="dashboard-empty-state">
          <span>武</span>
          <h3>Your journey is waiting.</h3>
          <p>
            Your completed training sessions will appear here.
          </p>
        </div>
      </section>
    </div>
  );
}
