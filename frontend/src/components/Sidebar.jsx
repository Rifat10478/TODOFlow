import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Logo from './Logo.jsx';
import { displayName } from '../utils/format.js';
import Avatar from './Avatar.jsx';

const LINKS = [
  { to: '/', label: 'Dashboard', icon: '▦', end: true },
  { to: '/tasks', label: 'All Tasks', icon: '☰' },
  { to: '/completed', label: 'Completed', icon: '✓' },
  { to: '/profile', label: 'Profile', icon: '◉' },
];

export default function Sidebar({ mobileOpen, onNavigate }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
      {/* Clicking the logo goes Home (Dashboard) */}
      <Link to="/" className="brand-link" onClick={onNavigate} aria-label="TaskFlow — go to home">
        <Logo light />
      </Link>
      <nav>
        {LINKS.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={onNavigate}
          >
            <span aria-hidden="true">{l.icon}</span> {l.label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">
        {/* Clicking your name/avatar at the bottom goes to your Profile */}
        <NavLink
          to="/profile"
          className={({ isActive }) => `sidebar-user-link ${isActive ? 'active' : ''}`}
          onClick={onNavigate}
          aria-label="Go to your profile"
          title="View profile"
        >
          <Avatar user={user} />
          <span className="sidebar-user-info">
            <strong>{displayName(user)}</strong>
            <small>@{user?.username}</small>
          </span>
          <span className="sidebar-user-chevron" aria-hidden="true">›</span>
        </NavLink>
        <button className="btn btn-ghost btn-block" onClick={handleLogout}>Log out</button>
      </div>
    </aside>
  );
}
