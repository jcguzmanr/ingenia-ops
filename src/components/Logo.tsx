import { Isotipo } from "./brand/Isotipo";

export function Logo({ size = "default" }: { size?: "small" | "default" }) {
  const isoSize = size === "small" ? 24 : 32;
  const fontSize = size === "small" ? "1rem" : "1.25rem";

  return (
    <div className="flex items-center gap-2.5">
      <Isotipo size={isoSize} />
      <span
        className="font-heading font-bold tracking-wider"
        style={{
          fontFamily: "var(--font-heading)",
          fontSize,
          color: "var(--color-text)",
        }}
      >
        INGENIA
      </span>
    </div>
  );
}
