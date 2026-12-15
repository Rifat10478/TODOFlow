export default function SearchBar({ value, onChange, placeholder = 'Search tasks…' }) {
  return (
    <div className="searchbar">
      <span aria-hidden="true">🔍</span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {value && (
        <button type="button" className="search-clear" onClick={() => onChange('')} aria-label="Clear search">✕</button>
      )}
    </div>
  );
}
