import type { ColumnsContent } from "@/lib/types";

export function ColumnsSection({ content }: { content: ColumnsContent }) {
  return (
    <div className="space-y-6">
      <div
        className="grid gap-6"
        style={{
          gridTemplateColumns: `repeat(${Math.min(content.columns.length, 3)}, 1fr)`,
        }}
      >
        {content.columns.map((col, i) => (
          <div
            key={i}
            className="p-6 max-md:col-span-1"
            style={{
              background: "var(--color-card-bg)",
              borderTop: `3px solid ${col.color}`,
              borderRadius: "var(--radius-lg)",
            }}
          >
            <h3
              className="text-base font-semibold mb-4"
              style={{ fontFamily: "var(--font-heading)", color: col.color }}
            >
              {col.title}
            </h3>
            <ul className="space-y-2">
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

      {content.note && (
        <div
          className="p-4 text-sm"
          style={{
            background: "var(--color-card-bg)",
            borderLeft: "3px solid var(--color-accent, #ff9400)",
            borderRadius: "0 var(--radius) var(--radius) 0",
            color: "var(--color-text-muted)",
          }}
        >
          👁️ {content.note}
        </div>
      )}
    </div>
  );
}
