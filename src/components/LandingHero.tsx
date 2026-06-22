"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ParticleField from "./ParticleField";
import BootTerminal from "./BootTerminal";
import GlowingPortal from "./GlowingPortal";
import EnterButton from "./EnterButton";
import WarpFlash from "./WarpFlash";

type Stage = "booting" | "granted" | "portal" | "leaving";

interface LandingHeroProps {
  /** Called after the exit animation finishes, to navigate to the About section */
  onEnter: () => void;
}

/**
 * Full Phase 1 landing experience:
 * boot terminal types out -> ACCESS GRANTED -> portal forms with
 * headline + CTA -> click plays exit animation -> onEnter() navigates on.
 */
export default function LandingHero({ onEnter }: LandingHeroProps) {
  const [stage, setStage] = useState<Stage>("booting");

  function handleTypingComplete() {
    setStage("granted");
    // Hold on ACCESS GRANTED for a beat before the portal forms
    setTimeout(() => setStage("portal"), 1400);
  }

  function handleEnterClick() {
    setStage("leaving");
    // Fire navigation at the flash's brightest point so the scroll jump
    // is hidden behind the white-out, then let the flash fade to reveal About.
    setTimeout(() => {
      onEnter();
    }, 420);
    // This page never unmounts LandingHero — it's one continuous scroll,
    // not route navigation — so "leaving" can't be a dead-end state.
    // Once the flash + zoom-out transition has fully played, reset back
    // to "portal" so scrolling back up here later shows the fully
    // visible portal scene again instead of an invisible (opacity: 0)
    // one stuck mid-exit.
    setTimeout(() => {
      setStage("portal");
    }, 1300);
  }

  return (
    <section id="hero" className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 py-16">
      {/* Background atmosphere — deep violet "awakening" mood, distinct from the other chapters */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 20%, rgba(124,58,237,0.26) 0%, transparent 60%), radial-gradient(ellipse 70% 50% at 50% 90%, rgba(34,211,238,0.08) 0%, transparent 60%)",
        }}
      />
      <ParticleField palette={["#8B5CF6", "#7C3AED", "#22D3EE"]} />

      {/* Grid texture overlay for a "futuristic system" feel */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(34,211,238,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.4) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <AnimatePresence mode="wait">
        {(stage === "booting" || stage === "granted") && (
          <motion.div
            key="terminal"
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.5 } }}
            className="relative z-10"
          >
            <BootTerminal
              onSequenceComplete={handleTypingComplete}
              showAccessGranted={stage === "granted"}
            />
          </motion.div>
        )}

        {(stage === "portal" || stage === "leaving") && (
          <motion.div
            key="portal-scene"
            initial={{ opacity: 0 }}
            animate={{
              opacity: stage === "leaving" ? 0 : 1,
              scale: stage === "leaving" ? 1.6 : 1,
            }}
            transition={{ duration: stage === "leaving" ? 0.9 : 0.8, ease: "easeOut" }}
            className="relative z-10 flex flex-col items-center gap-10 text-center"
          >
            <GlowingPortal />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex flex-col items-center gap-3 px-4"
            >
              <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
                Do You Want To Know Bhojraj?
              </h1>
              <p className="font-mono text-sm text-cyan-soft/80 sm:text-base">
                You only need one click.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
            >
              <EnterButton onClick={handleEnterClick} disabled={stage === "leaving"} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <WarpFlash active={stage === "leaving"} />
    </section>
  );
}
