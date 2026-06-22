"use client";

import LandingHero from "@/components/LandingHero";
import AboutMe from "@/components/AboutMe";
import MyJourney from "@/components/MyJourney";
import AboutToExperienceTransition from "@/components/AboutToExperienceTransition";
import ProfessionalExperience from "@/components/ProfessionalExperience";
import HolographicDashboard from "@/components/HolographicDashboard";
import FutureGoals from "@/components/FutureGoals";
import ContactSection from "@/components/ContactSection";
import ChapterNav from "@/components/ChapterNav";
import SoundManager from "@/components/SoundManager";
import GrainOverlay from "@/components/GrainOverlay";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import AuroraMesh from "@/components/AuroraMesh";
import PerspectiveGrid from "@/components/PerspectiveGrid";
import ConstellationNetwork from "@/components/ConstellationNetwork";
import Spotlight from "@/components/Spotlight";
import BlendCursor from "@/components/BlendCursor";
import TickScrollRails from "@/components/TickScrollRails";
import ResumeLink from "@/components/ResumeLink";

export default function Home() {
  function handleEnter() {
    const aboutSection = document.getElementById("about");
    aboutSection?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <SmoothScrollProvider>
      {/*
        Global visual stack, bottom to top:
          Layer 1 → Aurora Mesh Gradient
          Layer 2 → Perspective Grid
          Layer 3 → Constellation Network
          Layer 4 → Spotlight
          Layer 5 → Content (rendered below, inside <main>)
          Layer 6 → Blend Cursor
          Layer 7 → Tick Scroll Rails
        Each layer is its own component so any one of them can be
        swapped or removed without touching the others.
      */}
      <AuroraMesh />
      <PerspectiveGrid />
      <ConstellationNetwork />
      <Spotlight />

      {/* Existing chrome — chapter nav + sound toggle + grain texture */}
      <ChapterNav />
      <SoundManager />
      <GrainOverlay />
      <ResumeLink />

      {/* Layer 6 + 7 sit above content */}
      <BlendCursor />
      <TickScrollRails />

      <main className="relative z-10">
        <LandingHero onEnter={handleEnter} />
        <AboutMe />
        <AboutToExperienceTransition
          cardSelector="#about .glass-card"
          aboutSectionSelector="#about"
        />
        <MyJourney />
        <ProfessionalExperience />
        {/*
          Phase 3 → Phase 4 transition (stars collapsing into a core, then
          resolving into an empty hologram outline) is already handled inside
          ProfessionalExperience via <DashboardFormation /> at its tail end.
          HolographicDashboard simply continues the scroll and fills that
          outline with live content — no reload, no cut.
        */}
        <HolographicDashboard />

        {/* Chapter 05 — My Goals */}
        <FutureGoals />

        {/* Chapter 06 — Contact & Feedback */}
        <ContactSection />
      </main>
    </SmoothScrollProvider>
  );
}
