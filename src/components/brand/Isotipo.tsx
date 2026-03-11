export function Isotipo({
  size = 32,
  variant = "color",
  className = "",
}: {
  size?: number;
  variant?: "color" | "dark" | "light";
  className?: string;
}) {
  const colors = {
    color: { main: "url(#isotipo-gradient)", secondary: "url(#isotipo-gradient-secondary)" },
    dark: { main: "#1a1a1a", secondary: "#1a1a1a" },
    light: { main: "#ffffff", secondary: "#ffffff" },
  };

  const { main, secondary } = colors[variant];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <radialGradient id="isotipo-gradient" cx="40%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#FF6D00" />
          <stop offset="100%" stopColor="#E53935" />
        </radialGradient>
        <radialGradient id="isotipo-gradient-secondary" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#FF9400" />
          <stop offset="100%" stopColor="#FF6D00" />
        </radialGradient>
      </defs>
      {/* Large circle */}
      <circle cx="38" cy="38" r="28" fill={main} />
      {/* Small circle */}
      <circle cx="72" cy="68" r="16" fill={secondary} />
      {/* Connecting curve */}
      <path
        d="M 55 52 C 62 58, 62 62, 58 68 C 54 74, 48 72, 44 66 C 40 60, 42 54, 48 50"
        fill={main}
        opacity="0.9"
      />
    </svg>
  );
}
