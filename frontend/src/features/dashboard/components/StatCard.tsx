
import "./StatCard.css";

type StatCardProps = {
  label: string;
  value: string;
  description: string;
  icon: string;
};

export default function StatCard({
  label,
  value,
  description,
  icon,
}: StatCardProps) {
  return (
    <article className="omni-stat-card">
      <div className="omni-stat-top">
        <span className="omni-stat-label">{label}</span>
        <span className="omni-stat-icon">{icon}</span>
      </div>

      <div className="omni-stat-value">{value}</div>

      <p className="omni-stat-description">{description}</p>
    </article>
  );
}
