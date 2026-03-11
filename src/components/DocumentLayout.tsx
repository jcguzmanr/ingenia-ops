"use client";

import { Sidebar } from "./Sidebar";
import { HeroSection } from "./sections/HeroSection";
import { PillarsSection } from "./sections/PillarsSection";
import { ComparisonSection } from "./sections/ComparisonSection";
import { ColumnsSection } from "./sections/ColumnsSection";
import { TimelineSection } from "./sections/TimelineSection";
import { ClosingSection } from "./sections/ClosingSection";
import { ExamplesSection } from "./sections/ExamplesSection";
import { HeaderLine } from "./brand/SectionDivider";
import { AsteriskTriple } from "./brand/Asterisk";
import type { LandingDocument, Frame } from "@/lib/types";

function renderSection(frame: Frame) {
  switch (frame.layout) {
    case "hero":
      return <HeroSection content={frame.content} />;
    case "pillars":
      return <PillarsSection content={frame.content} />;
    case "comparison":
      return <ComparisonSection content={frame.content} />;
    case "columns":
      return <ColumnsSection content={frame.content} />;
    case "timeline":
      return <TimelineSection content={frame.content} />;
    case "closing":
      return <ClosingSection content={frame.content} />;
    case "examples":
      return <ExamplesSection content={frame.content} />;
    default:
      return null;
  }
}

export function DocumentLayout({ doc }: { doc: LandingDocument }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar
        title={doc.meta.title}
        subtitle={doc.meta.subtitle}
        frames={doc.frames}
      />

      {/* Main content area */}
      <main className="flex-1 md:ml-72 min-w-0 overflow-x-hidden">
        {/* Document header */}
        <header className="px-6 md:px-12 pt-12 pb-8 border-b" style={{ borderColor: "var(--color-card-border)" }}>
          <div className="max-w-4xl">
            <h1
              className="text-3xl md:text-4xl font-bold mb-2"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {doc.meta.title}
            </h1>
            <p className="text-lg" style={{ color: "var(--color-text-muted)" }}>
              {doc.meta.subtitle}
            </p>
            <HeaderLine className="mt-4" />
            {(doc.meta.presenter || doc.meta.date) && (
              <div className="flex flex-wrap gap-4 mt-4 text-sm" style={{ color: "var(--color-text-muted)" }}>
                {doc.meta.presenter && (
                  <span>
                    <strong style={{ color: "var(--color-text)" }}>{doc.meta.presenter}</strong>
                    {doc.meta.role && <span> — {doc.meta.role}</span>}
                  </span>
                )}
                {doc.meta.date && <span>{doc.meta.date}</span>}
              </div>
            )}
          </div>
        </header>

        {/* Frames */}
        <div className="px-6 md:px-12 py-8">
          <div className="max-w-4xl space-y-16">
            {doc.frames.map((frame, index) => (
              <section key={frame.id} id={frame.id} className="scroll-mt-8">
                {/* Section divider between frames */}
                {index > 0 && (
                  <div className="flex justify-center mb-8">
                    <AsteriskTriple size={12} />
                  </div>
                )}
                {/* Section header */}
                <div className="mb-6">
                  {frame.subtitle && (
                    <div
                      className="text-xs font-bold tracking-widest mb-2 uppercase"
                      style={{
                        color: "var(--color-secondary, #ff5800)",
                        fontFamily: "var(--font-heading)",
                      }}
                    >
                      {frame.subtitle}
                    </div>
                  )}
                  <div className="flex items-center gap-3 flex-wrap">
                    <h2
                      className="text-xl md:text-2xl font-bold"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {frame.title}
                    </h2>
                    {frame.tag && (
                      <span
                        className="inline-flex items-center gap-1 text-xs font-bold tracking-wider uppercase px-2 py-0.5 rounded"
                        style={{
                          background: "linear-gradient(135deg, rgba(255,17,10,0.15), rgba(255,148,0,0.15))",
                          border: "1px solid rgba(255,88,0,0.35)",
                          color: "#ff9400",
                          fontFamily: "var(--font-heading)",
                        }}
                      >
                        <span style={{ fontSize: "0.6rem" }}>✦</span>
                        {frame.tag}
                      </span>
                    )}
                  </div>
                </div>

                {/* Section content */}
                {renderSection(frame)}

                {/* Quote */}
                {frame.quote && (
                  <div
                    className="mt-8 p-4 italic text-sm"
                    style={{
                      borderLeft: "3px solid var(--color-quote-border, #ff5800)",
                      color: "var(--color-text-muted)",
                    }}
                  >
                    &ldquo;{frame.quote}&rdquo;
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer
          className="px-6 md:px-12 py-6 text-center text-xs border-t"
          style={{
            borderColor: "var(--color-card-border)",
            color: "var(--color-text-muted)",
          }}
        >
          Ingenia Latam · {doc.meta.title} · {doc.meta.date}
        </footer>
      </main>
    </div>
  );
}
