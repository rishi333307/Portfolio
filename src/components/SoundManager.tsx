"use client";

import { useEffect, useRef, useState } from "react";
import Magnetic from "./Magnetic";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, [data-cursor="interactive"]';
const STORAGE_KEY = "journey-of-rishi:sound-enabled";

/**
 * Site-wide ambient sound system, entirely synthesized with the Web Audio
 * API (no audio files to host/bundle). Two things happen once enabled:
 *
 * 1. A very quiet, slow-breathing ambient drone loops in the background —
 *    sells the "you're inside a system" feeling the visuals already go for.
 * 2. Hovering or clicking ANY interactive element (button/link/etc.) site-
 *    wide gets a tiny UI blip, via a single delegated listener here rather
 *    than touching every existing component.
 *
 * Off by default (browsers block autoplay audio anyway, and silent-by-
 * default is just better UX) — the toggle lives bottom-left.
 */
export default function SoundManager() {
  const [enabled, setEnabled] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const droneNodesRef = useRef<{ stop: () => void } | null>(null);
  const lastHoverTargetRef = useRef<EventTarget | null>(null);

  function getContext(): AudioContext {
    if (!ctxRef.current) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      ctxRef.current = new Ctx();
    }
    return ctxRef.current;
  }

  function startDrone() {
    const ctx = getContext();
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    master.gain.linearRampToValueAtTime(0.045, ctx.currentTime + 1.2);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 480;
    filter.connect(master);

    const osc1 = ctx.createOscillator();
    osc1.type = "sine";
    osc1.frequency.value = 82.4; // E2 — low, unobtrusive
    const osc2 = ctx.createOscillator();
    osc2.type = "sine";
    osc2.frequency.value = 110.0; // A2, slight beating against osc1

    const oscGain = ctx.createGain();
    oscGain.gain.value = 1;
    osc1.connect(oscGain);
    osc2.connect(oscGain);
    oscGain.connect(filter);

    // Slow LFO breathing on the master gain for a "living" ambient feel
    const lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.018;
    lfo.connect(lfoGain);
    lfoGain.connect(master.gain);

    osc1.start();
    osc2.start();
    lfo.start();

    droneNodesRef.current = {
      stop: () => {
        const now = ctx.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(master.gain.value, now);
        master.gain.linearRampToValueAtTime(0, now + 0.6);
        setTimeout(() => {
          osc1.stop();
          osc2.stop();
          lfo.stop();
        }, 700);
      },
    };
  }

  function stopDrone() {
    droneNodesRef.current?.stop();
    droneNodesRef.current = null;
  }

  function playBlip(kind: "hover" | "click") {
    const ctx = getContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = kind === "click" ? 660 : 920;
    gain.gain.value = 0;
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    const peak = kind === "click" ? 0.05 : 0.025;
    gain.gain.linearRampToValueAtTime(peak, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + (kind === "click" ? 0.16 : 0.1));
    osc.start(now);
    osc.stop(now + 0.2);
  }

  function toggle() {
    setEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
      } catch {
        // localStorage unavailable (private browsing, etc.) — fine to skip
      }
      return next;
    });
  }

  // Restore the last preference, but never auto-start audio without a
  // user gesture — the toggle click itself is what unlocks the context.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "1") setEnabled(true);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const ctx = getContext();
    if (ctx.state === "suspended") ctx.resume();
    startDrone();
    return () => stopDrone();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    function handleHover(e: MouseEvent) {
      const target = (e.target as HTMLElement | null)?.closest(
        INTERACTIVE_SELECTOR
      );
      if (target && target !== lastHoverTargetRef.current) {
        lastHoverTargetRef.current = target;
        playBlip("hover");
      } else if (!target) {
        lastHoverTargetRef.current = null;
      }
    }

    function handleClick(e: MouseEvent) {
      const target = (e.target as HTMLElement | null)?.closest(
        INTERACTIVE_SELECTOR
      );
      if (target) playBlip("click");
    }

    window.addEventListener("mouseover", handleHover, { passive: true });
    window.addEventListener("click", handleClick, { passive: true });
    return () => {
      window.removeEventListener("mouseover", handleHover);
      window.removeEventListener("click", handleClick);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  return (
    <div className="fixed bottom-4 left-4 z-40 sm:bottom-6 sm:left-6">
      <Magnetic strength={0.35}>
        <button
          type="button"
          onClick={toggle}
          aria-pressed={enabled}
          aria-label={enabled ? "Mute ambient sound" : "Enable ambient sound"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md transition-colors duration-300 hover:border-cyan/40"
          style={
            enabled
              ? { boxShadow: "0 0 16px 2px rgba(34,211,238,0.3)" }
              : undefined
          }
        >
          <SoundIcon enabled={enabled} />
        </button>
      </Magnetic>
    </div>
  );
}

function SoundIcon({ enabled }: { enabled: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={enabled ? "text-cyan-soft" : "text-white/50"}
    >
      <path
        d="M4 9v6h4l5 4V5L8 9H4z"
        fill="currentColor"
      />
      {enabled ? (
        <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M16.5 8.5a5 5 0 0 1 0 7" className="animate-pulseGlow" />
          <path d="M19 6a8.5 8.5 0 0 1 0 12" opacity="0.6" />
        </g>
      ) : (
        <path
          d="M16 9l4 6M20 9l-4 6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}
