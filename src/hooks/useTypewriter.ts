"use client";

import { useEffect, useRef, useState } from "react";

interface UseTypewriterOptions {
  /** Lines to type out, one after another */
  lines: string[];
  /** Milliseconds per character */
  speed?: number;
  /** Pause after each completed line, in milliseconds */
  lineDelay?: number;
  /** Delay before the sequence starts */
  startDelay?: number;
  /** Called once every line has finished typing */
  onComplete?: () => void;
}

interface UseTypewriterReturn {
  /** Lines that are fully or partially typed so far */
  displayedLines: string[];
  /** Whether the whole sequence has finished */
  isDone: boolean;
}

/**
 * Types out an array of strings line-by-line, character-by-character.
 * Used to drive the boot-sequence terminal on the landing page.
 */
export function useTypewriter({
  lines,
  speed = 35,
  lineDelay = 350,
  startDelay = 300,
  onComplete,
}: UseTypewriterOptions): UseTypewriterReturn {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [isDone, setIsDone] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    let lineIndex = 0;
    let charIndex = 0;
    let cancelled = false;
    const timeouts: ReturnType<typeof setTimeout>[] = [];

    function typeNextChar() {
      if (cancelled) return;

      const currentLine = lines[lineIndex];

      setDisplayedLines((prev) => {
        const next = [...prev];
        next[lineIndex] = currentLine.slice(0, charIndex + 1);
        return next;
      });

      charIndex++;

      if (charIndex < currentLine.length) {
        timeouts.push(setTimeout(typeNextChar, speed));
      } else {
        lineIndex++;
        charIndex = 0;

        if (lineIndex < lines.length) {
          timeouts.push(setTimeout(typeNextChar, lineDelay));
        } else {
          setIsDone(true);
          onCompleteRef.current?.();
        }
      }
    }

    const initialTimeout = setTimeout(typeNextChar, startDelay);
    timeouts.push(initialTimeout);

    return () => {
      cancelled = true;
      timeouts.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { displayedLines, isDone };
}
