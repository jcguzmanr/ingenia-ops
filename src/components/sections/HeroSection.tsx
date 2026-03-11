import type { HeroContent } from "@/lib/types";

export function HeroSection({ content }: { content: HeroContent }) {
  return (
    <div className="space-y-8">
      <h2
        className="text-2xl md:text-3xl font-bold leading-tight"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        {content.headline}
      </h2>

      {content.introText && (
        <p className="text-lg" style={{ color: "var(--color-text-muted)" }}>
          {content.introText}
        </p>
      )}

      {content.cards && content.cards.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {content.cards.map((card, i) => (
            <div
              key={i}
              className="p-6 transition-all duration-300 hover:-translate-y-0.5"
              style={{
                background: "var(--color-card-bg)",
                border: "1px solid var(--color-card-border)",
                borderRadius: "var(--radius-lg)",
              }}
            >
              {card.icon && <div className="text-3xl mb-3">{card.icon}</div>}
              <h3
                className="text-base font-semibold mb-3"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {card.title}
              </h3>
              <ul className="space-y-1.5">
                {card.items.map((item, j) => (
                  <li
                    key={j}
                    className="text-sm"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
