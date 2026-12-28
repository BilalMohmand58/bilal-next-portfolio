import type { MetadataRoute } from "next";
import { getBlogPosts } from "./lib/posts";
import { metaData } from "./config";
import { productProjects } from "./projects/project-data";

const BaseUrl = metaData.baseUrl.endsWith("/")
  ? metaData.baseUrl
  : `${metaData.baseUrl}/`;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogs = getBlogPosts().map((post) => ({
    url: `${BaseUrl}blog/${post.slug}`,
    lastModified: post.metadata.publishedAt,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const caseStudies: MetadataRoute.Sitemap = productProjects.map(
    ({ slug }) => ({
      url: `${BaseUrl}projects/${slug}`,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  const routes: MetadataRoute.Sitemap = [
    {
      url: BaseUrl,
      lastModified: new Date().toISOString().split("T")[0],
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BaseUrl}projects`,
      lastModified: new Date().toISOString().split("T")[0],
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BaseUrl}works`,
      lastModified: new Date().toISOString().split("T")[0],
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BaseUrl}blog`,
      lastModified: new Date().toISOString().split("T")[0],
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  return [...routes, ...caseStudies, ...blogs];
}
