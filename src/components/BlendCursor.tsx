"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, [data-cursor="interactive"]';

/**
 * Layer 6 — Blend Cursor.
 *
 * A single soft circle using mix-blend-mode: difference, which inverts
 * whatever color sits beneath it — reads as a much more custom,
 * "designed" cursor than a plain tracking dot.
 *
 * Two upgrades over the previous version:
 *  1. Smooth lerp-based tracking (hooked into the shared gsap.ticker, the
 *     same clock Lenis/ScrollTrigger run on) instead of snapping straight
 *     to the raw mouse position every frame.
 *  2. Magnetic capture: while hovering an interactive element, the cursor
 *     eases toward that element's center rather than the raw pointer
 *     position, so it feels "pulled in" and centered on the target —
 *     a recognizable premium micro-interaction.
 *
 * Automatically disabled on touch devices.
 */
export default function BlendCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    setEnabled(fine);
    if (!fine) return;

    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;
    let renderX = pointerX;
    let renderY = pointerY;
    let started = false;

    // When set, the cursor eases toward this fixed point (the hovered
    // element's center) instead of the live pointer position.
    let magnetTarget: { x: number; y: number } | null = null;

    function handleMove(e: MouseEvent) {
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!started) {
        renderX = pointerX;
        renderY = pointerY;
        started = true;
      }
      if (!visible) setVisible(true);
    }

    function handleOver(e: MouseEvent) {
      const target = (e.target as HTMLElement | null)?.closest(
        INTERACTIVE_SELECTOR
      ) as HTMLElement | null;
      setHovering(!!target);
      if (target) {
        const rect = target.getBoundingClientRect();
        magnetTarget = {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        };
      } else {
        magnetTarget = null;
      }
    }

    function handleLeaveWindow() {
      setVisible(false);
    }

    function onTick() {
      const targetX = magnetTarget ? magnetTarget.x : pointerX;
      const targetY = magnetTarget ? magnetTarget.y : pointerY;
      // Snappier ease while magnetized (0.22) than free tracking (0.18) —
      // the capture should feel decisive, not sluggish.
      const ease = magnetTarget ? 0.22 : 0.18;
      renderX += (targetX - renderX) * ease;
      renderY += (targetY - renderY) * ease;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${renderX}px, ${renderY}px) translate(-50%, -50%)`;
      }
    }

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mouseover", handleOver, { passive: true });
    document.addEventListener("mouseleave", handleLeaveWindow);
    gsap.ticker.add(onTick);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseleave", handleLeaveWindow);
      gsap.ticker.remove(onTick);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Hide the native cursor only once we know we're on a fine-pointer
  // device, so touch devices are never affected.
  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("custom-cursor-active");
    return () => document.documentElement.classList.remove("custom-cursor-active");
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="blend-cursor"
      style={{
        width: hovering ? 56 : 22,
        height: hovering ? 56 : 22,
        opacity: visible ? 1 : 0,
        transition: "width 0.25s ease, height 0.25s ease, opacity 0.3s ease",
      }}
    />
  );
}
