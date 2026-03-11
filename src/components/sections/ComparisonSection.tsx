import type { ComparisonContent } from "@/lib/types";

export function ComparisonSection({ content }: { content: ComparisonContent }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[content.leftColumn, content.rightColumn].map((col, i) => (
          <div
            key={i}
            className="p-6"
            style={{
              background: "var(--color-card-bg)",
              borderTop: `3px solid ${col.color}`,
              borderRadius: "var(--radius-lg)",
            }}
          >
            <div
              className="text-xs font-bold tracking-widest mb-4"
              style={{ color: col.color, fontFamily: "var(--font-heading)" }}
            >
              {col.label}
            </div>
            <ul className="space-y-3">
              {col.items.map((item, j) => (
                <li key={j} className="flex items-start gap-2 text-sm">
                  <span
                    className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: col.color }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {content.detail && (
        <div
          className="p-4 text-sm"
          style={{
            background: "var(--color-card-bg)",
            borderLeft: "3px solid var(--color-secondary, #ff5800)",
            borderRadius: "0 var(--radius) var(--radius) 0",
            color: "var(--color-text-muted)",
          }}
        >
          {content.detail}
        </div>
      )}
    </div>
  );
}
