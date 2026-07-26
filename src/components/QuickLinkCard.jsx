import { Link } from 'react-router-dom';

export default function QuickLinkCard({ to, icon, title, description }) {
  return (
    <Link to={to} className="quick-link-card">
      <span className="quick-link-icon" aria-hidden="true">
        {icon}
      </span>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <span className="quick-link-arrow" aria-hidden="true">
        →
      </span>
    </Link>
  );
}
