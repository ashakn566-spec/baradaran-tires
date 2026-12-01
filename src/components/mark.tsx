export function Mark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <circle cx="24" cy="24" r="18" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="24" cy="24" r="7" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M24 8.5v3.2M24 36.3v3.2M8.5 24h3.2M36.3 24h3.2M12.8 12.8l2.2 2.2M33 33l2.2 2.2M35.2 12.8 33 15M15 33l-2.2 2.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
