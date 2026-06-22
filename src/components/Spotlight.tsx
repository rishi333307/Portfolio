"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Layer 4 — Spotlight.
 *
 * A soft radial light that follows the cursor across the page, subtly
 * revealing the grid/texture underneath wherever it moves. The raw
 * cursor position is captured on every mousemove, but the rendered
 * position eases toward it every tick (lerp) rather than snapping
 * directly — this is what makes the spotlight feel like it has a
 * little weight/inertia instead of teleporting on fast mouse moves.
 *
 * Hooked into the same gsap.ticker that already drives Lenis/
 * ScrollTrigger elsewhere in the app, rather than running its own
 * requestAnimationFrame loop, so the whole motion system stays on one
 * clock.
 *
 * Disabled automatically on touch devices (no persistent cursor to
 * follow) and under prefers-reduced-motion.
 */
export default function Spotlight() {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!fine || prefersReducedMotion) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let renderX = targetX;
    let renderY = targetY;
    let started = false;

    function handleMove(e: MouseEvent) {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!started) {
        // First-ever move: snap immediately so the spotlight doesn't
        // glide in from the center of the screen on first interaction.
        renderX = targetX;
        renderY = targetY;
        started = true;
      }
    }

    function onTick() {
      // Exponential ease toward the target — smaller factor = more lag/
      // weight, larger = snappier. 0.16 reads as smooth but responsive.
      renderX += (targetX - renderX) * 0.16;
      renderY += (targetY - renderY) * 0.16;
      if (spotRef.current) {
        spotRef.current.style.transform = `translate(${renderX}px, ${renderY}px)`;
      }
    }

    window.addEventListener("mousemove", handleMove, { passive: true });
    gsap.ticker.add(onTick);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      gsap.ticker.remove(onTick);
    };
  }, []);

  return (
    <div
      ref={spotRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[5] h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 transition-opacity duration-500 sm:opacity-100"
      style={{
        background:
          "radial-gradient(circle, rgba(94,234,212,0.09) 0%, rgba(139,92,246,0.05) 45%, transparent 75%)",
      }}
    />
  );
}
