"use client";

import { useEffect, useRef } from "react";

/**
 * Layer 2 — Perspective Grid Horizon.
 *
 * A floor-style grid tilted into perspective so it reads as a horizon
 * line receding into the distance — classic synthwave/sci-fi terminal
 * staple, kept subtle so it adds atmosphere without competing with
 * content.
 *
 * Strength now varies with scroll position: brightest while the hero is
 * in view (reinforcing the "futuristic horizon" first impression), then
 * fades elegantly as the user scrolls into later chapters, rather than
 * sitting at one fixed opacity for the entire page.
 *
 * The tilt/transform is handled in globals.css (.perspective-grid); this
 * component only modulates its opacity based on scroll, via direct style
 * writes (no React state, no re-renders) in the same lightweight pattern
 * used by TickScrollRails.
 */
const MAX_OPACITY = 0.09;
const MIN_OPACITY = 0.03;
/** Scroll distance (px) over which the grid fades from max to min. */
const FADE_DISTANCE = 900;

export default function PerspectiveGrid() {
  const gridRef = useRef<HTMLDivElement>(null);
  const tickingRef = useRef(false);

  useEffect(() => {
    function updateOpacity() {
      const progress = Math.min(
        Math.max(window.scrollY / FADE_DISTANCE, 0),
        1
      );
      const opacity = MAX_OPACITY - (MAX_OPACITY - MIN_OPACITY) * progress;
      if (gridRef.current) {
        gridRef.current.style.opacity = String(opacity);
      }
      tickingRef.current = false;
    }

    function handleScroll() {
      if (!tickingRef.current) {
        requestAnimationFrame(updateOpacity);
        tickingRef.current = true;
      }
    }

    updateOpacity();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateOpacity);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateOpacity);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div ref={gridRef} className="perspective-grid" />
    </div>
  );
}
