"use client";

import Link from "next/link";

/**
 * A small, persistent "Resume" link pinned to the top-LEFT of the
 * viewport, opening the /resume page in a new tab.
 */
export default function ResumeLink() {
  return (
    <Link
      href="/resume"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed left-4 top-4 z-40 rounded-full border border-white/30 bg-white/[0.08] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.15em] text-cyan-300 backdrop-blur-md transition-all duration-300 hover:border-cyan-400/60 hover:bg-white/[0.12] hover:text-cyan-200 sm:left-6 sm:top-6 sm:text-xs"
    >
      Resume ↗
    </Link>
  );
}
