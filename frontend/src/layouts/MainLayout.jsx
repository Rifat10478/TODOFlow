import { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar.jsx';
import Logo from '../components/Logo.jsx';

export default function MainLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="app-shell">
      <Sidebar mobileOpen={open} onNavigate={() => setOpen(false)} />
      {open && <div className="sidebar-scrim" onClick={() => setOpen(false)} />}
      <div className="main-col">
        <header className="topbar">
          <button className="btn btn-ghost btn-small menu-btn" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">☰</button>
          <Link to="/" className="brand-link" aria-label="TaskFlow — go to home"><Logo size={32} /></Link>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
