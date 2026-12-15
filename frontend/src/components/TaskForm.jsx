import { useEffect, useState } from 'react';
import { toLocalInput } from '../utils/format.js';

const EMPTY = { title: '', description: '', priority: 'MEDIUM', due_date: '' };

export default function TaskForm({ open, task, onClose, onSubmit, busy, error }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    if (open) {
      setForm(task ? {
        title: task.title,
        description: task.description || '',
        priority: task.priority,
        due_date: toLocalInput(task.due_date),
      } : EMPTY);
    }
  }, [open, task]);

  if (!open) return null;

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      title: form.title.trim(),
      description: form.description,
      priority: form.priority,
      due_date: form.due_date ? new Date(form.due_date).toISOString() : null,
      ...(task ? { status: task.status } : {}),
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
        <h3>{task ? 'Edit task' : 'Add task'}</h3>
        {error && <div className="alert alert-error">{error}</div>}
        <label className="field">
          <span>Title *</span>
          <input required value={form.title} onChange={set('title')} maxLength={200} placeholder="e.g. Learn React" autoFocus />
        </label>
        <label className="field">
          <span>Description</span>
          <textarea rows={3} value={form.description} onChange={set('description')} placeholder="Optional details…" />
        </label>
        <div className="field-row">
          <label className="field">
            <span>Priority</span>
            <select value={form.priority} onChange={set('priority')}>
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
            </select>
          </label>
          <label className="field">
            <span>Due date</span>
            <input type="datetime-local" value={form.due_date} onChange={set('due_date')} />
          </label>
        </div>
        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose} disabled={busy}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={busy || !form.title.trim()}>
            {busy ? 'Saving…' : task ? 'Save changes' : 'Add task'}
          </button>
        </div>
      </form>
    </div>
  );
}
