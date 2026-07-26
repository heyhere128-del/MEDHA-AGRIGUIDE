export default function StatCard({ icon, label, value, subtext }) {
  return (
    <article className="stat-card">
      <span className="stat-card-icon" aria-hidden="true">
        {icon}
      </span>
      <div className="stat-card-content">
        <p className="stat-card-label">{label}</p>
        <p className="stat-card-value">{value}</p>
        {subtext && <p className="stat-card-subtext">{subtext}</p>}
      </div>
    </article>
  );
}
