import { useCallback, useEffect, useRef, useState } from 'react';
import * as taskService from '../services/taskService.js';
import { errorMessage } from '../utils/format.js';

/** Loads tasks (optionally debounced search) and exposes CRUD helpers. */
export default function useTasks({ status, search = '', debounceMs = 300, enabled = true } = {}) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const seq = useRef(0);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), debounceMs);
    return () => clearTimeout(t);
  }, [search, debounceMs]);

  const reload = useCallback(async () => {
    if (!enabled) return;
    const mySeq = ++seq.current;
    setLoading(true);
    try {
      const params = {};
      if (status && status !== 'all') params.status = status;
      if (debouncedSearch) params.search = debouncedSearch;
      const data = await taskService.getTasks(params);
      if (seq.current === mySeq) { setTasks(Array.isArray(data) ? data : data.results || []); setError(''); }
    } catch (err) {
      if (seq.current === mySeq) setError(errorMessage(err, 'Could not load tasks.'));
    } finally {
      if (seq.current === mySeq) setLoading(false);
    }
  }, [status, debouncedSearch, enabled]);

  useEffect(() => { reload(); }, [reload]);

  const upsert = (task) =>
    setTasks((prev) => {
      const exists = prev.some((t) => t.id === task.id);
      const next = exists ? prev.map((t) => (t.id === task.id ? task : t)) : [task, ...prev];
      // Respect an active status filter without a refetch.
      if (status === 'completed' && !task.status) return next.filter((t) => t.id !== task.id);
      if (status === 'pending' && task.status) return next.filter((t) => t.id !== task.id);
      return next;
    });

  const remove = (id) => setTasks((prev) => prev.filter((t) => t.id !== id));

  return { tasks, setTasks, loading, error, reload, upsert, remove };
}
