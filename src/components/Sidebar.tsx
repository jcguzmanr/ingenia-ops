"use client";

import { useState } from "react";
import { Logo } from "./Logo";
import { Asterisk } from "./brand/Asterisk";
import type { Frame } from "@/lib/types";
import { useActiveSection } from "@/hooks/useActiveSection";

interface SidebarProps {
  title: string;
  subtitle: string;
  frames: Frame[];
}

// ─── Nav Entry Types ───────────────────────────────────────────────────────────

type SingleEntry = { type: "frame"; frame: Frame; idx: number };
type GroupEntry = {
  type: "group";
  tag: string;
  frames: { frame: Frame; idx: number }[];
};
type NavEntry = SingleEntry | GroupEntry;

/**
 * Groups consecutive frames that share the same `tag` into a collapsible group.
 * Frames without a tag are rendered as standalone nav items.
 */
function buildNavEntries(frames: Frame[]): NavEntry[] {
  const entries: NavEntry[] = [];
  let i = 0;

  while (i < frames.length) {
    const frame = frames[i];

    if (frame.tag) {
      // Collect consecutive frames with the same tag into a group
      const tag = frame.tag;
      const groupFrames: { frame: Frame; idx: number }[] = [];
      while (i < frames.length && frames[i].tag === tag) {
        groupFrames.push({ frame: frames[i], idx: i });
        i++;
      }
      entries.push({ type: "group", tag, frames: groupFrames });
    } else {
      entries.push({ type: "frame", frame, idx: i });
      i++;
    }
  }

  return entries;
}

// ─── Sidebar Component ─────────────────────────────────────────────────────────

export function Sidebar({ title, subtitle, frames }: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  // Groups are expanded by default (false = not collapsed)
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});

  const sectionIds = frames.map((f) => f.id);
  const activeId = useActiveSection(sectionIds);

  const navEntries = buildNavEntries(frames);

  const toggleGroup = (tag: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [tag]: !prev[tag] }));
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setMobileOpen(false);
    }
  };

  return (
    <>
      {/* Mobile hamburger */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 w-10 h-10 rounded-full flex items-center justify-center"
        style={{
          background: "var(--color-sidebar-bg)",
          border: "1px solid var(--color-sidebar-border)",
        }}
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle navigation"
      >
        <span className="text-lg">{mobileOpen ? "✕" : "☰"}</span>
      </button>

      {/* Overlay */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-30 bg-black/50"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full z-40 w-72 overflow-y-auto
          transition-transform duration-300 ease-in-out
          md:translate-x-0
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
        style={{
          background: "var(--color-sidebar-bg)",
          borderRight: "1px solid var(--color-sidebar-border)",
        }}
      >
        {/* Header */}
        <div className="p-5 border-b" style={{ borderColor: "var(--color-sidebar-border)" }}>
          <Logo size="small" />
          <h1
            className="text-sm font-semibold mt-3"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {title}
          </h1>
          <p className="text-xs mt-1" style={{ color: "var(--color-text-muted)" }}>
            {subtitle}
          </p>
        </div>

        {/* Navigation */}
        <nav className="p-3">
          {navEntries.map((entry) => {
            // ── Standalone frame ──────────────────────────────────────────────
            if (entry.type === "frame") {
              const { frame, idx } = entry;
              const isActive = activeId === frame.id;

              return (
                <div key={frame.id} className="mb-1">
                  <button
                    onClick={() => scrollTo(frame.id)}
                    className="w-full text-left px-3 py-2 rounded-lg flex items-center gap-2 text-sm transition-all duration-200"
                    style={{
                      background: isActive ? "var(--color-sidebar-active)" : "transparent",
                      color: isActive ? "#ff110a" : "var(--color-text)",
                      fontFamily: "var(--font-heading)",
                      fontWeight: isActive ? 600 : 400,
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive)
                        e.currentTarget.style.background = "var(--color-sidebar-hover)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = isActive
                        ? "var(--color-sidebar-active)"
                        : "transparent";
                    }}
                  >
                    {isActive ? (
                      <Asterisk size={16} color="#ff110a" animate />
                    ) : (
                      <span
                        className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0"
                        style={{
                          background: "var(--color-card-bg)",
                          color: "var(--color-text-muted)",
                          fontSize: "0.65rem",
                          fontWeight: 700,
                        }}
                      >
                        {idx}
                      </span>
                    )}
                    <span className="flex-1 truncate">{frame.title}</span>
                  </button>
                </div>
              );
            }

            // ── Grouped frames ────────────────────────────────────────────────
            const { tag, frames: groupFrames } = entry;
            const isGroupActive = groupFrames.some((gf) => gf.frame.id === activeId);
            const isCollapsed = collapsedGroups[tag] ?? false;

            return (
              <div key={`group-${tag}`} className="mb-2">
                {/* Group header — the tag badge IS the label */}
                <button
                  onClick={() => toggleGroup(tag)}
                  className="w-full text-left px-3 py-1.5 rounded-lg flex items-center justify-between gap-2 transition-all duration-200"
                  style={{
                    background: isGroupActive ? "rgba(255,17,10,0.08)" : "transparent",
                  }}
                  onMouseEnter={(e) => {
                    if (!isGroupActive)
                      e.currentTarget.style.background = "var(--color-sidebar-hover)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = isGroupActive
                      ? "rgba(255,17,10,0.08)"
                      : "transparent";
                  }}
                >
                  {/* Tag badge */}
                  <span
                    className="inline-flex items-center gap-1 font-bold tracking-wider uppercase px-2 py-0.5 rounded"
                    style={{
                      background: isGroupActive
                        ? "linear-gradient(135deg, rgba(255,17,10,0.25), rgba(255,148,0,0.25))"
                        : "linear-gradient(135deg, rgba(255,17,10,0.10), rgba(255,148,0,0.10))",
                      border: "1px solid rgba(255,88,0,0.30)",
                      color: isGroupActive ? "#ff9400" : "var(--color-text-muted)",
                      fontSize: "0.6rem",
                    }}
                  >
                    <span style={{ fontSize: "0.55rem" }}>✦</span>
                    {tag}
                  </span>
                  {/* Collapse toggle */}
                  <span
                    className="text-xs flex-shrink-0"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {isCollapsed ? "▸" : "▾"}
                  </span>
                </button>

                {/* Group sub-items */}
                {!isCollapsed && (
                  <div
                    className="ml-3 mt-0.5 space-y-0.5 border-l pl-3"
                    style={{ borderColor: "rgba(255,88,0,0.20)" }}
                  >
                    {groupFrames.map(({ frame }) => {
                      const isActive = activeId === frame.id;
                      return (
                        <button
                          key={frame.id}
                          onClick={() => scrollTo(frame.id)}
                          className="w-full text-left px-2 py-1.5 rounded flex items-center gap-2 transition-all duration-200"
                          style={{
                            background: isActive ? "var(--color-sidebar-active)" : "transparent",
                            color: isActive ? "#ff110a" : "var(--color-text)",
                            fontFamily: "var(--font-heading)",
                            fontWeight: isActive ? 600 : 400,
                            fontSize: "0.8rem",
                          }}
                          onMouseEnter={(e) => {
                            if (!isActive)
                              e.currentTarget.style.background = "var(--color-sidebar-hover)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = isActive
                              ? "var(--color-sidebar-active)"
                              : "transparent";
                          }}
                        >
                          {isActive ? (
                            <Asterisk size={12} color="#ff110a" animate />
                          ) : (
                            <span
                              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                              style={{ background: "rgba(255,88,0,0.4)" }}
                            />
                          )}
                          <span className="flex-1 truncate">{frame.title}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
