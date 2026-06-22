"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

interface DashboardFormationProps {
  /** CSS selector for the internship cards that should dissolve forward. */
  cardSelector: string;
}

/**
 * Ending transition for Phase 3, scroll-scrubbed and pinned:
 *   1. The timeline / cards glow brighter.
 *   2. Internship cards dissolve into particles.
 *   3. Particles streak forward through space (scale + z-blur).
 *   4. Particles converge into a holographic dashboard wireframe outline.
 *
 * This only builds the transition shape; the actual Skills & Projects
 * content (Phase 4 — see HolographicDashboard.tsx) is rendered in the
 * section immediately following this one in page.tsx, so the empty
 * outline here reads as "powering up" rather than a dead end.
 */
export default function DashboardFormation({
  cardSelector,
}: DashboardFormationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const particleLayerRef = useRef<HTMLDivElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);

  const PARTICLE_COUNT = 22;
  const particles = Array.from({ length: PARTICLE_COUNT }).map((_, i) => {
    const seed = (i * 113.7) % 100;
    const seed2 = (i * 59.1) % 100;
    return {
      id: i,
      left: 15 + ((seed * 0.7) % 70),
      top: 15 + ((seed2 * 0.6) % 70),
      size: 2 + (i % 3),
    };
  });

  useGSAP(
    () => {
      if (!containerRef.current) return;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      const cards = gsap.utils.toArray<HTMLElement>(cardSelector);
      const particleEls = gsap.utils.toArray<HTMLElement>(
        ".dashboard-formation-particle"
      );

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=180%",
          scrub: 0.6,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
        },
        defaults: { ease: "none" },
      });

      if (cards.length) {
        tl.to(cards, {
          boxShadow:
            "0 0 36px 8px rgba(34,211,238,0.4), 0 0 70px 16px rgba(139,92,246,0.22)",
          duration: 0.4,
          stagger: 0.05,
        });

        tl.to(
          cards,
          {
            opacity: 0,
            scale: 0.8,
            filter: "blur(8px)",
            duration: 0.5,
            stagger: 0.05,
          },
          "<0.1"
        );
      }

      tl.to(
        particleLayerRef.current,
        { opacity: 1, duration: 0.3 },
        cards.length ? "<0.2" : 0
      );

      if (particleEls.length) {
        tl.to(
          particleEls,
          {
            scale: 2.2,
            opacity: 0.9,
            duration: 0.7,
            stagger: { each: 0.02, from: "random" },
          },
          "<"
        );

        tl.to(
          particleEls,
          {
            left: "50%",
            top: "50%",
            scale: 0,
            opacity: 0,
            duration: 0.6,
            stagger: { each: 0.015, from: "random" },
          },
          ">-0.1"
        );
      }

      if (dashboardRef.current) {
        tl.fromTo(
          dashboardRef.current,
          { opacity: 0, scale: 0.7 },
          { opacity: 1, scale: 1, duration: 0.7 },
          "<0.2"
        );
      }

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    },
    { scope: containerRef, dependencies: [cardSelector] }
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative h-[50vh] w-full overflow-hidden sm:h-[60vh]"
    >
      <div
        ref={particleLayerRef}
        className="pointer-events-none absolute inset-0 opacity-0"
      >
        {particles.map((p) => (
          <span
            key={p.id}
            className="dashboard-formation-particle absolute rounded-full bg-cyan-soft"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
              boxShadow: "0 0 10px 3px rgba(94,234,212,0.7)",
            }}
          />
        ))}
      </div>

      {/* Holographic dashboard outline — hands off into the real Phase 4
          section (HolographicDashboard) which immediately follows in
          page.tsx, so this just needs to read as "booting up" rather
          than "coming soon". */}
      <div
        ref={dashboardRef}
        className="pointer-events-none absolute left-1/2 top-1/2 flex h-[50%] w-[80%] max-w-2xl -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl opacity-0"
        style={{
          border: "1px solid rgba(34,211,238,0.4)",
          boxShadow:
            "0 0 40px 8px rgba(34,211,238,0.22), inset 0 0 30px rgba(139,92,246,0.14)",
          background:
            "linear-gradient(135deg, rgba(34,211,238,0.04) 0%, rgba(139,92,246,0.04) 100%)",
        }}
      >
        <div
          className="absolute inset-4 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(34,211,238,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.4) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <span className="relative px-4 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-soft/50 sm:text-xs sm:tracking-[0.3em]">
          <span aria-hidden="true">{"//"}</span> initializing dashboard
        </span>
      </div>
    </div>
  );
}
