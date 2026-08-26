export const OrnateCorner = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Outer border curve */}
    <path d="M4 4C24 4 28 20 44 20C52 20 60 12 60 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    {/* Inner border curve */}
    <path d="M4 4C4 24 20 28 20 44C20 52 12 60 12 60" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    {/* Accent flourish / inner petal */}
    <path d="M20 20C28 28 40 28 40 40C40 48 32 52 32 52" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    {/* Corner dot */}
    <circle cx="4" cy="4" r="4" fill="currentColor"/>
  </svg>
);
