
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
    <article className="stat-card">
      <div className="stat-card-top">
        <span>{label}</span>
        <span className="stat-card-icon">{icon}</span>
      </div>

      <strong className="stat-card-value">{value}</strong>
      <p>{description}</p>
    </article>
  );
}
