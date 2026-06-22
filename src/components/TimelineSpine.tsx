"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface TimelineSpineProps {
  /** Ref to the section that contains the whole timeline (track + cards). */
  trackRef: React.RefObject<HTMLDivElement>;
}

/**
 * The glowing vertical line that runs behind the internship cards. A bright
 * "fill" line draws downward as the user scrolls through the timeline,
 * giving a sense of progress through the career story.
 */
export default function TimelineSpine({ trackRef }: TimelineSpineProps) {
  const fillRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!trackRef.current || !fillRef.current) return;

      gsap.set(fillRef.current, { scaleY: 0 });

      const trigger = ScrollTrigger.create({
        trigger: trackRef.current,
        start: "top 75%",
        end: "bottom 60%",
        scrub: 0.4,
        onUpdate: (self) => {
          gsap.set(fillRef.current, { scaleY: self.progress });
        },
      });

      return () => trigger.kill();
    },
    { dependencies: [trackRef] }
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 sm:block"
    >
      {/* Static dim track */}
      <div className="absolute inset-0 bg-white/10" />
      {/* Glowing animated fill, grows from the top as you scroll */}
      <div
        ref={fillRef}
        className="absolute inset-0 origin-top"
        style={{
          background: "linear-gradient(to bottom, #22D3EE 0%, #8B5CF6 100%)",
          boxShadow: "0 0 14px 2px rgba(34,211,238,0.7)",
        }}
      />
    </div>
  );
}
