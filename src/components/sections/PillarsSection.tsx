import type { PillarsContent } from "@/lib/types";

export function PillarsSection({ content }: { content: PillarsContent }) {
  return (
    <div className="space-y-8">
      {content.headline && (
        <h2
          className="text-2xl md:text-3xl font-bold"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {content.headline}
        </h2>
      )}

      {content.subHeadline && (
        <p className="text-lg" style={{ color: "var(--color-text-muted)" }}>
          {content.subHeadline}
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {content.pillars.map((pillar, i) => (
          <div
            key={i}
            className="p-6"
            style={{
              background: "var(--color-card-bg)",
              border: "1px solid var(--color-card-border)",
              borderRadius: "var(--radius-lg)",
            }}
          >
            <div
              className="text-5xl font-bold mb-2"
              style={{
                fontFamily: "var(--font-heading)",
                background: `linear-gradient(135deg, ${pillar.color}, ${pillar.color}88)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {pillar.number}
            </div>
            <div
              className="text-xl font-bold mb-1"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {pillar.word}
            </div>
            <div className="text-sm" style={{ color: "var(--color-text-muted)" }}>
              {pillar.description}
            </div>
          </div>
        ))}
      </div>

      {content.note && (
        <div
          className="mt-6 p-4 text-sm"
          style={{
            background: "var(--color-card-bg)",
            borderLeft: "3px solid var(--color-accent, #ff9400)",
            borderRadius: "0 var(--radius) var(--radius) 0",
            color: "var(--color-text-muted)",
          }}
        >
          🎯 {content.note}
        </div>
      )}
    </div>
  );
}
