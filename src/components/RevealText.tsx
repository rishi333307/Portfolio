"use client";

import { motion } from "framer-motion";

interface RevealTextProps {
  children: string;
  className?: string;
  /** Delay before the reveal starts, in seconds */
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

/**
 * Mask-reveal headline animation — the text rises up from behind a
 * clipping mask rather than simply fading in. This is one of the most
 * recognizable Awwwards-style headline treatments; it reads as far more
 * deliberate/expensive than a plain opacity fade, for very little extra
 * code.
 *
 * Splits on whitespace so multi-word headlines reveal word-by-word with
 * a slight stagger, rather than the whole line moving as one block.
 */
export default function RevealText({
  children,
  className = "",
  delay = 0,
  as = "span",
}: RevealTextProps) {
  const words = children.split(" ");
  const Tag = as;

  return (
    <Tag className={className}>
      <span className="inline-block overflow-hidden align-bottom">
        <span className="inline-flex flex-wrap">
          {words.map((word, i) => (
            <span key={i} className="overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{
                  duration: 0.7,
                  delay: delay + i * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
              >
                {word}
                {i < words.length - 1 ? "\u00A0" : ""}
              </motion.span>
            </span>
          ))}
        </span>
      </span>
    </Tag>
  );
}
