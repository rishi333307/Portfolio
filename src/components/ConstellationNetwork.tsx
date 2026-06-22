"use client";

import { useEffect, useRef } from "react";

/**
 * Layer 3 — Constellation Network.
 *
 * A persistent, full-page canvas of slowly drifting points that connect
 * with faint lines whenever they're near each other. Redesigned for the
 * premium pass: stars are now soft white (not violet), connection lines
 * are the only cyan in this layer, and points are split across three
 * depth bands (near / mid / far) with different sizes, speeds, and a
 * subtle scroll-linked parallax offset — the classic layered-starfield
 * depth cue, kept restrained so it reads as atmosphere, not a feature.
 *
 * Performance notes:
 * - Single canvas, single requestAnimationFrame loop for the whole page.
 * - Point count and connection-distance are capped to keep the O(n^2)
 *   line-distance check (run per depth band, not across all points) cheap
 *   even on slower devices.
 * - Parallax reads window.scrollY directly each frame (cheap — no layout
 *   read/write, just a number) rather than subscribing to scroll events,
 *   so it stays in lockstep with Lenis's smoothed scroll automatically.
 * - Pauses entirely under prefers-reduced-motion.
 */
export default function ConstellationNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let rafId = 0;

    interface Star {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      baseAlpha: number;
    }

    interface DepthBand {
      count: number;
      radiusRange: [number, number];
      speedRange: [number, number];
      alphaRange: [number, number];
      /** How strongly this band shifts with scroll — far stars barely move. */
      parallaxFactor: number;
      linkDistance: number;
      linkAlpha: number;
      stars: Star[];
    }

    // Near band: bigger, faster, more parallax. Far band: tiny, slow,
    // almost static — the standard layered-depth starfield recipe.
    const bands: DepthBand[] = [
      {
        count: 14,
        radiusRange: [1.6, 2.4],
        speedRange: [0.05, 0.12],
        alphaRange: [0.55, 0.85],
        parallaxFactor: 0.06,
        linkDistance: 150,
        linkAlpha: 0.16,
        stars: [],
      },
      {
        count: 22,
        radiusRange: [0.9, 1.5],
        speedRange: [0.03, 0.08],
        alphaRange: [0.35, 0.6],
        parallaxFactor: 0.03,
        linkDistance: 110,
        linkAlpha: 0.1,
        stars: [],
      },
      {
        count: 28,
        radiusRange: [0.5, 0.9],
        speedRange: [0.015, 0.04],
        alphaRange: [0.18, 0.35],
        parallaxFactor: 0.01,
        linkDistance: 0, // far band doesn't connect — keeps it as pure dust
        linkAlpha: 0,
        stars: [],
      },
    ];

    function randomBetween(min: number, max: number) {
      return min + Math.random() * (max - min);
    }

    function seedBand(band: DepthBand) {
      band.stars = Array.from({ length: band.count }).map(() => {
        const angle = Math.random() * Math.PI * 2;
        const speed = randomBetween(band.speedRange[0], band.speedRange[1]);
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: randomBetween(band.radiusRange[0], band.radiusRange[1]),
          baseAlpha: randomBetween(band.alphaRange[0], band.alphaRange[1]),
        };
      });
    }

    function resize() {
      // canvas/ctx were already confirmed non-null above, but TypeScript
      // can't carry that narrowing into a function declared (and called
      // asynchronously, e.g. on window resize) later in the same scope —
      // re-checking here satisfies the compiler and is a free no-op at
      // runtime since these never actually become null.
      if (!canvas || !ctx) return;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      bands.forEach(seedBand);
    }

    function drawFrame() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      const scrollOffset = prefersReducedMotion ? 0 : window.scrollY;

      // Far → near, so nearer/brighter bands layer on top visually.
      for (let b = bands.length - 1; b >= 0; b--) {
        const band = bands[b];
        const parallaxY = scrollOffset * band.parallaxFactor;

        // Connections within this band only — keeps the check cheap and
        // means near/far stars never link across depth (which would
        // break the depth illusion).
        if (band.linkDistance > 0) {
          ctx.lineWidth = 0.6;
          for (let i = 0; i < band.stars.length; i++) {
            for (let j = i + 1; j < band.stars.length; j++) {
              const dx = band.stars[i].x - band.stars[j].x;
              const dy = band.stars[i].y - band.stars[j].y;
              const dist = Math.sqrt(dx * dx + dy * dy);
              if (dist < band.linkDistance) {
                const alpha = (1 - dist / band.linkDistance) * band.linkAlpha;
                ctx.strokeStyle = `rgba(34, 211, 238, ${alpha})`;
                ctx.beginPath();
                ctx.moveTo(band.stars[i].x, band.stars[i].y - parallaxY);
                ctx.lineTo(band.stars[j].x, band.stars[j].y - parallaxY);
                ctx.stroke();
              }
            }
          }
        }

        // Stars — soft white, never cyan or violet, so cyan reads
        // unambiguously as "connection" wherever it appears.
        band.stars.forEach((s) => {
          ctx.beginPath();
          ctx.arc(
            s.x,
            ((s.y - parallaxY) % height + height) % height,
            s.radius,
            0,
            Math.PI * 2
          );
          ctx.fillStyle = `rgba(248, 250, 252, ${s.baseAlpha})`;
          ctx.fill();
        });
      }
    }

    function tick() {
      bands.forEach((band) => {
        band.stars.forEach((s) => {
          s.x += s.vx;
          s.y += s.vy;
          if (s.x < 0 || s.x > width) s.vx *= -1;
          if (s.y < 0 || s.y > height) s.vy *= -1;
        });
      });
      drawFrame();
      rafId = requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener("resize", resize);

    if (prefersReducedMotion) {
      drawFrame();
    } else {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-70"
    />
  );
}
