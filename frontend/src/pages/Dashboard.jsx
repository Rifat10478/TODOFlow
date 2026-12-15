import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import useTasks from '../hooks/useTasks.js';
import { useAuth } from '../context/AuthContext.jsx';
import { formatDate, isOverdue } from '../utils/format.js';

export default function Dashboard() {
  const { tasks, loading, error } = useTasks({ status: 'all' });
  const { user } = useAuth();

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status).length;
    const pending = total - completed;
    const high = tasks.filter((t) => !t.status && t.priority === 'HIGH').length;
    const overdue = tasks.filter(isOverdue).length;
    return { total, completed, pending, high, overdue, pct: total ? Math.round((completed / total) * 100) : 0 };
  }, [tasks]);

  const upcoming = useMemo(
    () => tasks.filter((t) => !t.status && t.due_date)
      .sort((a, b) => new Date(a.due_date) - new Date(b.due_date)).slice(0, 5),
    [tasks],
  );
  const recent = useMemo(() => tasks.slice(0, 5), [tasks]);

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">Hello{user?.first_name ? `, ${user.first_name}` : ''} — here's your task overview.</p>
        </div>
        <Link className="btn btn-primary" to="/tasks">View all tasks</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {loading ? <p className="muted">Loading…</p> : (
        <>
          <div className="stat-grid">
            <div className="stat-card"><span>Total tasks</span><strong>{stats.total}</strong></div>
            <div className="stat-card"><span>Completed</span><strong className="text-green">{stats.completed}</strong></div>
            <div className="stat-card"><span>Pending</span><strong className="text-amber">{stats.pending}</strong></div>
            <div className="stat-card"><span>High priority</span><strong className="text-red">{stats.high}</strong></div>
          </div>

          <div className="card">
            <div className="card-head"><h2>Completion</h2><span>{stats.pct}%</span></div>
            <div className="progress"><div className="progress-bar" style={{ width: `${stats.pct}%` }} /></div>
            <p className="muted">{stats.completed} of {stats.total} tasks completed{stats.overdue ? ` · ${stats.overdue} overdue` : ''}</p>
          </div>

          <div className="two-col">
            <section className="card">
              <h2>Upcoming deadlines</h2>
              {upcoming.length === 0 ? <p className="muted">No upcoming deadlines.</p> : (
                <ul className="mini-list">
                  {upcoming.map((t) => (
                    <li key={t.id}>
                      <span className={`badge badge-${t.priority.toLowerCase()}`}>{t.priority}</span>
                      <span className="mini-title">{t.title}</span>
                      <span className={isOverdue(t) ? 'due overdue' : 'muted'}>{formatDate(t.due_date)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
            <section className="card">
              <h2>Recently added</h2>
              {recent.length === 0 ? <p className="muted">No tasks yet. <Link to="/tasks">Add your first task</Link>.</p> : (
                <ul className="mini-list">
                  {recent.map((t) => (
                    <li key={t.id}>
                      <span>{t.status ? '✅' : '⏳'}</span>
                      <span className="mini-title">{t.title}</span>
                      <span className="muted">{formatDate(t.created_at)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </>
      )}
    </div>
  );
}
