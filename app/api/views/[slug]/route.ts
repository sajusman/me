import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

import { getSessionId } from "@/lib/session";
import {
  POST_VIEWS_TAG,
  postViewsTag,
  recordPostView,
} from "@/server/views/views";

export async function POST(
  _request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const sessionId = await getSessionId();

  try {
    const result = await recordPostView({ slug, sessionId });
    if (!result) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    if (result.counted) {
      revalidateTag(POST_VIEWS_TAG, "max");
      revalidateTag(postViewsTag(slug), "max");
    }

    return NextResponse.json(result, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err) {
    console.error("[POST /api/views/[slug]] failed", err);
    return NextResponse.json(
      { error: "Failed to record view" },
      { status: 500 },
    );
  }
}
