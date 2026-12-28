import type { Metadata } from "next";
import {
  productProjects,
  websiteProjects,
  projects,
} from "./project-data";
import { ProjectRow } from "../components/project-row";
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

export default function Projects() {
  return (
    <section className="pb-4">
      <JsonLd data={projectsItemListSchema(projects)} />
      <header className="mb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink mb-2">
          Projects
        </h1>
        <p className="text-muted max-w-2xl leading-relaxed text-sm sm:text-base">
          Products I&apos;ve built for employers, clients and myself, plus client
          websites. Open a product to see what I did on it.
        </p>
      </header>

      <div className="mb-12">
        <h2 className="font-display text-xl font-semibold text-ink mb-1">
          Products
        </h2>
        <p className="text-sm text-muted mb-3">
          Fintech, AI, HR, gaming, point of sale and real estate.
        </p>
        <div className="divide-y divide-line">
          {productProjects.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </div>
      </div>

      <div>
        <h2 className="font-display text-xl font-semibold text-ink mb-1">
          Websites
        </h2>
        <p className="text-sm text-muted mb-3">
          Marketing and commerce sites for hospitality, retail, recruitment,
          construction and proptech.
        </p>
        <div className="divide-y divide-line">
          {websiteProjects.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
