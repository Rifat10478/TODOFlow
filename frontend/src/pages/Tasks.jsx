import { useState } from 'react';
import useTasks from '../hooks/useTasks.js';
import * as taskService from '../services/taskService.js';
import { errorMessage } from '../utils/format.js';
import TaskCard from '../components/TaskCard.jsx';
import TaskForm from '../components/TaskForm.jsx';
import SearchBar from '../components/SearchBar.jsx';
import FilterTabs from '../components/FilterTabs.jsx';
import ConfirmModal from '../components/ConfirmModal.jsx';

export default function Tasks() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const { tasks, loading, error, upsert, remove } = useTasks({ status: filter, search });

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formBusy, setFormBusy] = useState(false);
  const [formError, setFormError] = useState('');
  const [deleting, setDeleting] = useState(null);
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [togglingId, setTogglingId] = useState(null);
  const [actionError, setActionError] = useState('');

  const openAdd = () => { setEditing(null); setFormError(''); setFormOpen(true); };
  const openEdit = (task) => { setEditing(task); setFormError(''); setFormOpen(true); };

  const handleSave = async (payload) => {
    setFormBusy(true); setFormError('');
    try {
      const saved = editing
        ? await taskService.updateTask(editing.id, payload)
        : await taskService.createTask(payload);
      upsert(saved);
      setFormOpen(false);
    } catch (err) {
      setFormError(errorMessage(err, 'Could not save the task.'));
    } finally { setFormBusy(false); }
  };

  const handleToggle = async (task) => {
    setTogglingId(task.id); setActionError('');
    try {
      const saved = await taskService.toggleTask(task);
      upsert(saved);
    } catch (err) {
      setActionError(errorMessage(err, 'Could not update the task.'));
    } finally { setTogglingId(null); }
  };

  const handleDelete = async () => {
    setDeleteBusy(true); setActionError('');
    try {
      await taskService.deleteTask(deleting.id);
      remove(deleting.id);
      setDeleting(null);
    } catch (err) {
      setActionError(errorMessage(err, 'Could not delete the task.'));
      setDeleting(null);
    } finally { setDeleteBusy(false); }
  };

  return (
    <div>
      <div className="page-head">
        <div><h1>All Tasks</h1><p className="muted">Manage, search and organize your work.</p></div>
        <button className="btn btn-primary" onClick={openAdd}>+ Add task</button>
      </div>

      <div className="toolbar">
        <SearchBar value={search} onChange={setSearch} />
        <FilterTabs value={filter} onChange={setFilter} />
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {actionError && <div className="alert alert-error">{actionError}</div>}

      {loading ? <p className="muted">Loading tasks…</p>
        : tasks.length === 0 ? (
          <div className="empty card">
            <p className="empty-icon">🗂️</p>
            <h2>{search ? 'No tasks match your search' : 'No tasks here yet'}</h2>
            <p className="muted">{search ? 'Try a different search term.' : 'Create your first task to get started.'}</p>
            {!search && filter === 'all' && <button className="btn btn-primary" onClick={openAdd}>+ Add task</button>}
          </div>
        ) : (
          <div className="task-list">
            {tasks.map((t) => (
              <TaskCard key={t.id} task={t} onToggle={handleToggle} onEdit={openEdit}
                onDelete={setDeleting} toggling={togglingId === t.id} />
            ))}
          </div>
        )}

      <TaskForm open={formOpen} task={editing} onClose={() => setFormOpen(false)}
        onSubmit={handleSave} busy={formBusy} error={formError} />
      <ConfirmModal open={!!deleting} title="Delete task"
        message={`Delete “${deleting?.title}”? This cannot be undone.`}
        onConfirm={handleDelete} onCancel={() => setDeleting(null)} busy={deleteBusy} />
    </div>
  );
}
