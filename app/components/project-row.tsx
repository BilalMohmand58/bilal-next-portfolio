import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "../projects/project-data";
import { ProjectPreview } from "./project-preview";

/** The title link covers the whole row; the live link sits above it. */
export function ProjectRow({ project }: { project: Project }) {
  const isProduct = project.category === "product";
  const titleClass =
    "group-hover:text-accent transition-colors after:absolute after:inset-0 after:content-['']";

  return (
    <article className="group relative grid sm:grid-cols-[240px_1fr_auto] gap-4 sm:gap-7 items-center py-6">
      <ProjectPreview
        image={project.image}
        url={project.liveUrl}
        title={project.title}
        accent={project.accent}
        className="w-full"
      />
      <div className="min-w-0">
        <div className="flex items-baseline gap-x-3 gap-y-1 flex-wrap">
          <h3 className="font-display text-xl font-semibold text-ink">
            {isProduct ? (
              <Link href={`/projects/${project.slug}`} className={titleClass}>
                {project.title}
              </Link>
            ) : project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={titleClass}
              >
                {project.title}
              </a>
            ) : (
              project.title
            )}
          </h3>
          <span className="text-xs text-muted">{project.year}</span>
        </div>
        <p className="text-sm text-ink mt-1">{project.tagline}</p>
        <p className="text-sm text-muted mt-2 leading-relaxed max-w-2xl">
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
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title} live`}
          className="relative z-10 inline-flex items-center gap-1 text-sm text-accent hover:underline underline-offset-4 justify-self-start"
        >
          Live
          <ArrowUpRight size={14} />
        </a>
      )}
    </article>
  );
}
