"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ParticleField from "./ParticleField";
import HoloProjectCard from "./HoloProjectCard";
import HoloSkillGrid from "./HoloSkillGrid";
import HoloExperiencePanel from "./HoloExperiencePanel";
import RevealText from "./RevealText";
import Magnetic from "./Magnetic";
import AskMyAI from "./AskMyAI";
import { PROJECTS } from "@/data/dashboard";

type Tab = "projects" | "skills" | "experience" | "ask-ai";

const TABS: { id: Tab; label: string }[] = [
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "ask-ai", label: "Ask AI" },
];

/**
 * Phase 4: "Holographic Dashboard" — picks up immediately where
 * DashboardFormation (the tail end of Phase 3) leaves off. That component
 * pins the viewport while the constellation timeline dissolves into
 * particles, converges into a glowing core, and resolves into an empty
 * hologram outline. This section continues that same visual language
 * (cyan/violet glow, glassmorphism, faint grid) and is what fills that
 * outline with real content as the user keeps scrolling — no reload, no
 * hard cut, just a continued scroll.
 *
 * Internally it behaves like a small AI control-system UI: a tabbed
 * readout (Projects / Skills / Experience) that crossfades between panels.
 */
export default function HolographicDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>("projects");

  return (
    <section
      id="dashboard"
      className="relative w-full overflow-hidden px-4 py-24 sm:py-32"
    >
      {/* Ambient core glow — electric "circuit" mood, cooler and sharper
          than the rest of the journey via the stronger grid below, not
          via off-palette colors */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(34,211,238,0.18) 0%, transparent 60%), radial-gradient(ellipse 70% 50% at 50% 100%, rgba(139,92,246,0.12) 0%, transparent 60%)",
        }}
      />

      {/* Animated holographic grid backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(34,211,238,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.5) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Subtle scanline sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-1/2 h-[200%] animate-scanline opacity-[0.04]"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(34,211,238,0.6) 50%, transparent 100%)",
        }}
      />

      <ParticleField count={28} palette={["#22D3EE", "#8B5CF6", "#5EEAD4"]} />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center">
        {/* Section heading, framed as a system boot line */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-12 flex flex-col items-center gap-3 text-center sm:mb-16"
        >
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-soft/70 animate-holoFlicker">
            <span aria-hidden="true">{"//"}</span> chapter 04 — system online
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            <RevealText as="span">Holographic Dashboard</RevealText>
          </h2>
          <p className="max-w-xl px-2 font-mono text-sm text-white/60 sm:text-base">
            Skills, projects and experience — rendered as a live control
            system.
          </p>
        </motion.div>

        {/* Outer holographic frame — echoes the empty outline that
            DashboardFormation hands off into this section. */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-full rounded-2xl border border-cyan/25 p-4 backdrop-blur-md sm:p-8"
          style={{
            backgroundColor: "rgba(15,23,42,0.35)",
            boxShadow:
              "0 30px 70px -20px rgba(2,6,23,0.7), 0 0 50px 8px rgba(34,211,238,0.1), inset 0 0 40px rgba(139,92,246,0.05)",
          }}
        >
          {/* Tab navigation */}
          <div className="mb-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {TABS.map((tab) => {
              const isActive = tab.id === activeTab;
              return (
                <Magnetic key={tab.id} strength={0.3}>
                  <button
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    aria-pressed={isActive}
                    className={`relative rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] transition-colors duration-300 sm:text-sm ${
                      isActive
                        ? "border-cyan/60 bg-cyan/10 text-cyan-soft"
                        : "border-white/15 bg-white/[0.02] text-white/50 hover:border-cyan/30 hover:text-white/80"
                    }`}
                    style={
                      isActive
                        ? { boxShadow: "0 0 18px 2px rgba(34,211,238,0.35)" }
                        : undefined
                    }
                  >
                    {tab.label}
                  </button>
                </Magnetic>
              );
            })}
          </div>

          {/* Crossfading content panels */}
          <div className="min-h-[420px]">
            <AnimatePresence mode="wait">
              {activeTab === "projects" && (
                <motion.div
                  key="projects"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                >
                  {PROJECTS.map((project, i) => (
                    <HoloProjectCard
                      key={project.id}
                      project={project}
                      index={i}
                    />
                  ))}
                </motion.div>
              )}

              {activeTab === "skills" && (
                <motion.div
                  key="skills"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  <HoloSkillGrid />
                </motion.div>
              )}

              {activeTab === "experience" && (
                <motion.div
                  key="experience"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  <HoloExperiencePanel />
                </motion.div>
              )}

              {activeTab === "ask-ai" && (
                <motion.div
                  key="ask-ai"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  <AskMyAI />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
