import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import {
  productProjects,
  websiteProjects,
  projects,
  type Project,
} from "./project-data";
import { ProjectPreview } from "../components/project-preview";
import { JsonLd } from "../components/json-ld";
import { projectsItemListSchema } from "../lib/structured-data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Production products and client websites by Bilal Ahmad — fintech, AI CRM, HRMS, and more.",
  alternates: {
    canonical: "/projects",
  },
};

function ProjectRow({ project }: { project: Project }) {
  const link = project.liveUrl || project.githubUrl;
  const content = (
    <>
      <ProjectPreview
        image={project.image}
        url={project.liveUrl}
        title={project.title}
        accent={project.accent}
        className="w-full sm:w-[200px] shrink-0"
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-3 flex-wrap">
          <h3 className="font-display text-lg font-semibold text-ink group-hover:text-accent transition-colors">
            {project.title}
          </h3>
          <span className="text-xs text-muted">{project.year}</span>
        </div>
        <p className="text-sm text-muted mt-2 leading-relaxed">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mt-3">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs text-muted border border-line px-2 py-0.5"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-3 shrink-0 pt-1">
        {project.githubUrl && (
          <span className="text-muted group-hover:text-ink transition-colors">
            <FaGithub className="text-lg" />
          </span>
        )}
        {project.liveUrl && (
          <span className="inline-flex items-center gap-1 text-sm text-accent">
            Live
            <ArrowUpRight size={14} />
          </span>
        )}
      </div>
    </>
  );

  if (!link) {
    return (
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 py-5 border-b border-line last:border-none items-center">
        {content}
      </div>
    );
  }

  return (
    <Link
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col sm:flex-row gap-4 sm:gap-6 py-5 border-b border-line last:border-none items-center"
    >
      {content}
    </Link>
  );
}

export default function Projects() {
  return (
    <section className="pb-4">
      <JsonLd data={projectsItemListSchema(projects)} />
      <header className="mb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink mb-2">
          Projects
        </h1>
        <p className="text-muted max-w-2xl leading-relaxed text-sm sm:text-base">
          Production systems I&apos;ve built and shipped — plus selected client
          websites. Every live link opens the real product.
        </p>
      </header>

      <div className="mb-12">
        <h2 className="font-display text-xl font-semibold text-ink mb-1">
          Products
        </h2>
        <p className="text-sm text-muted mb-3">
          Fintech, AI, HR, and gaming platforms.
        </p>
        <div>
          {productProjects.map((project) => (
            <ProjectRow key={project.title} project={project} />
          ))}
        </div>
      </div>

      <div>
        <h2 className="font-display text-xl font-semibold text-ink mb-1">
          Websites
        </h2>
        <p className="text-sm text-muted mb-3">
          Marketing and commerce sites for hospitality, retail, recruitment, and
          proptech.
        </p>
        <div>
          {websiteProjects.map((project) => (
            <ProjectRow key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
