"use client";

/**
 * Layer 1 — Aurora Mesh Gradient.
 *
 * A slow-drifting, multi-color blurred gradient sitting behind everything
 * else on the page. This single layer is what separates "flat dark
 * template" from "premium dark site" — a static radial glow reads as
 * decoration, but a slowly shifting mesh reads as alive.
 *
 * Pure CSS, GPU-composited (transform + opacity only), no canvas/JS
 * needed. Three large soft blobs drift independently on different
 * timings so the combined motion never feels mechanically looped.
 */
export default function AuroraMesh() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="aurora-base" />
      <div className="aurora-blob aurora-blob-a" />
      <div className="aurora-blob aurora-blob-b" />
      <div className="aurora-blob aurora-blob-c" />
    </div>
  );
}
