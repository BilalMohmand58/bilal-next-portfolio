import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Download, ArrowUpRight, Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { metaData, skills, socialLinks } from "./config";
import { featuredProjects } from "./projects/project-data";
import { workExperiences, education } from "./works/work-experience-data";
import { ProjectPreview } from "./components/project-preview";
import { JsonLd } from "./components/json-ld";
import { homePageSchema } from "./lib/structured-data";

export const metadata: Metadata = {
  title: {
    absolute: metaData.title,
  },
  description: metaData.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: metaData.title,
    description: metaData.description,
    url: metaData.baseUrl,
    images: [
      {
        url: metaData.ogImage,
        width: 1200,
        height: 630,
        alt: metaData.title,
      },
    ],
  },
};

export default function Page() {
  const latestRole = workExperiences[0];

  return (
    <div className="space-y-14 md:space-y-16">
      <JsonLd data={homePageSchema()} />
      <section className="grid md:grid-cols-[1.15fr_0.85fr] gap-8 md:gap-12 items-center pt-2">
        <div className="order-2 md:order-1">
          <p className="animate-fade-up text-sm uppercase tracking-[0.2em] text-accent font-medium mb-3">
            Software Engineer · Islamabad
          </p>
          <h1 className="animate-fade-up stagger-1 font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-ink leading-[0.95] mb-4">
            {metaData.name}
          </h1>
          <p className="animate-fade-up stagger-2 font-display text-lg sm:text-xl text-ink/90 text-balance mb-3 leading-snug">
            Full-stack engineer for fintech, AI products, and production web
            apps.
          </p>
          <p className="animate-fade-up stagger-3 text-muted text-sm sm:text-base max-w-xl leading-relaxed mb-6">
            Building secure payment flows, multi-tenant CRM systems, and
            responsive product UIs with React, Next.js, and Node.js — end to
            end.
          </p>
          <div className="animate-fade-up stagger-4 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-accent text-white dark:text-paper px-5 py-2.5 text-sm font-medium hover:opacity-90 transition-opacity"
            >
              View work
              <ArrowUpRight size={16} />
            </Link>
            <a
              href="/Bilal-CV.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors"
            >
              Download CV
              <Download size={14} />
            </a>
            <a
              href={socialLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors"
            >
              <FaWhatsapp size={16} />
              WhatsApp
            </a>
            <a
              href={socialLinks.email}
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors px-2"
            >
              <Mail size={14} />
              Email
            </a>
          </div>
        </div>

        <div className="order-1 md:order-2 animate-fade-in flex justify-center md:justify-end">
          <div className="relative">
            <div
              className="absolute -inset-3 rounded-full opacity-60 blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, var(--accent-soft), transparent 70%)",
              }}
            />
            <Image
              src="/profile.png"
              alt="Bilal Ahmad"
              className="relative rounded-full ring-1 ring-line object-cover"
              width={220}
              height={220}
              priority
              sizes="220px"
            />
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-end justify-between gap-4 mb-5 border-b border-line pb-3">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
              Featured work
            </h2>
            <p className="text-muted text-sm mt-1">
              Live production products — fintech, AI CRM, HR, and gaming.
            </p>
          </div>
          <Link
            href="/projects"
            className="hidden sm:inline-flex items-center gap-1 text-sm text-accent hover:underline underline-offset-4 shrink-0"
          >
            All projects
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <ul className="divide-y divide-line">
          {featuredProjects.map((project, index) => (
            <li
              key={project.title}
              className={[
                "group py-5 animate-fade-up",
                index === 0 && "stagger-1",
                index === 1 && "stagger-2",
                index === 2 && "stagger-3",
                index >= 3 && "stagger-4",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="grid sm:grid-cols-[200px_1fr_auto] gap-4 sm:gap-6 items-center"
              >
                <ProjectPreview
                  image={project.image}
                  url={project.liveUrl}
                  title={project.title}
                  accent={project.accent}
                  className="w-full"
                />
                <div>
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <h3 className="font-display text-lg font-semibold text-ink group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-xs text-muted">{project.year}</span>
                  </div>
                  <p className="text-sm text-muted mt-2 leading-relaxed max-w-2xl">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs text-muted border border-line px-2 py-0.5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-sm text-accent opacity-80 group-hover:opacity-100 transition-opacity">
                  Live
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink mb-2">
          Stack
        </h2>
        <p className="text-muted text-sm mb-4">
          Tools I use to ship secure, scalable products.
        </p>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="text-sm text-ink border border-line px-3 py-1.5 hover:border-accent hover:text-accent transition-colors"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-8 md:gap-12">
        <div>
          <div className="flex items-end justify-between mb-4 border-b border-line pb-3">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
              Experience
            </h2>
            <Link
              href="/works"
              className="text-sm text-accent hover:underline underline-offset-4"
            >
              Full timeline
            </Link>
          </div>
          <p className="font-display text-lg font-medium text-ink">
            {latestRole.title}
          </p>
          <p className="text-sm text-muted mt-1">
            {latestRole.company} · {latestRole.startYear}
            {latestRole.endYear ? ` – ${latestRole.endYear}` : ""}
          </p>
          <p className="text-sm text-muted mt-3 leading-relaxed">
            {latestRole.description}
          </p>
          {latestRole.highlights && (
            <ul className="mt-4 space-y-2">
              {latestRole.highlights.slice(0, 3).map((item) => (
                <li
                  key={item}
                  className="text-sm text-ink/80 pl-3 border-l-2 border-accent/40"
                >
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink mb-4 border-b border-line pb-3">
            Education
          </h2>
          <p className="font-display text-lg font-medium text-ink">
            {education.degree}
          </p>
          <p className="text-sm text-muted mt-1">{education.year}</p>
          <p className="text-sm text-muted mt-3 leading-relaxed">
            {education.school}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={socialLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-accent hover:underline underline-offset-4"
            >
              WhatsApp
            </a>
            <span className="text-line">·</span>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-accent hover:underline underline-offset-4"
            >
              LinkedIn
            </a>
            <span className="text-line">·</span>
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-accent hover:underline underline-offset-4"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
