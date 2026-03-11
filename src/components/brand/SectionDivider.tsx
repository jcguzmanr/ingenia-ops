export function SectionDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 py-2 ${className}`}>
      <div
        className="flex-1 h-px"
        style={{
          background: "linear-gradient(90deg, var(--color-card-border), transparent)",
        }}
      />
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        style={{ opacity: 0.4 }}
      >
        <path
          d="M5 12h14M14 7l5 5-5 5"
          stroke="var(--color-secondary, #ff5800)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function HeaderLine({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center ${className}`}>
      <div
        className="flex-1 h-0.5"
        style={{
          background: "linear-gradient(90deg, #ff110a, #ff5800, #ff9400)",
        }}
      />
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        className="ml-1"
      >
        <path
          d="M5 12h14M14 7l5 5-5 5"
          stroke="var(--color-text)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
