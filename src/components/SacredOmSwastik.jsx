/**
 * Reusable traditional Swastik motif and Om + Swastik emblem in burnished gold.
 */
export function GoldSwastik({ className = 'sacred-swastik' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 4 V20 M4 12 H20 M12 4 H19 M20 12 V19 M12 20 H5 M4 12 V5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="8" r="1.05" fill="currentColor" />
      <circle cx="16" cy="8" r="1.05" fill="currentColor" />
      <circle cx="8" cy="16" r="1.05" fill="currentColor" />
      <circle cx="16" cy="16" r="1.05" fill="currentColor" />
    </svg>
  );
}

export default function SacredOmSwastik({ compact = false }) {
  return (
    <div className={`sacred-trio ${compact ? 'sacred-trio-compact' : ''}`} aria-hidden="true">
      <GoldSwastik />
      <span className="sacred-om">ॐ</span>
      <GoldSwastik />
    </div>
  );
}
