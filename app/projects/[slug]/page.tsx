import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { productProjects } from "../project-data";
import { ProjectPreview } from "../../components/project-preview";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return productProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = productProjects.find((p) => p.slug === slug);
  if (!project) return {};
  const images = [`/og?title=${encodeURIComponent(project.title)}`];
  return {
    title: project.title,
    description: `${project.tagline}. ${project.description}`,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title: project.title,
      description: project.tagline,
      url: `/projects/${slug}`,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.tagline,
      images,
    },
  };
}

const heading =
  "font-display text-2xl font-semibold tracking-tight text-ink mb-4 border-b border-line pb-3";
const textLink =
  "inline-flex items-center gap-1 text-sm text-accent hover:underline underline-offset-4";

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = productProjects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = productProjects[index];
  const next = productProjects[(index + 1) % productProjects.length];

  return (
    <article className="pb-8">
      <Link href="/projects" className={textLink}>
        <ArrowLeft size={14} />
        All projects
      </Link>
      <header className="mt-6 mb-10">
        <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-ink">
          {project.title}
        </h1>
        <p className="font-display text-lg sm:text-xl text-ink/90 mt-3 leading-snug">
          {project.tagline}
        </p>
        <p className="text-sm text-muted mt-2">
          {[project.context, project.year]
            .filter(Boolean)
            .join(" · ")}
        </p>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent text-white dark:text-paper px-5 py-2.5 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Open live site
            <ArrowUpRight size={16} />
          </a>
        )}
      </header>

      {project.image && (
        <ProjectPreview
          image={project.image}
          url={project.liveUrl}
          title={project.title}
          accent={project.accent}
          wide
          sizes="(max-width: 1080px) 100vw, 1016px"
          className="w-full mb-12"
        />
      )}

      <div className="grid md:grid-cols-[1.4fr_1fr] gap-10 md:gap-14">
        <div className="space-y-10">
          <section>
            <h2 className={heading}>What it does</h2>
            <p className="text-muted leading-relaxed">{project.description}</p>
          </section>
          <section>
            <h2 className={heading}>What I did</h2>
            <ul className="space-y-3">
              {project.contributions?.map((item) => (
                <li
                  key={item}
                  className="text-ink/85 pl-3 border-l-2 border-accent/40 leading-relaxed"
                >
                  {item}
                </li>
              ))}
            </ul>
            {project.credit && (
              <p className="text-sm text-muted mt-6 leading-relaxed">
                {project.credit.text}{" "}
                <a
                  href={project.credit.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline underline-offset-4"
                >
                  See the original project
                </a>
              </p>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${textLink} mt-6`}
              >
                {project.githubLabel ?? "View the code"}
                <ArrowUpRight size={14} />
              </a>
            )}
          </section>
        </div>

        <section>
          <h2 className={heading}>Built with</h2>
          {project.system && (
            <dl className="space-y-4 mb-6">
              {project.system.map((step) => (
                <div key={step.part}>
                  <dt className="text-sm text-muted">{step.part}</dt>
                  <dd className="text-ink font-medium">{step.tech}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-sm text-ink border border-line px-3 py-1.5"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>
      </div>

      {project.gallery && (
        <section className="mt-14">
          <h2 className={heading}>More screens</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {project.gallery.map(({ src, alt }) => (
              <figure key={src}>
                <ProjectPreview
                  image={src}
                  title={project.title}
                  accent={project.accent}
                  wide
                  sizes="(max-width: 640px) 100vw, 500px"
                  className="w-full"
                />
                <figcaption className="text-sm text-muted mt-2">
                  {alt}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <p className="mt-14 pt-6 border-t border-line text-sm text-muted">
        Next project:{" "}
        <Link
          href={`/projects/${next.slug}`}
          className="text-accent hover:underline underline-offset-4"
        >
          {next.title}
        </Link>
      </p>
    </article>
  );
}
