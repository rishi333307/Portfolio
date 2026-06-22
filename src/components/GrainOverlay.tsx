"use client";

/**
 * A subtle animated film-grain overlay across the whole site.
 *
 * This is one of the cheapest, highest-impact details on premium
 * (Awwwards-style) sites — pure flat color, even with great gradients,
 * reads as "template." A faint grain texture breaks that up and makes
 * everything underneath feel more tactile/cinematic.
 *
 * Pure CSS, no images: uses a tiled SVG noise pattern as a background,
 * animated by nudging its position every frame via a CSS animation
 * (cheap — GPU-composited, no JS needed).
 */
export default function GrainOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[80] opacity-[0.035] mix-blend-overlay"
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        backgroundRepeat: "repeat",
        animation: "grain-shift 0.5s steps(2) infinite",
      }}
    />
  );
}
