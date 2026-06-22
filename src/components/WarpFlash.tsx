"use client";

import { motion, AnimatePresence } from "framer-motion";

interface WarpFlashProps {
  active: boolean;
}

/**
 * A brief full-screen light flash that sells the "stepping through the
 * portal" moment. Rendered with fixed positioning so it sits above
 * both the landing hero and the section it's transitioning into.
 */
export default function WarpFlash({ active }: WarpFlashProps) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, times: [0, 0.45, 1], ease: "easeInOut" }}
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.9) 0%, rgba(139,92,246,0.6) 35%, rgba(2,6,23,1) 80%)",
          }}
        />
      )}
    </AnimatePresence>
  );
}
