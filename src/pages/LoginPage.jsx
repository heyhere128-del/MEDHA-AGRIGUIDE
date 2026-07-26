import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import GoogleSignInButton from '../components/GoogleSignInButton';
import Notification from '../components/Notification';
import { registerUser, simulateGoogleLogin } from '../services/authService';
import { validateLoginForm, hasErrors } from '../utils/validation';
import { useAuth } from '../hooks/useAuth';
import { getGreeting } from '../utils/formatDate';

const EMPTY_FORM = { fullName: '', email: '', farmName: '', region: '' };

export default function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { isAuthenticated, refreshUser } = useAuth();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [notification, setNotification] = useState('');
  const [isGoogleMode, setIsGoogleMode] = useState(searchParams.get('mode') === 'google');

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const submitLogin = (loginFn) => {
    const validationErrors = validateLoginForm(form);
    if (hasErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    const user = loginFn(form);
    refreshUser();
    setNotification(`${getGreeting()}, ${user.fullName}! Welcome to AgriGuide.`);
    setTimeout(() => navigate('/dashboard'), 800);
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    submitLogin(registerUser);
  };

  const handleGoogleSignIn = () => {
    setIsGoogleMode(true);
    submitLogin(simulateGoogleLogin);
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <Link to="/" className="brand auth-brand">
          <span className="brand-icon" aria-hidden="true">
            🌿
          </span>
          <span className="brand-text">AgriGuide</span>
        </Link>

        <div className="auth-card">
          <h1>{isGoogleMode ? 'Sign in with Google' : 'Create Your Farm Profile'}</h1>
          <p className="auth-subtitle">
            {isGoogleMode
              ? 'Complete your profile to simulate Google sign-in. No real account is created.'
              : 'Enter your details to access AgriGuide. All data is stored locally on this device.'}
          </p>

          <Notification
            type="success"
            message={notification}
            onClose={() => setNotification('')}
          />

          <GoogleSignInButton onClick={handleGoogleSignIn} />

          <div className="auth-divider">
            <span>or continue with form</span>
          </div>

          <form onSubmit={handleManualSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="fullName">Full Name *</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                value={form.fullName}
                onChange={handleChange}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                autoComplete="name"
                placeholder="e.g. Maria Santos"
              />
              {errors.fullName && (
                <span id="fullName-error" className="form-error" role="alert">
                  {errors.fullName}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
                autoComplete="email"
                placeholder="e.g. maria@greenfieldfarm.com"
              />
              {errors.email && (
                <span id="email-error" className="form-error" role="alert">
                  {errors.email}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="farmName">Farm Name *</label>
              <input
                id="farmName"
                name="farmName"
                type="text"
                value={form.farmName}
                onChange={handleChange}
                aria-invalid={Boolean(errors.farmName)}
                aria-describedby={errors.farmName ? 'farmName-error' : undefined}
                autoComplete="organization"
                placeholder="e.g. Green Field Farm"
              />
              {errors.farmName && (
                <span id="farmName-error" className="form-error" role="alert">
                  {errors.farmName}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="region">State or Region *</label>
              <input
                id="region"
                name="region"
                type="text"
                value={form.region}
                onChange={handleChange}
                aria-invalid={Boolean(errors.region)}
                aria-describedby={errors.region ? 'region-error' : undefined}
                autoComplete="address-level1"
                placeholder="e.g. California"
              />
              {errors.region && (
                <span id="region-error" className="form-error" role="alert">
                  {errors.region}
                </span>
              )}
            </div>

            <button type="submit" className="btn btn-primary btn-block">
              {isGoogleMode ? 'Complete Google Sign-In' : 'Sign In & Continue'}
            </button>
          </form>

          <p className="auth-footer-text">
            <Link to="/">← Back to home</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
