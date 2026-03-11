"use client";

export function Asterisk({
  size = 20,
  color = "#ff110a",
  animate = false,
  className = "",
}: {
  size?: number;
  color?: string;
  animate?: boolean;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${animate ? "asterisk-spin" : ""} ${className}`}
      style={{ flexShrink: 0 }}
    >
      {/* 6-pointed asterisk with rounded ends */}
      <path
        d="M12 2 C12.8 2, 13.2 4.5, 13 6 L12.5 10 L16 7.5 C17.2 6.8, 18.5 7.5, 18 8.5 L15.5 11.5 L19.5 11 C21 10.8, 22 12, 21 13 L17 13.5 L19.5 16.5 C20.5 17.5, 19.5 19, 18.5 18.5 L15 15.5 L15.5 19.5 C15.5 21, 14 22, 13 21 L12 17 L11 21 C10 22, 8.5 21, 8.5 19.5 L9 15.5 L5.5 18.5 C4.5 19, 3.5 17.5, 4.5 16.5 L7 13.5 L3 13 C2 12, 3 10.8, 4.5 11 L8.5 11.5 L6 8.5 C5.5 7.5, 6.8 6.8, 8 7.5 L11.5 10 L11 6 C10.8 4.5, 11.2 2, 12 2Z"
        fill={color}
      />
    </svg>
  );
}

export function AsteriskTriple({
  size = 16,
  animate = true,
  className = "",
}: {
  size?: number;
  animate?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <Asterisk size={size} color="#ff110a" animate={animate} />
      <Asterisk size={size * 0.85} color="#ff5800" animate={animate} />
      <Asterisk size={size * 0.7} color="#ff9400" animate={animate} />
    </div>
  );
}
