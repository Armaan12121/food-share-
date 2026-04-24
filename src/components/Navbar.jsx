import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useFoodContext } from '../context/FoodContext';
import NotificationPanel from './NotificationPanel';

export default function Navbar() {
  const location = useLocation();
  const { unreadCount } = useFoodContext();
  const [showNotif, setShowNotif] = React.useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar" id="main-navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="navbar-brand-icon">🍲</span>
          <span style={{ fontWeight: 800 }}>FoodShare</span>
        </Link>

        <ul className="navbar-nav">
          {/* Section: Food Share Initiative */}
          <li className="nav-section-label">Initiative</li>
          <li>
            <Link to="/donor" className={`navbar-link ${isActive('/donor') ? 'active' : ''}`}>
              🤝 Donor
            </Link>
          </li>
          <li>
            <Link to="/organization" className={`navbar-link ${isActive('/organization') ? 'active' : ''}`}>
              🏢 Org
            </Link>
          </li>

          <li className="nav-divider"></li>

          {/* Section: Team/CT2 Management */}
          <li className="nav-section-label">Team & CT2</li>
          <li>
            <Link to="/team-management" className={`navbar-link ${isActive('/team-management') ? 'active' : ''}`}>
              📋 View Members
            </Link>
          </li>
          <li>
            <Link to="/developer-team" className={`navbar-link ${isActive('/developer-team') ? 'active' : ''}`}>
              👨‍💻 Dev Team
            </Link>
          </li>

          <li className="navbar-notification" style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Link to="/login" className="btn btn-outline" style={{ padding: '0.5rem 1.2rem', fontSize: '0.85rem' }}>
              🔐 Login
            </Link>
            <Link to="/developer-team" className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>
              👥 Team Portal
            </Link>
            <div style={{ position: 'relative' }}>
              <button
                className="navbar-link btn-ghost btn-icon"
                onClick={() => setShowNotif(!showNotif)}
                id="nav-notifications-btn"
                aria-label="Notifications"
              >
                🔔
                {unreadCount > 0 && (
                  <span className="badge-count" style={{ top: '5px', right: '5px' }}>{unreadCount}</span>
                )}
              </button>
              {showNotif && (
                <NotificationPanel onClose={() => setShowNotif(false)} />
              )}
            </div>
          </li>
        </ul>
      </div>
    </nav>
  );
}
