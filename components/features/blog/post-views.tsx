"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";

import { formatViews } from "@/lib/format";

export function LivePostViews({
  slug,
  initialViews,
}: {
  slug: string;
  initialViews: number;
}) {
  const [views, setViews] = useState(initialViews);

  useEffect(() => {
    const storageKey = `post-viewed:${slug}`;
    let alreadyPinged = false;
    try {
      alreadyPinged = sessionStorage.getItem(storageKey) === "1";
    } catch {
      // sessionStorage can be blocked in strict privacy modes; server still dedupes.
    }

    if (alreadyPinged) return;

    const controller = new AbortController();

    fetch(`/api/views/${encodeURIComponent(slug)}`, {
      method: "POST",
      keepalive: true,
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { views?: number } | null) => {
        if (typeof data?.views === "number") {
          setViews((prev) => Math.max(prev, data.views!));
        }
        try {
          sessionStorage.setItem(storageKey, "1");
        } catch {
          // ignore storage errors
        }
      })
      .catch(() => {
        // Best-effort analytics; keep cached count on failure.
      });

    return () => controller.abort();
  }, [slug]);

  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs tabular-nums text-muted-foreground">
      <Eye className="size-3.5" aria-hidden="true" />
      <span>{formatViews(views)}</span>
    </span>
  );
}
