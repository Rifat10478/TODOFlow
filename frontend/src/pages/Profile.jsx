import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { updateMe, updateMeWithAvatar } from '../services/authService.js';
import useTasks from '../hooks/useTasks.js';
import Avatar from '../components/Avatar.jsx';
import { displayName, errorMessage, formatDate } from '../utils/format.js';

export default function Profile() {
  const { user, updateUser, logout } = useAuth();
  const { tasks } = useTasks({ status: 'all' });
  const navigate = useNavigate();
  const fileInput = useRef(null);

  const [form, setForm] = useState({ first_name: '', last_name: '', email: '' });
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState('');
  const [removeAvatar, setRemoveAvatar] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) setForm({ first_name: user.first_name || '', last_name: user.last_name || '', email: user.email || '' });
  }, [user]);

  useEffect(() => () => { if (avatarPreview) URL.revokeObjectURL(avatarPreview); }, [avatarPreview]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const pickAvatar = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { setError('Please choose an image file.'); return; }
    setError(''); setMsg('');
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
    setRemoveAvatar(false);
  };

  const removeAvatarChoice = () => {
    setAvatarFile(null);
    setAvatarPreview('');
    if (user?.avatar) setRemoveAvatar(true);
    if (fileInput.current) fileInput.current.value = '';
  };

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setMsg(''); setError('');
    try {
      let updated;
      if (avatarFile) {
        const fd = new FormData();
        fd.append('first_name', form.first_name);
        fd.append('last_name', form.last_name);
        fd.append('email', form.email);
        fd.append('avatar', avatarFile);
        updated = await updateMeWithAvatar(fd);
      } else if (removeAvatar) {
        updated = await updateMe({ ...form, avatar: null });
      } else {
        updated = await updateMe(form);
      }
      updateUser({ ...user, ...updated });
      setAvatarFile(null); setAvatarPreview(''); setRemoveAvatar(false);
      if (fileInput.current) fileInput.current.value = '';
      setMsg('Profile updated.');
    } catch (err) {
      setError(errorMessage(err, 'Could not update your profile.'));
    } finally { setBusy(false); }
  };

  const previewUser = avatarPreview
    ? { ...user, avatar: avatarPreview }
    : removeAvatar ? { ...user, avatar: null } : user;
  const completed = tasks.filter((t) => t.status).length;

  return (
    <div>
      <div className="page-head"><h1>Profile</h1></div>
      {msg && <div className="alert alert-success">{msg}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      <div className="two-col">
        <form className="card" onSubmit={submit}>
          <h2>Account details</h2>

          <div className="profile-head">
            <Avatar user={previewUser} sizeClass="avatar-lg" />
            <div>
              <strong>{displayName(user)}</strong>
              <div className="muted">Member since {formatDate(user?.date_joined)}</div>
              <div className="avatar-actions">
                <button type="button" className="btn btn-small" onClick={() => fileInput.current?.click()}>
                  📷 {user?.avatar || avatarFile ? 'Change photo' : 'Add photo'}
                </button>
                {(avatarFile || user?.avatar) && (
                  <button type="button" className="btn btn-small btn-danger-outline" onClick={removeAvatarChoice}>
                    Remove
                  </button>
                )}
              </div>
              <input
                ref={fileInput}
                type="file"
                accept="image/*"
                className="visually-hidden"
                onChange={pickAvatar}
                aria-label="Choose a profile picture"
              />
              {avatarFile && <div className="muted avatar-hint">New photo selected — click “Save changes” to apply.</div>}
              {removeAvatar && <div className="muted avatar-hint">Photo will be removed — click “Save changes” to apply.</div>}
            </div>
          </div>

          <div className="field-row">
            <label className="field"><span>First name</span><input value={form.first_name} onChange={set('first_name')} /></label>
            <label className="field"><span>Last name</span><input value={form.last_name} onChange={set('last_name')} /></label>
          </div>
          <label className="field"><span>Email</span><input type="email" value={form.email} onChange={set('email')} /></label>
          <button className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button>
        </form>

        <section className="card">
          <h2>Your activity</h2>
          <div className="stat-grid stat-grid-2">
            <div className="stat-card"><span>Total tasks</span><strong>{tasks.length}</strong></div>
            <div className="stat-card"><span>Completed</span><strong className="text-green">{completed}</strong></div>
            <div className="stat-card"><span>Pending</span><strong className="text-amber">{tasks.length - completed}</strong></div>
            <div className="stat-card"><span>High priority</span><strong className="text-red">{tasks.filter((t) => !t.status && t.priority === 'HIGH').length}</strong></div>
          </div>
          <button className="btn btn-danger-outline btn-block" onClick={() => { logout(); navigate('/login'); }}>
            Log out
          </button>
        </section>
      </div>
    </div>
  );
}
