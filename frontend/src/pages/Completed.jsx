import { useState } from 'react';
import useTasks from '../hooks/useTasks.js';
import * as taskService from '../services/taskService.js';
import { errorMessage } from '../utils/format.js';
import TaskCard from '../components/TaskCard.jsx';
import TaskForm from '../components/TaskForm.jsx';
import ConfirmModal from '../components/ConfirmModal.jsx';

export default function Completed() {
  const { tasks, loading, error, upsert, remove } = useTasks({ status: 'completed' });
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState('');

  const handleToggle = async (task) => {
    setBusy(true); setActionError('');
    try { upsert(await taskService.toggleTask(task)); }
    catch (err) { setActionError(errorMessage(err, 'Could not update the task.')); }
    finally { setBusy(false); }
  };

  const handleDelete = async () => {
    setBusy(true); setActionError('');
    try { await taskService.deleteTask(deleting.id); remove(deleting.id); setDeleting(null); }
    catch (err) { setActionError(errorMessage(err, 'Could not delete the task.')); setDeleting(null); }
    finally { setBusy(false); }
  };

  const handleSave = async (payload) => {
    setBusy(true); setActionError('');
    try { upsert(await taskService.updateTask(editing.id, payload)); setEditing(null); }
    catch (err) { setActionError(errorMessage(err, 'Could not save the task.')); }
    finally { setBusy(false); }
  };

  return (
    <div>
      <div className="page-head">
        <div><h1>Completed</h1><p className="muted">Finished tasks — undo or delete them here.</p></div>
      </div>
      {error && <div className="alert alert-error">{error}</div>}
      {actionError && <div className="alert alert-error">{actionError}</div>}
      {loading ? <p className="muted">Loading…</p>
        : tasks.length === 0 ? (
          <div className="empty card"><p className="empty-icon">🎉</p><h2>Nothing completed yet</h2>
            <p className="muted">Tasks you finish will appear here.</p></div>
        ) : (
          <div className="task-list">
            {tasks.map((t) => (
              <TaskCard key={t.id} task={t} onToggle={handleToggle}
                onEdit={() => setEditing(t)} onDelete={setDeleting} toggling={busy} />
            ))}
          </div>
        )}
      <TaskForm open={!!editing} task={editing} onClose={() => setEditing(null)}
        onSubmit={handleSave} busy={busy} error={actionError} />
      <ConfirmModal open={!!deleting} title="Delete task"
        message={`Delete “${deleting?.title}”? This cannot be undone.`}
        onConfirm={handleDelete} onCancel={() => setDeleting(null)} busy={busy} />
    </div>
  );
}
