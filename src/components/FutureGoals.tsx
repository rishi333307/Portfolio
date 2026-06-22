"use client";

import { motion } from "framer-motion";
import ParticleField from "./ParticleField";
import RevealText from "./RevealText";
import GoalCard, { type Goal } from "./GoalCard";

const GOALS: Goal[] = [
  {
    id: "goal-01",
    icon: "🚀",
    title: "Build Strong Technical Expertise & Start My Career",
    description:
      "My initial goal is to continuously learn new technologies and grow into a software engineer who doesn't just write code, but solves real-world problems. I aim to secure my first job where I can apply my skills, gain experience, and contribute meaningfully to real projects.",
    tag: "Career",
    tagColor: "#22D3EE",
  },
  {
    id: "goal-02",
    icon: "🌍",
    title: "Build Impactful Projects for Society",
    description:
      "My second goal is to create projects that contribute to society and make people's lives easier. I want to build solutions that are practical, useful, and impactful, while also improving my skills and growing toward better career opportunities and financial stability.",
    tag: "Impact",
    tagColor: "#34D399",
  },
  {
    id: "goal-03",
    icon: "✈️",
    title: "Work Globally & Explore the World",
    description:
      "My third goal is to work in different locations around the world, experience diverse cultures, traditions, food, and lifestyles, and grow both personally and professionally through global exposure.",
    tag: "Global",
    tagColor: "#F59E0B",
  },
  {
    id: "goal-04",
    icon: "🌏",
    title: "Explore the World Beyond Limits",
    description:
      "My final goal is to become a curious and enthusiastic explorer of the world — visiting places I have never imagined, experiencing nature, history, and cultures that broaden my perspective of life.",
    tag: "Life",
    tagColor: "#A78BFA",
  },
];

export default function FutureGoals() {
  return (
    <section
      id="goals"
      className="relative flex w-full flex-col items-center overflow-hidden px-4 py-24 sm:py-32"
    >
      {/* Ambient background — warm amber/gold top, violet bottom.
          Unique to this chapter — no other section uses this palette. */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 50% at 50% 0%, rgba(251,191,36,0.18) 0%, transparent 60%), radial-gradient(ellipse 65% 45% at 50% 100%, rgba(139,92,246,0.16) 0%, transparent 60%)",
        }}
      />

      {/* Particle field — amber/gold + violet tinted */}
      <ParticleField
        count={45}
        palette={["#FBB024", "#A78BFA", "#FCD34D", "#8B5CF6"]}
      />

      {/* Faint grid — amber tinted, consistent with other chapters */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(251,191,36,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(251,191,36,0.5) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-16">

        {/* Chapter heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col items-center gap-3 text-center"
        >
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber-400/70">
            <span aria-hidden="true">{"//"}</span> chapter 05
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            <RevealText as="span">My Goals</RevealText>
          </h2>
          <p className="max-w-xl px-2 font-mono text-sm text-white/60 sm:text-base">
            The road ahead — what I&apos;m building toward, one goal at a time.
          </p>
        </motion.div>

        {/* Goal cards grid */}
        <div className="grid w-full gap-6 sm:grid-cols-2">
          {GOALS.map((goal, i) => (
            <GoalCard key={goal.id} goal={goal} index={i} />
          ))}
        </div>

        {/* Bottom closing quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="flex flex-col items-center gap-3 text-center"
        >
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
          <p className="max-w-lg font-mono text-sm italic text-white/40 sm:text-base">
            &quot;The journey of a thousand miles begins with a single step.&quot;
          </p>
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-violet-400/50 to-transparent" />
        </motion.div>

      </div>
    </section>
  );
}
