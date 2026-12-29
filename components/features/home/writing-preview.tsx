import Link from "next/link";
import { ArrowRight, ArrowUpRight, Eye } from "lucide-react";

import { getAllPosts, formatDate } from "@/lib/posts";
import { formatViews } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/common/section-heading";

export function WritingPreview({
  posts,
  viewsBySlug,
}: {
  posts: ReturnType<typeof getAllPosts>;
  viewsBySlug: Record<string, number>;
}) {
  if (posts.length === 0) return null;

  return (
    <section className="py-10 pb-20">
      <div className="flex items-end justify-between gap-4">
        <div className="flex-1">
          <SectionHeading
            id="writing"
            index="04"
            subtitle="Essays on design systems, architecture, and shipping products."
          >
            Writing
          </SectionHeading>
        </div>
        <Button
          variant="ghost"
          size="sm"
          nativeButton={false}
          className="shrink-0 text-muted-foreground hover:text-foreground"
          render={<Link href="/blog" />}
        >
          All posts
          <ArrowRight className="size-3.5" />
        </Button>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        {posts.map((post) => {
          const views = viewsBySlug[post.slug] ?? 0;
          return (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col gap-2.5 rounded-xl border border-border/80 bg-card/70 p-4 transition-colors hover:border-foreground/25 hover:bg-card sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted-foreground">
                <div className="flex flex-wrap items-center gap-2">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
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

              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-lg">
                  {post.title}
                </h3>
                <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
              </div>

              <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                {post.description}
              </p>

              {post.tags && post.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-0.5">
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
            </Link>
          );
        })}
      </div>
    </section>
  );
}
