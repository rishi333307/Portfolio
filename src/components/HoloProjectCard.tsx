"use client";

import { motion } from "framer-motion";
import HoloPanel from "./HoloPanel";
import type { Project } from "@/data/dashboard";

const STATUS_STYLES: Record<Project["status"], string> = {
  live: "border-cyan/40 text-cyan-soft bg-cyan/[0.08]",
  "in-progress": "border-violet/40 text-violet bg-violet/[0.08]",
  archived: "border-white/20 text-white/50 bg-white/[0.04]",
};

const STATUS_LABEL: Record<Project["status"], string> = {
  live: "live",
  "in-progress": "in progress",
  archived: "archived",
};

export default function HoloProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <HoloPanel delay={index * 0.08} from={index % 2 === 0 ? "left" : "right"}>
      {/* Gentle independent float, layered on top of the assemble-in */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{
          duration: 5 + (index % 3),
          delay: index * 0.3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="flex h-full flex-col gap-3"
      >
        <div className="flex items-start justify-between gap-3">
          <h4 className="font-display text-lg font-semibold text-white sm:text-xl">
            {project.name}
          </h4>
          <span
            className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] ${STATUS_STYLES[project.status]}`}
          >
            {STATUS_LABEL[project.status]}
          </span>
        </div>

        <p className="font-mono text-sm leading-relaxed text-white/60">
          {project.summary}
        </p>

        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-white/55"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>
    </HoloPanel>
  );
}
