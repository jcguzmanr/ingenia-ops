import type { TimelineContent } from "@/lib/types";

export function TimelineSection({ content }: { content: TimelineContent }) {
  return (
    <div className="space-y-8">
      {/* Timeline */}
      <div className="relative">
        <div className="flex items-start gap-0 overflow-x-auto pb-4">
          {content.steps.map((step, i) => (
            <div key={i} className="flex-1 min-w-[140px] relative">
              {/* Connector line */}
              {i < content.steps.length - 1 && (
                <div
                  className="absolute top-4 left-1/2 w-full h-0.5"
                  style={{
                    background:
                      step.status === "fail"
                        ? "rgba(255,17,10,0.3)"
                        : "rgba(255,255,255,0.15)",
                  }}
                />
              )}
              {/* Node */}
              <div className="flex flex-col items-center text-center relative z-10">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mb-3"
                  style={{
                    border: `2px solid ${step.status === "fail" ? "#ff110a" : "#4ade80"}`,
                    background:
                      step.status === "fail"
                        ? "rgba(255,17,10,0.15)"
                        : "rgba(74,222,128,0.1)",
                    color: step.status === "fail" ? "#ff110a" : "#4ade80",
                  }}
                >
                  {step.status === "fail" ? "✕" : "✓"}
                </div>
                <div
                  className="text-sm font-semibold mb-1"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {step.label}
                </div>
                <div
                  className="text-xs px-2"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {step.detail}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lessons Table */}
      {content.lessonsTable && (
        <div
          className="overflow-hidden"
          style={{ borderRadius: "var(--radius-lg)" }}
        >
          <table className="w-full text-sm">
            <thead>
              <tr>
                {content.lessonsTable.headers.map((h, i) => (
                  <th
                    key={i}
                    className="text-left p-3 font-semibold text-xs tracking-wider"
                    style={{
                      background: i === 0 ? "#ff110a" : "#ff5800",
                      color: "#ffffff",
                      fontFamily: "var(--font-heading)",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {content.lessonsTable.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td
                      key={j}
                      className="p-3 border-b"
                      style={{
                        borderColor: "var(--color-card-border)",
                        background:
                          i % 2 === 0
                            ? "var(--color-card-bg)"
                            : "transparent",
                      }}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Speech */}
      {content.speech && (
        <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
          {content.speech}
        </p>
      )}
    </div>
  );
}
