import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const NAV_LINKS = [
  { to: '/dashboard', label: 'Dashboard', icon: '📊' },
  { to: '/crops', label: 'Crop Selection', icon: '🌾' },
  { to: '/assistant', label: 'Farming Assistant', icon: '💬' },
  { to: '/journal', label: 'Farm Journal', icon: '📓' },
];

export default function Layout() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app-layout">
      <header className="app-header">
        <div className="header-inner">
          <NavLink to="/dashboard" className="brand" onClick={closeMenu}>
            <span className="brand-icon" aria-hidden="true">
              🌿
            </span>
            <span className="brand-text">AgriGuide</span>
          </NavLink>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            <span />
            <span />
            <span />
          </button>

          <nav className={`main-nav ${menuOpen ? 'main-nav-open' : ''}`} aria-label="Main navigation">
            {NAV_LINKS.map(({ to, label, icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
                onClick={closeMenu}
              >
                <span aria-hidden="true">{icon}</span>
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="header-user">
            <span className="header-user-name">{user?.fullName}</span>
            <button type="button" className="btn btn-sm btn-outline" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        <Outlet />
      </main>

      <footer className="app-footer">
        <p>AgriGuide Smart Farming Assistant &mdash; Offline demonstration application</p>
      </footer>
    </div>
  );
}
