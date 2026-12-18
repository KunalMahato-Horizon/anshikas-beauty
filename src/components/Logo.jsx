// Anshika's emblem: crown, ring, script "A" with a leaf, and side flourishes.
// Colour comes from the parent (text-gold). Replace with the client's own SVG later if she has one.
export default function Logo({ className = "" }) {
  return (
    <svg
      viewBox="0 0 100 76"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {/* Crown */}
      <path d="M40 16 L38 7 L44 11 L50 4 L56 11 L62 7 L60 16 Z" strokeWidth="1.4" fill="currentColor" fillOpacity="0.18" />
      <path d="M40 16 H60" strokeWidth="1.6" />
      <circle cx="38" cy="5.6" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="50" cy="2.6" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="62" cy="5.6" r="1.3" fill="currentColor" stroke="none" />

      {/* Ring */}
      <circle cx="50" cy="46" r="26" strokeWidth="1.8" />
      <circle cx="50" cy="46" r="22" strokeWidth="0.8" strokeDasharray="1 2.4" />

      {/* Monogram + leaf */}
      <text x="48" y="58" textAnchor="middle" fontSize="36" fontStyle="italic" fill="currentColor" stroke="none" className="font-display">
        A
      </text>
      <path d="M60 60 C60 54 66 52 68 54 C68 59 64 62 60 60 Z" fill="currentColor" fillOpacity="0.9" strokeWidth="0.6" />
      <path d="M59 62 C63 60 65 57 66 55" strokeWidth="0.6" />

      {/* Flourishes */}
      <g strokeWidth="1.5">
        <path d="M22 46 C14 46 12 38 6 36 C10 34 14 36 16 40" />
        <path d="M18 52 C12 50 8 54 2 52" />
        <path d="M78 46 C86 46 88 38 94 36 C90 34 86 36 84 40" />
        <path d="M82 52 C88 50 92 54 98 52" />
      </g>
      <circle cx="50" cy="73" r="1.5" fill="currentColor" stroke="none" />
      <path d="M34 73 H46 M54 73 H66" strokeWidth="1" />
    </svg>
  );
}