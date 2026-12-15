export default function Avatar({ user, sizeClass = '' }) {
  const initial = (user?.first_name || user?.username || '?').charAt(0).toUpperCase();
  return (
    <div className={`avatar ${sizeClass}`} aria-hidden="true">
      {user?.avatar ? <img src={user.avatar} alt="" /> : initial}
    </div>
  );
}
