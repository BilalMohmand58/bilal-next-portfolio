import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { workExperiences, education } from "./work-experience-data";
import { JsonLd } from "../components/json-ld";
import { profilePageSchema } from "../lib/structured-data";

export const metadata: Metadata = {
  title: "Experience",
  description: "Work experience and education — Bilal Ahmad, Software Engineer.",
  alternates: {
    canonical: "/works",
  },
};

export default function Works() {
  return (
    <section className="pb-8">
      <JsonLd data={profilePageSchema()} />
      <header className="mb-12">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink mb-3">
          Experience
        </h1>
        <p className="text-muted max-w-2xl leading-relaxed">
          Full-stack delivery across fintech, AI products, SaaS, and client web
          platforms.
        </p>
      </header>

      <ol className="relative border-l border-line ml-2 space-y-10">
        {workExperiences.map((work) => (
          <li key={work.company} className="pl-8 relative">
            <span className="absolute left-[-5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-paper" />
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="font-display text-xl font-semibold text-ink">
                {work.title}
              </h2>
              {work.url ? (
                <a
                  href={work.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-accent hover:underline underline-offset-4"
                >
                  {work.company}
                  <ArrowUpRight size={12} />
                </a>
              ) : (
                <span className="text-sm text-muted">{work.company}</span>
              )}
            </div>
            <p className="text-xs text-muted mt-1 uppercase tracking-wide">
              {work.startYear}
              {work.endYear ? ` – ${work.endYear}` : ""} · {work.location}
            </p>
            <p className="text-sm text-muted mt-3 leading-relaxed">
              {work.description}
            </p>
            {work.award && (
              <p className="text-sm font-medium text-accent mt-2">
                {work.award}
              </p>
            )}
            {work.highlights && work.highlights.length > 0 && (
              <ul className="mt-4 space-y-2">
                {work.highlights.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-ink/85 pl-3 border-l-2 border-accent/35 leading-relaxed"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>

      <div className="mt-16 pt-10 border-t border-line">
        <h2 className="font-display text-xl font-semibold text-ink mb-3">
          Education
        </h2>
        <p className="font-display text-lg text-ink">{education.degree}</p>
        <p className="text-xs text-muted mt-1 uppercase tracking-wide">
          {education.year}
        </p>
        <p className="text-sm text-muted mt-3 leading-relaxed max-w-xl">
          {education.school}
        </p>
      </div>

      <div className="mt-10">
        <h2 className="font-display text-xl font-semibold text-ink mb-3">
          Languages
        </h2>
        <p className="text-sm text-muted">English (C1, IELTS) and Urdu</p>
      </div>

      <p className="mt-10 text-sm text-muted">
        Prefer a PDF?{" "}
        <Link
          href="/Bilal-CV.pdf"
          className="text-accent hover:underline underline-offset-4"
          download
        >
          Download CV
        </Link>
      </p>
    </section>
  );
}
