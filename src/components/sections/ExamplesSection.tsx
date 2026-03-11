import type { ExamplesContent } from "@/lib/types";

export function ExamplesSection({ content }: { content: ExamplesContent }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {content.examples.map((ex, i) => (
        <div
          key={i}
          className="p-5"
          style={{
            background: "var(--color-card-bg)",
            borderLeft: `4px solid ${ex.valid ? "#4ade80" : "#ff110a"}`,
            borderRadius: "var(--radius-lg)",
          }}
        >
          <div
            className="text-xs font-bold tracking-wider mb-2"
            style={{
              color: ex.valid ? "#4ade80" : "#ff110a",
              fontFamily: "var(--font-heading)",
            }}
          >
            {ex.valid ? "✅" : "❌"} {ex.label}
          </div>
          <p className="text-sm mb-3 italic">&ldquo;{ex.text}&rdquo;</p>
          <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
            → {ex.explanation}
          </p>
        </div>
      ))}
    </div>
  );
}
