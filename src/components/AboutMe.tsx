"use client";

import { motion } from "framer-motion";
import ParticleField from "./ParticleField";
import GlassCard from "./GlassCard";
import RevealText from "./RevealText";
import StatRow from "./StatRow";

/**
 * Phase 2: "Who Is Bhojraj?" — a full-screen, glassmorphism-driven
 * identity reveal. Sits directly below the landing hero and dissolves
 * into whatever section comes next.
 */
export default function AboutMe() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 py-24 sm:py-32"
    >
      {/* Ambient background glow — cyan "clarity" mood with a slightly
          stronger violet undertone than before, distinct from the hero's
          full violet but no longer purely cyan/teal either */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(34,211,238,0.2) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 50% 100%, rgba(139,92,246,0.12) 0%, transparent 60%)",
        }}
      />
      <ParticleField count={55} palette={["#22D3EE", "#8B5CF6", "#5EEAD4"]} />

      {/* Faint grid, consistent with the landing page's "system" texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(34,211,238,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.4) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-14 sm:gap-16">
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col items-center gap-3 text-center"
        >
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-soft/70">
            <span aria-hidden="true">{"//"}</span> chapter 01
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            <RevealText as="span">Who Is Bhojraj?</RevealText>
          </h2>
        </motion.div>

        {/* Identity card — name, location, role */}
        <GlassCard className="w-full max-w-2xl" revealDelay={0.1}>
          <div className="flex flex-col gap-5">
            <IdentityRow label="Name" value="Bhojraj Singh Shekhawat" />
            <IdentityRow label="Location" value="Jaipur, Rajasthan, India" />
            <IdentityRow label="Role" value="Aspiring Java Developer" />
          </div>
        </GlassCard>

        <StatRow />

        {/* Passion + Goal cards, side by side on larger screens */}
        <div className="grid w-full max-w-4xl gap-6 sm:grid-cols-2">
          <GlassCard revealDelay={0.2}>
            <CardHeading eyebrow="// driven by" title="Passion" />
            <p className="mt-3 font-mono text-sm leading-relaxed text-white/70 sm:text-base">
              Building backend applications and integrating modern
              technologies into scalable, efficient software solutions.
            </p>
          </GlassCard>

          <GlassCard revealDelay={0.3}>
            <CardHeading eyebrow="// working toward" title="Goal" />
            <p className="mt-3 font-mono text-sm leading-relaxed text-white/70 sm:text-base">
              Grow from aspiring Java developer into a professional backend
              engineer, one real project at a time.
            </p>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}

function IdentityRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-white/5 pb-3 last:border-none last:pb-0">
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-violet/70 sm:text-sm">
        {label}
      </span>
      <span className="font-display text-base font-medium text-white sm:text-lg">
        {value}
      </span>
    </div>
  );
}

function CardHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-cyan-soft/60">
        {eyebrow}
      </span>
      <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
        {title}
      </h3>
    </div>
  );
}
