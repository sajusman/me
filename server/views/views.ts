import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { prisma } from "@/lib/db";
import { getPostMeta } from "@/lib/posts";

export const POST_VIEWS_TAG = "post-views";

export function postViewsTag(slug: string): string {
  return `post-views-${slug}`;
}

/**
 * Cached view count for a single blog post.
 * Served from the Next.js cache and refreshed via `revalidateTag` when a new
 * unique session views the post.
 */
export async function getPostViews(slug: string): Promise<number> {
  "use cache";
  cacheLife("minutes");
  cacheTag(POST_VIEWS_TAG, postViewsTag(slug));

  try {
    const row = await prisma.postView.findUnique({
      where: { slug },
      select: { views: true },
    });
    return row?.views ?? 0;
  } catch (err) {
    console.error("[getPostViews] failed", err);
    return 0;
  }
}

/**
 * Cached view counts for multiple blog posts in a single query.
 */
export async function getAllPostViews(
  slugs: string[],
): Promise<Record<string, number>> {
  "use cache";
  cacheLife("minutes");
  cacheTag(POST_VIEWS_TAG);

  const result: Record<string, number> = {};
  for (const slug of slugs) {
    result[slug] = 0;
  }
  if (slugs.length === 0) return result;

  try {
    const rows = await prisma.postView.findMany({
      where: { slug: { in: slugs } },
      select: { slug: true, views: true },
    });
    for (const row of rows) {
      result[row.slug] = row.views;
    }
  } catch (err) {
    console.error("[getAllPostViews] failed", err);
  }

  return result;
}

/**
 * Records a view for a valid post slug, deduplicated per anonymous session.
 *
 * The `@@unique([sessionId, slug])` constraint on `post_view_sessions` guarantees
 * that refreshes or concurrent tabs from the same session only increment the
 * aggregate counter once.
 */
export async function recordPostView(input: {
  slug: string;
  sessionId: string | null;
}): Promise<{ views: number; counted: boolean } | null> {
  const meta = getPostMeta(input.slug);
  if (!meta) return null;

  const { slug, sessionId } = input;

  if (!sessionId) {
    const existing = await prisma.postView.findUnique({
      where: { slug },
      select: { views: true },
    });
    return { views: existing?.views ?? 0, counted: false };
  }

  try {
    const views = await prisma.$transaction(async (tx) => {
      await tx.postViewSession.create({
        data: { sessionId, slug },
      });

      const updated = await tx.postView.upsert({
        where: { slug },
        create: { slug, views: 1 },
        update: { views: { increment: 1 } },
        select: { views: true },
      });

      return updated.views;
    });

    return { views, counted: true };
  } catch (err) {
    if (isUniqueViolation(err)) {
      const existing = await prisma.postView.findUnique({
        where: { slug },
        select: { views: true },
      });
      return { views: existing?.views ?? 0, counted: false };
    }
    throw err;
  }
}

function isUniqueViolation(err: unknown): boolean {
  return (
    typeof err === "object" &&
    err !== null &&
    "code" in err &&
    (err as { code?: string }).code === "P2002"
  );
}
