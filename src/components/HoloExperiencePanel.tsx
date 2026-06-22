"use client";

import HoloPanel from "./HoloPanel";
import { EXPERIENCE_HIGHLIGHTS } from "@/data/dashboard";

/**
 * Minimal, premium readout of career highlights — deliberately quieter
 * than the full Phase 3 timeline, since the detailed story has already
 * been told there. This is the "system summary" view.
 */
export default function HoloExperiencePanel() {
  return (
    <div className="flex flex-col gap-4">
      {EXPERIENCE_HIGHLIGHTS.map((item, i) => (
        <HoloPanel key={item.id} delay={i * 0.1} from="left">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <div>
              <h4 className="font-display text-base font-semibold text-white sm:text-lg">
                {item.role}
              </h4>
              <span className="font-mono text-sm text-cyan-soft/80">
                {item.company}
              </span>
            </div>
            <span className="font-mono text-xs uppercase tracking-[0.15em] text-white/40">
              {item.duration}
            </span>
          </div>
          <p className="mt-3 font-mono text-sm leading-relaxed text-white/60">
            {item.highlight}
          </p>
        </HoloPanel>
      ))}
    </div>
  );
}
