"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import HoloPanel from "./HoloPanel";

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
}

const SUGGESTED_QUESTIONS = [
  "What are his core technical skills?",
  "Tell me about the Journal Management System.",
  "What did he build with the Gemini API?",
  "What internships has he done?",
];

/**
 * "Ask My AI" — a chat panel where visitors can ask about Bhojraj's
 * background and get answers grounded in his real resume data via the
 * /api/chat route (Gemini-backed on the server).
 *
 * Designed to sit inside the Holographic Dashboard section, styled as
 * another HUD panel rather than a generic chat-bubble widget.
 */
export default function AskMyAI() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Hi! I'm Bhojraj's assistant. Ask me about his projects, skills, or internships.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isLoading]);

  async function sendQuestion(question: string) {
    if (!question.trim() || isLoading) return;

    setError(null);
    setMessages((prev) => [...prev, { role: "user", text: question }]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data?.error ?? "Something went wrong. Please try again.");
        return;
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.answer },
      ]);
    } catch {
      setError("Couldn't reach the AI assistant. Check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <HoloPanel className="w-full" from="bottom">
      <div className="flex flex-col gap-4">
        <div>
          <span className="block font-mono text-[11px] uppercase tracking-[0.25em] text-violet/70">
            <span aria-hidden="true">{"//"}</span> resume ai assistant
          </span>
          <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
            Ask My AI
          </h3>
        </div>

        {/* Message log */}
        <div
          ref={scrollRef}
          className="flex max-h-72 flex-col gap-3 overflow-y-auto rounded-lg border border-white/5 bg-black/20 p-4"
        >
          <AnimatePresence initial={false}>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <p
                  className={`max-w-[85%] rounded-lg px-3 py-2 font-mono text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-cyan/15 text-cyan-soft"
                      : "bg-violet/10 text-white/85"
                  }`}
                >
                  {msg.text}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>

          {isLoading && (
            <div className="flex justify-start">
              <span className="rounded-lg bg-violet/10 px-3 py-2 font-mono text-sm text-white/50">
                <TypingDots />
              </span>
            </div>
          )}
        </div>

        {error && (
          <p className="font-mono text-xs text-red-400/90" role="alert">
            {error}
          </p>
        )}

        {/* Suggested questions */}
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => sendQuestion(q)}
              disabled={isLoading}
              className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 font-mono text-[11px] text-white/60 transition-colors duration-200 hover:border-cyan/40 hover:text-cyan-soft disabled:opacity-40 sm:text-xs"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input row */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendQuestion(input);
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about his projects, skills, or experience..."
            disabled={isLoading}
            maxLength={500}
            className="flex-1 rounded-lg border border-white/10 bg-black/30 px-3 py-2 font-mono text-sm text-white placeholder:text-white/30 focus:border-cyan/40 focus:outline-none disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="rounded-lg border border-cyan/30 bg-cyan/10 px-4 py-2 font-mono text-sm text-cyan-soft transition-colors duration-200 hover:border-cyan/50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Send
          </button>
        </form>
      </div>
    </HoloPanel>
  );
}

function TypingDots() {
  return (
    <span className="inline-flex gap-1">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="inline-block h-1.5 w-1.5 rounded-full bg-white/50"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </span>
  );
}
