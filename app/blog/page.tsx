import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Eye, Layers } from "lucide-react";

import { getAllPosts, formatDate } from "@/lib/posts";
import { formatViews } from "@/lib/format";
import { getAllPostViews } from "@/server/views/views";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes on design systems, frontend architecture, cross-platform products, and production AI.",
  alternates: {
    canonical: "/blog",
  },
};

export default async function BlogIndex() {
  const posts = getAllPosts();
  const viewsBySlug = await getAllPostViews(posts.map((post) => post.slug));
  const totalViews = Object.values(viewsBySlug).reduce((sum, n) => sum + n, 0);

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-16">
      <header className="mb-10 border-b border-border/70 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              Notes & Essays
            </span>
            <h1 className="mt-2 text-4xl font-semibold tracking-[-0.03em]">
              Writing
            </h1>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
            <span className="rounded-md border border-border/80 bg-card px-2.5 py-1 tabular-nums">
              {posts.length} {posts.length === 1 ? "post" : "posts"}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-border/80 bg-card px-2.5 py-1 tabular-nums">
              <Eye className="size-3.5" aria-hidden="true" />
              {formatViews(totalViews)}
            </span>
          </div>
        </div>

        <p className="mt-3 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground">
          Practical write-ups on building design systems, cross-platform product
          architecture, and shipping reliable features end to end.
        </p>

        <div className="mt-5">
          <Button
            size="sm"
            variant="outline"
            nativeButton={false}
            render={<Link href="/design-system" />}
          >
            <Layers className="size-3.5" />
            Explore the live Design System
          </Button>
        </div>
      </header>

      {posts.length === 0 ? (
        <p className="text-muted-foreground">No posts yet. Coming soon.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {posts.map((post) => {
            const views = viewsBySlug[post.slug] ?? 0;
            return (
              <article key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block rounded-xl border border-border/80 bg-card/70 p-5 transition-colors hover:border-foreground/25 hover:bg-card sm:p-6"
                >
                  <div className="flex flex-col gap-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted-foreground">
                      <div className="flex flex-wrap items-center gap-2">
                        <time dateTime={post.date}>
                          {formatDate(post.date)}
                        </time>
                        {post.readingTime && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{post.readingTime}</span>
                          </>
                        )}
                      </div>
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Eye className="size-3.5" aria-hidden="true" />
                        {formatViews(views)}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <h2 className="text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-2xl">
                        {post.title}
                      </h2>
                      <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                    </div>

                    <p className="max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                      {post.description}
                    </p>

                    {post.tags && post.tags.length > 0 && (
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        {post.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className="rounded-md font-mono text-[10px] font-normal"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
