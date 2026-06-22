"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface AboutToExperienceTransitionProps {
  cardSelector: string;
  aboutSectionSelector: string;
}

export default function AboutToExperienceTransition({
  cardSelector,
  aboutSectionSelector,
}: AboutToExperienceTransitionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const starLayerRef = useRef<HTMLDivElement>(null);
  const constellationPathRef = useRef<SVGPathElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);

  const STAR_COUNT = 18;
  const stars = Array.from({ length: STAR_COUNT }).map((_, i) => {
    const seed = (i * 137.5) % 100;
    const seed2 = (i * 71.3) % 100;
    return {
      id: i,
      left: 10 + ((seed * 0.8) % 80),
      top: 10 + ((seed2 * 0.7) % 70),
      size: 2 + (i % 4),
    };
  });

  useGSAP(
    () => {
      if (!containerRef.current) return;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      const aboutSection = document.querySelector<HTMLElement>(
        aboutSectionSelector
      );
      const cards = gsap.utils.toArray<HTMLElement>(cardSelector);
      const starEls = gsap.utils.toArray<HTMLElement>(".transition-star");

      const triggers: ScrollTrigger[] = [];

      if (aboutSection && cards.length) {
        const stageA = gsap.timeline({
          scrollTrigger: {
            trigger: aboutSection,
            start: "center top",
            end: "+=120%",
            scrub: 0.6,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
          },
          defaults: { ease: "none" },
        });

        stageA.to(cards, {
          boxShadow:
            "0 0 44px 9px rgba(34,211,238,0.42), 0 0 84px 20px rgba(139,92,246,0.26)",
          borderColor: "rgba(94,234,212,0.9)",
          duration: 0.4,
          stagger: 0.08,
        });

        stageA.to(
          cards,
          {
            opacity: 0,
            scale: 0.85,
            filter: "blur(6px)",
            y: -40,
            duration: 0.6,
            stagger: 0.06,
          },
          "<0.1"
        );

        if (stageA.scrollTrigger) triggers.push(stageA.scrollTrigger);
      }

      const stageB = gsap.timeline({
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

      stageB.to(starLayerRef.current, { opacity: 1, duration: 0.3 }, 0);

      if (starEls.length) {
        stageB.to(
          starEls,
          {
            y: (i: number) => -40 - (i % 5) * 12,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: { each: 0.03, from: "random" },
          },
          "<"
        );
      }

      if (constellationPathRef.current) {
        const pathLength = constellationPathRef.current.getTotalLength();
        gsap.set(constellationPathRef.current, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength,
        });
        stageB.to(
          constellationPathRef.current,
          { strokeDashoffset: 0, duration: 0.9 },
          ">-0.2"
        );
      }

      stageB.to(starLayerRef.current, { opacity: 0, duration: 0.5 }, ">-0.1");

      if (spineRef.current) {
        stageB.fromTo(
          spineRef.current,
          { opacity: 0, scaleY: 0.2 },
          { opacity: 1, scaleY: 1, duration: 0.6 },
          "<"
        );
      }

      if (stageB.scrollTrigger) triggers.push(stageB.scrollTrigger);

      return () => {
        triggers.forEach((t) => t.kill());
      };
    },
    { scope: containerRef, dependencies: [cardSelector, aboutSectionSelector] }
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative h-[50vh] w-full overflow-hidden sm:h-[60vh]"
    >
      <div
        ref={starLayerRef}
        className="pointer-events-none absolute inset-0 opacity-0"
      >
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path
            ref={constellationPathRef}
            d={buildConstellationPath(stars)}
            fill="none"
            stroke="rgba(94,234,212,0.55)"
            strokeWidth="0.15"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {stars.map((s) => (
          <span
            key={s.id}
            className="transition-star absolute rounded-full bg-cyan-soft opacity-0"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              boxShadow: "0 0 10px 3px rgba(94,234,212,0.8)",
              transform: "scale(0.3)",
            }}
          />
        ))}
      </div>

      <div
        ref={spineRef}
        className="pointer-events-none absolute left-1/2 top-0 h-full w-px -translate-x-1/2 opacity-0"
        style={{
          background:
            "linear-gradient(to bottom, transparent, rgba(34,211,238,0.8), rgba(139,92,246,0.8))",
          boxShadow: "0 0 16px 2px rgba(34,211,238,0.6)",
        }}
      />
    </div>
  );
}

function buildConstellationPath(
  stars: { left: number; top: number }[]
): string {
  if (!stars.length) return "";
  return stars
    .map((s, i) => (i === 0 ? "M " : "L ") + s.left + " " + s.top)
    .join(" ");
}
