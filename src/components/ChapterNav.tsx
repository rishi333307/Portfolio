"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Magnetic from "./Magnetic";

const CHAPTERS = [
  { id: "hero", label: "Awaken" },
  { id: "about", label: "Who Is Bhojraj" },
  { id: "journey", label: "My Journey" },
  { id: "experience", label: "Experience" },
  { id: "dashboard", label: "Dashboard" },
  { id: "goals", label: "My Goals" },
  { id: "contact", label: "Contact" },
];

/**
 * Fixed vertical chapter index, right edge of the viewport. Solves the
 * "no way to tell where you are, or jump around" problem on a long
 * continuous-scroll page. Tracks the active chapter via
 * IntersectionObserver and lets you click a dot to jump straight there.
 */
export default function ChapterNav() {
  const [active, setActive] = useState(CHAPTERS[0].id);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => !!el
    );
    if (sections.length === 0) return;

    setReady(true);

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick whichever observed section has the largest visible area
        // right now, so the active dot tracks naturally during scroll.
        let best: { id: string; ratio: number } | null = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const ratio = entry.intersectionRatio;
            if (!best || ratio > best.ratio) {
              best = { id: entry.target.id, ratio };
            }
          }
        }
        if (best) setActive(best.id);
      },
      { threshold: [0.25, 0.5, 0.75] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  function jumpTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  if (!ready) return null;

  return (
    <nav
      aria-label="Chapter navigation"
      className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 sm:right-9 sm:flex"
    >
      {CHAPTERS.map((chapter) => {
        const isActive = chapter.id === active;
        return (
          <Magnetic key={chapter.id} strength={0.35}>
            <button
              type="button"
              onClick={() => jumpTo(chapter.id)}
              aria-current={isActive ? "true" : undefined}
              aria-label={`Jump to ${chapter.label}`}
              className="group flex items-center gap-3"
            >
              <span
                className={`whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] transition-all duration-300 ${
                  isActive
                    ? "translate-x-0 text-cyan-soft opacity-100"
                    : "translate-x-2 text-white/40 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {chapter.label}
              </span>
              <span className="relative flex h-3 w-3 items-center justify-center">
                {isActive && (
                  <motion.span
                    layoutId="chapter-nav-glow"
                    className="absolute h-3 w-3 rounded-full"
                    style={{ boxShadow: "0 0 12px 3px rgba(34,211,238,0.7)" }}
                    transition={{ type: "spring", stiffness: 300, damping: 26 }}
                  />
                )}
                <span
                  className={`h-1.5 w-1.5 rounded-full border transition-all duration-300 ${
                    isActive
                      ? "scale-125 border-cyan bg-cyan"
                      : "border-white/30 bg-transparent group-hover:border-cyan/60"
                  }`}
                />
              </span>
            </button>
          </Magnetic>
        );
      })}
    </nav>
  );
}
