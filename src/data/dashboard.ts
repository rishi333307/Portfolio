/**
 * Real content for Phase 4 — Holographic Dashboard, sourced from the
 * resume. Three projects total: the two real builds plus this portfolio
 * site itself (which is also a genuine project, not a placeholder).
 */

export interface Project {
  id: string;
  name: string;
  summary: string;
  stack: string[];
  status: "live" | "in-progress" | "archived";
  link?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "project-01",
    name: "Journal Management System",
    summary:
      "Secure journal management platform with Spring Security, JWT, and Google OAuth2 login, backed by MongoDB Atlas.",
    stack: ["Java", "Spring Boot", "MongoDB", "JWT", "OAuth2", "Swagger"],
    status: "live",
  },
  {
    id: "project-02",
    name: "AI Research Assistant",
    summary:
      "AI-powered research assistant with a Chrome Extension front end, built for text summarization and content analysis via the Gemini API.",
    stack: ["Java", "Spring Boot", "Gemini API", "JavaScript", "Chrome Extension"],
    status: "live",
  },
  {
    id: "project-03",
    name: "Journey of Bhojraj",
    summary:
      "This cinematic portfolio itself — a continuous scroll-driven story built phase by phase.",
    stack: ["Next.js", "TypeScript", "GSAP", "Framer Motion"],
    status: "live",
  },
];

export interface SkillGroup {
  id: string;
  label: string;
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    skills: ["Core Java", "OOPs", "Collections", "Multithreading"],
  },
  {
    id: "backend",
    label: "Backend",
    skills: ["Spring Boot", "REST APIs", "JDBC", "Hibernate", "JPA"],
  },
  {
    id: "data",
    label: "Data",
    skills: ["MySQL", "MongoDB"],
  },
  {
    id: "testing",
    label: "Testing",
    skills: ["JUnit 5", "Mockito"],
  },
  {
    id: "tooling",
    label: "Tooling",
    skills: ["Git", "GitHub", "Maven", "Postman", "Swagger", "IntelliJ IDEA"],
  },
  {
    id: "frontend",
    label: "Frontend",
    skills: ["HTML", "CSS", "JavaScript"],
  },
];

export interface ExperienceHighlight {
  id: string;
  company: string;
  role: string;
  duration: string;
  highlight: string;
}

export const EXPERIENCE_HIGHLIGHTS: ExperienceHighlight[] = [
  {
    id: "highlight-01",
    company: "Learn & Built Pvt. Ltd., Jaipur",
    role: "Core Java Intern",
    duration: "July 2023",
    highlight:
      "Strengthened core Java fundamentals — OOPs, collections, and exception handling — in a hands-on internship.",
  },
  {
    id: "highlight-02",
    company: "Grras Solutions Pvt. Ltd.",
    role: "Java Full Stack Intern",
    duration: "August 2025",
    highlight:
      "Worked across the full stack, pairing Java/Spring Boot backend work with frontend integration.",
  },
];
