"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useTypewriter } from "@/hooks/useTypewriter";

const BOOT_LINES = [
  "> Initializing...",
  "> Loading Skills...",
  "> Loading Projects...",
  "> Loading Dreams...",
];

interface BootTerminalProps {
  /** Called once typing has fully finished, including the ACCESS GRANTED beat */
  onSequenceComplete: () => void;
  /** Whether to show the ACCESS GRANTED line + collapse animation yet */
  showAccessGranted: boolean;
}

/**
 * Terminal-style window that types out the boot sequence character by
 * character, then reveals "ACCESS GRANTED" once typing finishes.
 */
export default function BootTerminal({
  onSequenceComplete,
  showAccessGranted,
}: BootTerminalProps) {
  const { displayedLines, isDone } = useTypewriter({
    lines: BOOT_LINES,
    speed: 28,
    lineDelay: 320,
    startDelay: 400,
    onComplete: onSequenceComplete,
  });

  return (
    <motion.div
      className="w-[min(90vw,560px)] rounded-lg border border-cyan/20 bg-void-soft/70 backdrop-blur-sm shadow-[0_0_40px_-10px_rgba(34,211,238,0.35)]"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Terminal title bar */}
      <div className="flex items-center gap-2 border-b border-cyan/10 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
        <span className="ml-2 font-mono text-[11px] tracking-wide text-cyan/50">
          bhojraj@journey:~
        </span>
      </div>

      {/* Terminal body */}
      <div className="px-5 py-6 font-mono text-sm sm:text-base">
        {displayedLines.map((line, i) => (
          <div key={i} className="min-h-[1.6em] text-cyan-soft">
            {line}
            {!isDone && i === displayedLines.length - 1 && (
              <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[1px] animate-pulse bg-cyan-soft" />
            )}
          </div>
        ))}

        <AnimatePresence>
          {showAccessGranted && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mt-4 flex items-center gap-2 text-base font-bold tracking-[0.2em] text-violet sm:text-lg"
            >
              <motion.span
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 1.4, repeat: Infinity }}
                className="inline-block h-2 w-2 rounded-full bg-violet shadow-[0_0_12px_2px_rgba(139,92,246,0.8)]"
              />
              ACCESS GRANTED
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
