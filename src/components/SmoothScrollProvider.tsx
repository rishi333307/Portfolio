"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Wraps the page in Lenis's momentum smooth-scroll. Native browser
 * scroll feels abrupt and "stock" compared to inertia-based scroll —
 * this single addition is one of the most noticeable Awwwards-style
 * quality signals on an otherwise-finished site.
 *
 * Critically, this also wires Lenis's scroll tick into GSAP's
 * ScrollTrigger.update — without that, every scroll-driven animation
 * already built across the journey (constellation transition, timeline
 * spine fill, dashboard formation, etc.) would desync from the new
 * smoothed scroll position.
 */
export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    // Respect reduced-motion users — skip momentum scroll entirely and
    // let native (instant) scroll behavior take over.
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(ScrollTrigger.update);
    };
  }, []);

  return <>{children}</>;
}
