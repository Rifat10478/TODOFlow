import { formatDate, isOverdue } from '../utils/format.js';

export default function TaskCard({ task, onToggle, onEdit, onDelete, toggling }) {
  const overdue = isOverdue(task);
  return (
    <article className={`task-card ${task.status ? 'done' : ''}`}>
      <label className="task-check">
        <input
          type="checkbox"
          checked={task.status}
          disabled={toggling}
          onChange={() => onToggle(task)}
          aria-label={task.status ? 'Mark as pending' : 'Mark as completed'}
        />
      </label>
      <div className="task-body">
        <div className="task-top">
          <h3 className="task-title">{task.title}</h3>
          <span className={`badge badge-${task.priority.toLowerCase()}`}>{task.priority}</span>
        </div>
        {task.description && <p className="task-desc">{task.description}</p>}
        <div className="task-meta">
          <span className={`status-pill ${task.status ? 'completed' : 'pending'}`}>
            {task.status ? 'Completed' : 'Pending'}
          </span>
          {task.due_date && (
            <span className={overdue ? 'due overdue' : 'due'}>📅 {formatDate(task.due_date)}{overdue ? ' · overdue' : ''}</span>
          )}
          <span className="muted">Created {formatDate(task.created_at)}</span>
        </div>
      </div>
      <div className="task-actions">
        <button className="btn btn-small" onClick={() => onEdit(task)}>Edit</button>
        <button className="btn btn-small btn-danger-outline" onClick={() => onDelete(task)}>Delete</button>
      </div>
    </article>
  );
}
