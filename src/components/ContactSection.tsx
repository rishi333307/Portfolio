"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import ParticleField from "./ParticleField";
import RevealText from "./RevealText";
import Magnetic from "./Magnetic";

/* ─── Social / contact data ─────────────────────────────────────────── */
const CONTACT_LINKS = [
  {
    id: "email",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5H4.5a2.25 2.25 0 00-2.25 2.25m19.5 0l-9.75 6.75L2.25 6.75" />
      </svg>
    ),
    label: "Email",
    value: "bhojraj333307@gmail.com",
    href: "mailto:bhojraj333307@gmail.com",
    copyable: true,
    color: "#22D3EE",
  },
  {
    id: "linkedin",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    label: "LinkedIn",
    value: "bhojraj-shekhawat",
    href: "https://www.linkedin.com/in/bhojraj-shekhawat-798a31288/",
    copyable: false,
    color: "#0A66C2",
  },
  {
    id: "github",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
    label: "GitHub",
    value: "rishi333307",
    href: "https://github.com/rishi333307",
    copyable: false,
    color: "#F0F6FC",
  },
];

/* ─── Single contact link card ───────────────────────────────────────── */
function ContactCard({
  item,
  index,
}: {
  item: (typeof CONTACT_LINKS)[0];
  index: number;
}) {
  const [copied, setCopied] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), { stiffness: 150, damping: 20 });
  const glowX = useTransform(mouseX, [-0.5, 0.5], ["20%", "80%"]);
  const glowY = useTransform(mouseY, [-0.5, 0.5], ["20%", "80%"]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    setHovering(false);
    mouseX.set(0);
    mouseY.set(0);
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(item.value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: "easeOut" }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          backgroundColor: "rgba(15,23,42,0.50)",
          boxShadow: hovering
            ? `0 20px 50px -12px rgba(2,6,23,0.7), 0 0 0 1px ${item.color}25, 0 0 28px -4px ${item.color}30`
            : "0 8px 30px -10px rgba(2,6,23,0.5), 0 0 0 1px rgba(255,255,255,0.04)",
        }}
        className="relative overflow-hidden rounded-2xl border border-white/8 p-5 backdrop-blur-xl transition-[box-shadow,border-color] duration-500 hover:border-white/15 sm:p-6"
      >
        {/* Cursor glow */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: hovering ? 1 : 0,
            background: `radial-gradient(circle at ${glowX} ${glowY}, ${item.color}15 0%, transparent 60%)`,
            transition: "opacity 0.3s",
          }}
        />

        <div style={{ transform: "translateZ(16px)" }} className="flex items-center gap-4">
          {/* Icon */}
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border"
            style={{
              color: item.color,
              borderColor: item.color + "30",
              backgroundColor: item.color + "10",
            }}
          >
            {item.icon}
          </div>

          {/* Label + value */}
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
              {item.label}
            </p>
            <p className="mt-0.5 truncate font-mono text-sm text-white/80">
              {item.value}
            </p>
          </div>

          {/* Action button */}
          <Magnetic strength={0.3}>
            {item.copyable ? (
              <button
                type="button"
                onClick={handleCopy}
                className="shrink-0 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-white/60 transition-all duration-200 hover:border-white/20 hover:text-white"
              >
                {copied ? "✓ Copied" : "Copy"}
              </button>
            ) : (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-white/60 transition-all duration-200 hover:border-white/20 hover:text-white"
              >
                Visit ↗
              </a>
            )}
          </Magnetic>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Feedback form ──────────────────────────────────────────────────── */
function FeedbackForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setStatus("sending");

    try {
      const res = await fetch("https://formspree.io/f/xkolwzjz", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, message }),
      });

      if (res.ok) {
        setStatus("success");
        setName("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
      className="relative overflow-hidden rounded-2xl border border-white/8 bg-[rgba(15,23,42,0.50)] p-6 backdrop-blur-xl sm:p-8"
    >
      {/* Subtle pink glow top-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, #f472b6 0%, transparent 70%)", filter: "blur(30px)" }}
      />

      <div className="relative z-10 flex flex-col gap-6">
        {/* Heading */}
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-rose-400/70">
            <span aria-hidden="true">{"//"}</span> leave a message
          </span>
          <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
            Send Feedback
          </h3>
          <p className="font-mono text-xs text-white/40">
            I read every message and reply as soon as I can.
          </p>
        </div>

        {status === "success" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/5 py-10 text-center"
          >
            <span className="text-4xl">🎉</span>
            <p className="font-display text-lg font-bold text-emerald-400">Message Sent!</p>
            <p className="font-mono text-sm text-white/50">
              Thanks for reaching out. I&apos;ll get back to you soon.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-2 font-mono text-xs uppercase tracking-[0.15em] text-white/40 underline underline-offset-4 hover:text-white/70"
            >
              Send another
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Name */}
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                Your Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Bhojraj..."
                required
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-mono text-sm text-white placeholder-white/20 outline-none transition-all duration-200 focus:border-rose-400/40 focus:bg-white/8 focus:ring-1 focus:ring-rose-400/20"
              />
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                Message
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Your thoughts, feedback, or just a hello..."
                required
                rows={4}
                className="resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-mono text-sm text-white placeholder-white/20 outline-none transition-all duration-200 focus:border-rose-400/40 focus:bg-white/8 focus:ring-1 focus:ring-rose-400/20"
              />
            </div>

            {status === "error" && (
              <p className="font-mono text-xs text-rose-400">
                Something went wrong. Please try again.
              </p>
            )}

            {/* Submit */}
            <Magnetic strength={0.2}>
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full rounded-xl border border-rose-400/30 bg-rose-400/10 py-3 font-mono text-sm uppercase tracking-[0.15em] text-rose-300 transition-all duration-300 hover:border-rose-400/60 hover:bg-rose-400/20 hover:text-rose-200 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {status === "sending" ? "Sending…" : "Send Message ↗"}
              </button>
            </Magnetic>
          </form>
        )}
      </div>
    </motion.div>
  );
}

/* ─── Footer ─────────────────────────────────────────────────────────── */
function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
      className="relative z-10 mt-20 w-full border-t border-white/5 px-4 py-10"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 text-center">
        {/* Name */}
        <p className="font-display text-base font-bold tracking-tight text-white/80">
          Bhojraj Singh Shekhawat
        </p>

        {/* Social icons */}
        <div className="flex items-center gap-5">
          <Magnetic strength={0.3}>
            <a
              href="https://www.linkedin.com/in/bhojraj-shekhawat-798a31288/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/40 transition-all duration-200 hover:border-white/25 hover:text-white/80"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </Magnetic>

          <Magnetic strength={0.3}>
            <a
              href="https://github.com/rishi333307"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/40 transition-all duration-200 hover:border-white/25 hover:text-white/80"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
          </Magnetic>

          <Magnetic strength={0.3}>
            <a
              href="mailto:bhojraj333307@gmail.com"
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/40 transition-all duration-200 hover:border-white/25 hover:text-white/80"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-4 w-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5H4.5a2.25 2.25 0 00-2.25 2.25m19.5 0l-9.75 6.75L2.25 6.75" />
              </svg>
            </a>
          </Magnetic>
        </div>

        {/* Divider */}
        <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Copyright */}
        <div className="flex flex-col items-center gap-1">
          <p className="font-mono text-xs text-white/25">
            © 2025 Bhojraj Singh Shekhawat. All rights reserved.
          </p>
          <p className="font-mono text-xs text-white/20">
            Built with Next.js &amp; passion ✦
          </p>
        </div>
      </div>
    </motion.footer>
  );
}

/* ─── Main export ────────────────────────────────────────────────────── */
export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative flex w-full flex-col items-center overflow-hidden px-4 pb-0 pt-24 sm:pt-32"
    >
      {/* Background — rose/pink top, cyan undertone bottom */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 45% at 50% 0%, rgba(244,114,182,0.16) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 50% 100%, rgba(34,211,238,0.10) 0%, transparent 60%)",
        }}
      />

      {/* Particle field — rose + cyan */}
      <ParticleField
        count={40}
        palette={["#f472b6", "#22D3EE", "#fb7185", "#5EEAD4"]}
      />

      {/* Grid — rose tinted */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(244,114,182,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(244,114,182,0.6) 1px, transparent 1px)",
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
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-rose-400/70">
            <span aria-hidden="true">{"//"}</span> chapter 06
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            <RevealText as="span">Let&apos;s Connect</RevealText>
          </h2>
          <p className="max-w-xl px-2 font-mono text-sm text-white/60 sm:text-base">
            Have something to say? I&apos;d love to hear from you.
          </p>
        </motion.div>

        {/* Two-column layout — contact links + feedback form */}
        <div className="grid w-full gap-6 lg:grid-cols-2">

          {/* Left — contact links */}
          <div className="flex flex-col gap-4">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/30"
            >
              <span aria-hidden="true">{"//"}</span> find me here
            </motion.p>
            {CONTACT_LINKS.map((item, i) => (
              <ContactCard key={item.id} item={item} index={i} />
            ))}
          </div>

          {/* Right — feedback form */}
          <div className="flex flex-col gap-4">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/30"
            >
              <span aria-hidden="true">{"//"}</span> drop a message
            </motion.p>
            <FeedbackForm />
          </div>

        </div>
      </div>

      {/* Footer */}
      <Footer />
    </section>
  );
}
