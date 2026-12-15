/**
 * TaskFlow logo: gradient tile with a bold check + flowing task lines.
 * `light` = white wordmark (for dark sidebar), default = dark wordmark.
 */
export default function Logo({ light = false, size = 40 }) {
  return (
    <span className="logo">
      <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="TaskFlow logo">
        <defs>
          <linearGradient id="tf-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="55%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#16a34a" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="13" fill="url(#tf-grad)" />
        {/* flowing lines */}
        <rect x="10" y="15" width="15" height="3.4" rx="1.7" fill="#fff" opacity="0.45" />
        <rect x="10" y="31.5" width="15" height="3.4" rx="1.7" fill="#fff" opacity="0.45" />
        {/* ticks */}
        <path d="M10.5 21.6l2.6 2.6 4.6-5" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10.5 33.9l2.6 2.6 4.6-5" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
        {/* hero check */}
        <path d="M24 24l4.2 4.2L39 17.5" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className={`logo-text ${light ? 'light' : ''}`}>
        Task<span className="logo-accent">Flow</span>
      </span>
    </span>
  );
}
