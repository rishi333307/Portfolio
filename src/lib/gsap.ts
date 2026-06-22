"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register plugins exactly once, and only in the browser. Importing this
// module is safe on the server (Next.js App Router renders it there too)
// because the registration is gated behind a `typeof window` check.
// `gsap.registerPlugin` is idempotent, so calling it more than once with
// the same plugin is safe and does not need an extra "already registered"
// guard (which also avoids relying on the untyped `gsap.core` internals).
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };
