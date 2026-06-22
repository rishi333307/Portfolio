/**
 * Real content for Phase 3 — Professional Experience, sourced from the
 * resume. This timeline shows the two real projects (Bhojraj has built
 * exactly two — no extra placeholder entries), since they carry the
 * richest detail (tech stack + concrete bullet points) and fit this
 * card's shape far better than the one-line internship entries do.
 */
export interface Internship {
  id: string;
  company: string;
  role: string;
  duration: string;
  technologies: string[];
  responsibilities: string[];
  learnings: string[];
}

export const INTERNSHIPS: Internship[] = [
  {
    id: "project-journal-management-system",
    company: "Personal Project",
    role: "Journal Management System",
    duration: "Spring Boot · MongoDB Atlas",
    technologies: [
      "Java",
      "Spring Boot",
      "MongoDB",
      "REST APIs",
      "JWT",
      "OAuth2",
      "Swagger",
      "Maven",
      "Postman",
    ],
    responsibilities: [
      "Developed a secure Journal Management System using Spring Boot and MongoDB Atlas.",
      "Implemented authentication and authorization using Spring Security, JWT, and Google OAuth2 login.",
      "Built RESTful APIs for journal and user management with full CRUD operations.",
    ],
    learnings: [
      "Documented and tested every API with Swagger/OpenAPI and Postman.",
      "Added exception handling and logging to improve reliability and maintainability.",
    ],
  },
  {
    id: "project-ai-research-assistant",
    company: "Personal Project",
    role: "AI Research Assistant",
    duration: "Spring Boot · Gemini API",
    technologies: [
      "Java",
      "Spring Boot",
      "Open AI / Gemini API",
      "REST APIs",
      "HTML",
      "CSS",
      "JavaScript",
      "Chrome Extension",
    ],
    responsibilities: [
      "Developed an AI-powered Research Assistant using Spring Boot and the Gemini API.",
      "Built REST APIs for text summarization and content analysis.",
    ],
    learnings: [
      "Developed a Chrome Extension for AI-based content processing and note-taking.",
      "Integrated frontend, backend, and the Chrome Storage API for a seamless user experience.",
    ],
  },
];

export const WHAT_I_LEARNED_BADGES = [
  "Core Java",
  "OOPs",
  "Spring Boot",
  "REST APIs",
  "Hibernate",
  "JPA",
  "MySQL",
  "MongoDB",
  "JWT",
  "OAuth2",
  "JUnit 5",
  "Mockito",
  "Git & GitHub",
  "Maven",
  "Postman",
  "Swagger",
];
