import { emailAddress, metaData, phoneNumber, skills, socialLinks } from "app/config";
import type { Project } from "app/projects/project-data";
import {
  education,
  workExperiences,
} from "app/works/work-experience-data";

const sameAs = [
  socialLinks.twitter,
  socialLinks.github,
  socialLinks.instagram,
  socialLinks.linkedin,
  socialLinks.whatsapp,
].map((url) => url.split("?")[0]);

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${metaData.baseUrl}/#person`,
    name: metaData.name,
    url: metaData.baseUrl,
    image: `${metaData.baseUrl}/profile.png`,
    jobTitle: metaData.jobTitle,
    description: metaData.description,
    email: emailAddress,
    telephone: phoneNumber,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Islamabad",
      addressCountry: "PK",
    },
    sameAs,
    knowsAbout: skills,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: education.school,
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${metaData.baseUrl}/#website`,
    name: metaData.name,
    url: metaData.baseUrl,
    description: metaData.description,
    publisher: { "@id": `${metaData.baseUrl}/#person` },
    inLanguage: "en-US",
  };
}

export function homePageSchema() {
  return [personSchema(), websiteSchema()];
}

export function projectsItemListSchema(projects: Project[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Projects by Bilal Ahmad",
    description:
      "Products and client websites by Bilal Ahmad.",
    numberOfItems: projects.length,
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareApplication",
        name: project.title,
        description: project.description,
        url:
          project.category === "product"
            ? `${metaData.baseUrl}/projects/${project.slug}`
            : project.liveUrl,
        applicationCategory: project.category === "product" ? "BusinessApplication" : "WebApplication",
        operatingSystem: "Web",
        author: { "@id": `${metaData.baseUrl}/#person` },
        ...(project.image
          ? { image: `${metaData.baseUrl}${project.image}` }
          : {}),
      },
    })),
  };
}

export function profilePageSchema() {
  const latest = workExperiences[0];

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      "@id": `${metaData.baseUrl}/#person`,
      name: metaData.name,
      jobTitle: metaData.jobTitle,
      url: metaData.baseUrl,
      sameAs,
      hasOccupation: workExperiences.map((work) => ({
        "@type": "Occupation",
        name: work.title,
        occupationLocation: {
          "@type": "Organization",
          name: work.company,
          ...(work.url ? { url: work.url } : {}),
        },
        description: work.description,
      })),
      alumniOf: {
        "@type": "EducationalOrganization",
        name: education.school,
        description: `${education.degree} (${education.year})`,
      },
      worksFor: latest
        ? {
            "@type": "Organization",
            name: latest.company,
            ...(latest.url ? { url: latest.url } : {}),
          }
        : undefined,
    },
  };
}

export function blogPostingAuthor() {
  return {
    "@type": "Person",
    "@id": `${metaData.baseUrl}/#person`,
    name: metaData.name,
    url: metaData.baseUrl,
    sameAs,
  };
}
