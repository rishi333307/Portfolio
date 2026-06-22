"use client";

import { useEffect, useRef } from "react";

/**
 * Layer 7 — Tick Scroll Rails.
 *
 * Two vertical rails of small ticks running down each edge of the
 * screen. Upgraded from a uniform notch-checklist to a structured rail:
 *
 * - One MAJOR tick per real section of the page (hero / about /
 *   experience / dashboard) — taller, brighter, and lit with a cyan glow
 *   only while that section is the one currently in view.
 * - Several MINOR ticks filling the space between each pair of major
 *   ticks, lighting up progressively as the user scrolls through that
 *   section — so the rail still reads as continuous scroll progress,
 *   not just four isolated dots.
 *
 * This reuses the same section-id list as ChapterNav so "which section
 * is active" can never drift out of sync between the two.
 *
 * Performance: progress is computed once per animation frame (throttled
 * via requestAnimationFrame) and written directly to each tick's style
 * via refs — no React state, no re-renders on scroll.
 */
const SECTIONS = ["hero", "about", "journey", "experience", "dashboard"];
const MINOR_TICKS_PER_SECTION = 6;

const tickColorActive = "#22D3EE";
const tickColorMajorActive = "#5EEAD4";
const tickColorInactive = "rgba(255,255,255,0.08)";

interface TickRef {
  el: HTMLDivElement | null;
  isMajor: boolean;
  /** Overall scroll progress (0–1) at which this tick should be lit. */
  threshold: number;
}

export default function TickScrollRails() {
  const leftTicksRef = useRef<TickRef[]>([]);
  const rightTicksRef = useRef<TickRef[]>([]);
  const tickingRef = useRef(false);
  const sectionBoundsRef = useRef<{ start: number; end: number }[]>([]);

  useEffect(() => {
    function computeSectionBounds() {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;

      const sectionEls = SECTIONS.map((id) => document.getElementById(id));
      const offsets = sectionEls.map((el) =>
        el ? el.offsetTop / docHeight : 0
      );

      sectionBoundsRef.current = SECTIONS.map((_, i) => ({
        start: offsets[i] ?? 0,
        end: offsets[i + 1] ?? 1,
      }));

      // Recompute each tick's threshold now that we know real section
      // boundaries (ticks are built once on mount with placeholder
      // thresholds, then patched here once layout is known).
      [leftTicksRef.current, rightTicksRef.current].forEach((ticks) => {
        let cursor = 0;
        SECTIONS.forEach((_, sectionIndex) => {
          const bounds = sectionBoundsRef.current[sectionIndex];
          if (!bounds) return;
          // Major tick sits at the section's start.
          if (ticks[cursor]) ticks[cursor].threshold = bounds.start;
          cursor += 1;
          // Minor ticks fill evenly across the section's span.
          for (let m = 0; m < MINOR_TICKS_PER_SECTION; m++) {
            const t =
              bounds.start +
              ((bounds.end - bounds.start) * (m + 1)) /
                (MINOR_TICKS_PER_SECTION + 1);
            if (ticks[cursor]) ticks[cursor].threshold = t;
            cursor += 1;
          }
        });
      });
    }

    function activeSectionIndex(progress: number) {
      const bounds = sectionBoundsRef.current;
      for (let i = bounds.length - 1; i >= 0; i--) {
        if (progress >= bounds[i].start) return i;
      }
      return 0;
    }

    function updateProgress() {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollTop / docHeight : 0;
      const clamped = Math.min(Math.max(progress, 0), 1);
      const activeIdx = activeSectionIndex(clamped);

      [leftTicksRef.current, rightTicksRef.current].forEach((ticks) => {
        let cursor = 0;
        SECTIONS.forEach((_, sectionIndex) => {
          const isActiveSection = sectionIndex === activeIdx;
          // Major tick
          const major = ticks[cursor];
          if (major?.el) {
            const lit = clamped >= major.threshold;
            major.el.style.backgroundColor = lit
              ? tickColorMajorActive
              : tickColorInactive;
            major.el.style.boxShadow =
              lit && isActiveSection
                ? `0 0 10px 2px ${tickColorMajorActive}cc`
                : lit
                  ? `0 0 4px 1px ${tickColorMajorActive}66`
                  : "none";
          }
          cursor += 1;
          // Minor ticks
          for (let m = 0; m < MINOR_TICKS_PER_SECTION; m++) {
            const tick = ticks[cursor];
            if (tick?.el) {
              const lit = clamped >= tick.threshold;
              tick.el.style.backgroundColor = lit
                ? tickColorActive
                : tickColorInactive;
              tick.el.style.boxShadow = lit
                ? `0 0 5px 1px ${tickColorActive}80`
                : "none";
            }
            cursor += 1;
          }
        });
      });

      tickingRef.current = false;
    }

    function handleScroll() {
      if (!tickingRef.current) {
        requestAnimationFrame(updateProgress);
        tickingRef.current = true;
      }
    }

    function handleResize() {
      computeSectionBounds();
      updateProgress();
    }

    // Sections need to exist in the DOM before we can measure them —
    // a microtask delay covers the initial client render, and a `load`
    // listener catches late layout shifts from web fonts/images.
    const initId = window.setTimeout(() => {
      computeSectionBounds();
      updateProgress();
    }, 0);
    window.addEventListener("load", handleResize);

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      window.clearTimeout(initId);
      window.removeEventListener("load", handleResize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function renderRail(
    side: "left" | "right",
    refsArray: React.MutableRefObject<TickRef[]>
  ) {
    // Build the full flat list of ticks once: [major, minor*6, major, minor*6, ...]
    const items: { isMajor: boolean }[] = [];
    SECTIONS.forEach(() => {
      items.push({ isMajor: true });
      for (let m = 0; m < MINOR_TICKS_PER_SECTION; m++) {
        items.push({ isMajor: false });
      }
    });

    return (
      <div
        aria-hidden="true"
        className="fixed top-1/2 z-[90] hidden -translate-y-1/2 flex-col items-center gap-[7px] sm:flex"
        style={{ [side]: 10 } as React.CSSProperties}
      >
        {items.map((item, i) => (
          <div
            key={i}
            ref={(el) => {
              refsArray.current[i] = {
                el,
                isMajor: item.isMajor,
                threshold: refsArray.current[i]?.threshold ?? 0,
              };
            }}
            style={{
              width: item.isMajor ? 6 : 3,
              height: item.isMajor ? 16 : 8,
              backgroundColor: tickColorInactive,
              borderRadius: 1,
              transition: "background-color 0.25s ease, box-shadow 0.25s ease",
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <>
      {renderRail("left", leftTicksRef)}
      {renderRail("right", rightTicksRef)}
    </>
  );
}
