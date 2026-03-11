import type { ClosingContent } from "@/lib/types";

export function ClosingSection({ content }: { content: ClosingContent }) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {content.blocks.map((block, i) => (
          <div
            key={i}
            className="p-6"
            style={{
              background: "var(--color-card-bg)",
              borderLeft: `4px solid ${block.color}`,
              borderRadius: "var(--radius-lg)",
            }}
          >
            <div
              className="text-4xl font-bold mb-2"
              style={{
                fontFamily: "var(--font-heading)",
                color: block.color,
              }}
            >
              {block.number}
            </div>
            <h3
              className="text-lg font-bold mb-2"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {block.title}
            </h3>
            <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
              {block.description}
            </p>
          </div>
        ))}
      </div>

      {content.speech && (
        <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
          {content.speech}
        </p>
      )}

      {content.modelFlow && (
        <div
          className="text-center py-6 text-lg font-bold tracking-widest"
          style={{
            fontFamily: "var(--font-heading)",
            background: "linear-gradient(135deg, #ff110a, #ff5800, #ff9400)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {content.modelFlow}
        </div>
      )}

      {content.finalQuote && (
        <div
          className="p-5 text-base italic"
          style={{
            borderLeft: "3px solid #ff5800",
            color: "var(--color-text-muted)",
          }}
        >
          &ldquo;{content.finalQuote}&rdquo;
        </div>
      )}
    </div>
  );
}
