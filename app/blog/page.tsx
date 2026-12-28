import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getBlogPosts } from "app/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Articles on Next.js, React, serverless functions, and modern web development by Bilal Ahmad.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPosts() {
  let allBlogs = getBlogPosts();

  return (
    <section className="pb-8">
      <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink mb-8">
        Blog
      </h1>
      <div>
        {allBlogs
          .sort((a, b) => {
            if (
              new Date(a.metadata.publishedAt) >
              new Date(b.metadata.publishedAt)
            ) {
              return -1;
            }
            return 1;
          })
          .map((post) => (
            <div
              key={post.slug}
              className="flex flex-col space-y-3 mb-6 transition-opacity duration-200 hover:opacity-80"
            >
              <div className="w-full flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-1 sm:space-y-0 sm:space-x-3">
                <Link
                  href={`/blog/${post.slug}`}
                  className="font-display text-lg font-semibold text-ink hover:text-accent transition-colors"
                >
                  {post.metadata.title}
                </Link>
                <p className="text-sm text-muted">
                  {formatDate(post.metadata.publishedAt, false)}
                </p>
              </div>

              {/* Excerpt */}
              <p className="text-sm text-muted leading-relaxed">
                {post.metadata.summary}
              </p>

              {/* Read More Button */}
              <Link
                href={`/blog/${post.slug}`}
                className="text-sm text-accent underline-offset-4 hover:underline mt-3"
              >
                Read More
              </Link>

              {/* Line Separator */}
              <div className="border-t border-line my-3" />
            </div>
          ))}
      </div>
    </section>
  );
}
