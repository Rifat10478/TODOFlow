const TABS = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'completed', label: 'Completed' },
];

export default function FilterTabs({ value, onChange, counts }) {
  return (
    <div className="filter-tabs" role="tablist">
      {TABS.map((tab) => (
        <button
          key={tab.key}
          role="tab"
          aria-selected={value === tab.key}
          className={`filter-tab ${value === tab.key ? 'active' : ''}`}
          onClick={() => onChange(tab.key)}
        >
          {tab.label}
          {counts && <span className="tab-count">{counts[tab.key] ?? 0}</span>}
        </button>
      ))}
    </div>
  );
}
