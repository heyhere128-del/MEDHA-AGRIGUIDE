import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import GoogleSignInButton from '../components/GoogleSignInButton';

export default function LandingPage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (isAuthenticated) {
    return (
      <div className="landing-page">
        <div className="landing-hero">
          <p className="landing-badge">Welcome back</p>
          <h1>Grow with Confidence using AgriGuide</h1>
          <p className="landing-subtitle">
            Continue managing your farm with crop guidance, AI assistance, and activity tracking.
          </p>
          <div className="landing-actions">
            <Link to="/dashboard" className="btn btn-primary btn-lg">
              Go to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="landing-page">
      <header className="landing-header">
        <div className="brand">
          <span className="brand-icon" aria-hidden="true">
            🌿
          </span>
          <span className="brand-text">AgriGuide</span>
        </div>
      </header>

      <section className="landing-hero">
        <p className="landing-badge">Smart Farming Assistant</p>
        <h1>Grow with Confidence using AgriGuide</h1>
        <p className="landing-subtitle">
          AgriGuide brings scattered farming information into one simple platform. Select crops,
          ask farming questions, track activities, and view personalized insights — designed for
          small-scale and beginner farmers.
        </p>

        <div className="landing-features">
          <div className="landing-feature">
            <span aria-hidden="true">🌾</span>
            <p>Crop Selection</p>
          </div>
          <div className="landing-feature">
            <span aria-hidden="true">💬</span>
            <p>AI Assistant</p>
          </div>
          <div className="landing-feature">
            <span aria-hidden="true">📓</span>
            <p>Farm Journal</p>
          </div>
          <div className="landing-feature">
            <span aria-hidden="true">📊</span>
            <p>Dashboard</p>
          </div>
        </div>

        <div className="landing-actions">
          <Link to="/login" className="btn btn-primary btn-lg">
            Get Started
          </Link>
          <GoogleSignInButton onClick={() => navigate('/login?mode=google')} />
        </div>
      </section>

      <section className="landing-info">
        <div className="landing-info-card">
          <h2>One platform for organized farming knowledge</h2>
          <p>
            Agricultural information is often scattered across websites, manuals, government
            sources, and technical documents. AgriGuide provides a single place to learn, plan,
            and record — completely offline for demonstration.
          </p>
        </div>
      </section>

      <footer className="landing-footer">
        <p>AgriGuide Smart Farming Assistant &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
