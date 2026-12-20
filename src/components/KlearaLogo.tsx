export function KlearaLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Kleara logo"
    >
      {/* Sharp architectural outer frame */}
      <rect width="24" height="24" rx="2" fill="#09090B" />
      {/* Vertical ledger stem */}
      <rect x="6" y="5" width="3" height="14" fill="#FFFFFF" />
      {/* Upper diagonal arm */}
      <path d="M10.5 11.8L17.2 5H20L13.3 11.8H10.5Z" fill="#FFFFFF" />
      {/* Lower cleared arm */}
      <path d="M10.5 12.2H13.3L20 19H17.2L10.5 12.2Z" fill="#A1A1AA" />
    </svg>
  );
}
