import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, FileCode2 } from "lucide-react";

import {
  COMPONENT_REGISTRY,
  getAdjacentComponents,
  getComponentEntry,
} from "@/lib/design-system-registry";
import { highlightCode, readAndHighlightUiSource } from "@/lib/highlight";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VsCodeBlock } from "@/components/features/design-system/code-viewer";
import { ComponentLiveDemo } from "@/components/features/design-system/component-demos";

export function generateStaticParams() {
  return COMPONENT_REGISTRY.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getComponentEntry(slug);
  if (!entry) return {};

  return {
    title: `${entry.name} · Design System`,
    description: entry.summary,
    alternates: {
      canonical: `/design-system/components/${entry.slug}`,
    },
  };
}

async function ComponentDocContent({ slug }: { slug: string }) {
  "use cache";
  cacheLife("max");

  const entry = getComponentEntry(slug);
  if (!entry) notFound();

  const [usageHtml, source] = await Promise.all([
    highlightCode(entry.usageCode, "tsx"),
    readAndHighlightUiSource(entry.sourceFile),
  ]);

  const { prev, next } = getAdjacentComponents(slug);

  return (
    <div className="space-y-8 pb-10">
      <header className="space-y-3 border-b border-border/70 pb-6">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
          <span>{entry.category}</span>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">{entry.name}</span>
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h1 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
            {entry.name}
          </h1>
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant="outline" className="rounded-md font-mono text-[10px]">
              {entry.primitive}
            </Badge>
            <Badge variant="secondary" className="rounded-md font-mono text-[10px]">
              <FileCode2 className="size-3" />
              {entry.sourceFile}
            </Badge>
          </div>
        </div>

        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {entry.summary}
        </p>

        <div className="pt-1 font-mono text-xs text-muted-foreground">
          Import:{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">
            {entry.importPath}
          </code>
        </div>
      </header>

      <section className="space-y-3">
        <ComponentLiveDemo slug={entry.slug} />
      </section>

      <section className="space-y-3">
        <div className="space-y-0.5">
          <h2 className="text-sm font-semibold tracking-tight text-foreground">
            Usage & Implementation
          </h2>
          <p className="text-xs text-muted-foreground">
            Switch between product usage and the actual wrapper source powering
            this site.
          </p>
        </div>

        <VsCodeBlock
          tabs={[
            {
              id: "usage",
              label: "Usage",
              filename: `${entry.slug}-example.tsx`,
              raw: entry.usageCode,
              html: usageHtml,
            },
            {
              id: "source",
              label: "Source",
              filename: entry.sourceFile,
              raw: source.raw,
              html: source.html,
            },
          ]}
        />
      </section>

      <section className="overflow-hidden rounded-xl border border-border/80 bg-card/70">
        <div className="border-b border-border/70 px-4 py-3">
          <h2 className="text-sm font-semibold text-foreground">
            Public Prop API
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-border/70 bg-muted/40 font-mono text-[11px] text-muted-foreground">
                <th className="px-4 py-2.5 font-medium">Prop</th>
                <th className="px-4 py-2.5 font-medium">Type</th>
                <th className="px-4 py-2.5 font-medium">Default</th>
                <th className="px-4 py-2.5 font-medium">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {entry.props.map((row) => (
                <tr key={row.prop} className="align-top">
                  <td className="px-4 py-2.5 font-mono font-medium text-foreground">
                    {row.prop}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[11px] text-muted-foreground">
                    {row.type}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[11px] text-muted-foreground">
                    {row.defaultVal}
                  </td>
                  <td className="px-4 py-2.5 text-muted-foreground">
                    {row.notes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <nav
        aria-label="Component pagination"
        className="flex items-center justify-between border-t border-border/70 pt-6"
      >
        {prev ? (
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            render={<Link href={`/design-system/components/${prev.slug}`} />}
          >
            <ArrowLeft className="size-3.5" />
            {prev.name}
          </Button>
        ) : (
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            render={<Link href="/design-system/tokens" />}
          >
            <ArrowLeft className="size-3.5" />
            Semantic Tokens
          </Button>
        )}

        {next ? (
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            render={<Link href={`/design-system/components/${next.slug}`} />}
          >
            {next.name}
            <ArrowRight className="size-3.5" />
          </Button>
        ) : (
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            render={<Link href="/design-system" />}
          >
            Overview
            <ArrowRight className="size-3.5" />
          </Button>
        )}
      </nav>
    </div>
  );
}

export default async function ComponentDocPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ComponentDocContent slug={slug} />;
}
