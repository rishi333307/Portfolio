import { INTERNSHIPS } from "@/data/experience";
import { PROJECTS, SKILL_GROUPS, EXPERIENCE_HIGHLIGHTS } from "@/data/dashboard";
import PrintButton from "./PrintButton";

/**
 * A dedicated, print-optimized resume page.
 *
 * This is the page the "Export PDF Resume" button links to. The
 * "Download as PDF" button captures the "#resume-content" section
 * and saves it directly as a .pdf file via html2pdf.js — no browser
 * print dialog involved. The styles below keep this page clean,
 * black-on-white, and free of the dark theme/animation used on the
 * rest of the site.
 */
export default function ResumePage() {
  return (
    <main className="resume-print mx-auto max-w-3xl px-6 py-10 text-slate-900 sm:px-10">
      {/* Print trigger — hidden automatically when actually printing */}
      <div className="no-print mb-8 flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-4">
        <p className="text-sm text-slate-600">
          Click the button to download this resume as a PDF file.
        </p>
        <PrintButton />
      </div>

      <div id="resume-content">
      <header className="mb-8 border-b border-slate-300 pb-6">
        <h1 className="text-3xl font-bold tracking-tight">
          Bhojraj Singh Shekhawat
        </h1>
        <p className="mt-1 text-base text-slate-600">
          Aspiring Java Developer
        </p>
        <p className="mt-3 text-sm text-slate-500">
          Jaipur, Rajasthan, India
        </p>
      </header>

      <Section title="Profile">
        <p className="text-sm leading-relaxed text-slate-700">
          Aspiring Java Developer focused on building scalable backend
          systems with Spring Boot, REST APIs, and both SQL and NoSQL
          databases. Comfortable across the full backend lifecycle —
          authentication, API design, testing, and documentation.
        </p>
      </Section>

      <Section title="Technical Skills">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div key={group.id}>
              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {group.label}
              </h3>
              <p className="mt-1 text-sm text-slate-700">
                {group.skills.join(", ")}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Projects">
        <div className="flex flex-col gap-5">
          {[...INTERNSHIPS].map((item) => (
            <div key={item.id}>
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-sm font-semibold text-slate-900">
                  {item.role}
                </h3>
                <span className="text-xs text-slate-500">{item.duration}</span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                {item.technologies.join(" · ")}
              </p>
              <ul className="mt-2 list-disc pl-5 text-sm text-slate-700">
                {[...item.responsibilities, ...item.learnings].map((line) => (
                  <li key={line} className="mb-0.5">
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Internships">
        <div className="flex flex-col gap-3">
          {EXPERIENCE_HIGHLIGHTS.map((exp) => (
            <div key={exp.id}>
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-sm font-semibold text-slate-900">
                  {exp.role} — {exp.company}
                </h3>
                <span className="text-xs text-slate-500">{exp.duration}</span>
              </div>
              <p className="mt-1 text-sm text-slate-700">{exp.highlight}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Other Projects">
        <ul className="list-disc pl-5 text-sm text-slate-700">
          {PROJECTS.filter((p) => p.id === "project-03").map((p) => (
            <li key={p.id}>
              {p.name} — {p.summary}
            </li>
          ))}
        </ul>
      </Section>

      <footer className="mt-10 border-t border-slate-300 pt-4 text-xs text-slate-400">
        Generated from journeyofbhojraj.vercel.app
      </footer>
      </div>

      {/* Print-only stylesheet: strips dark theme, hides interactive
          chrome, forces clean black-on-white output */}
      <style>{`
        .resume-print {
          background: #ffffff;
          min-height: 100vh;
        }
        @media print {
          .no-print {
            display: none !important;
          }
          .resume-print {
            padding: 0;
            max-width: 100%;
          }
          @page {
            margin: 18mm;
          }
        }
      `}</style>
    </main>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-7">
      <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-800">
        {title}
      </h2>
      {children}
    </section>
  );
}
