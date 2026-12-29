import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Box,
  Palette,
  ShieldCheck,
  Zap,
} from "lucide-react";

import { COMPONENT_REGISTRY } from "@/lib/design-system-registry";
import { highlightCode } from "@/lib/highlight";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VsCodeBlock } from "@/components/features/design-system/code-viewer";

export const metadata: Metadata = {
  title: "Design System",
  description:
    "Live, statically cached component workbench and semantic OKLCH token documentation powering usmansajjad.com.",
  alternates: {
    canonical: "/design-system",
  },
};

const ARCHITECTURE_LAYERS = [
  {
    step: "Layer 01",
    title: "Headless Primitives",
    source: "@base-ui/react",
    description:
      "Accessibility, keyboard navigation, focus traps, and portal positioning live in headless primitives that feature code never imports directly.",
  },
  {
    step: "Layer 02",
    title: "Semantic OKLCH Tokens",
    source: "app/globals.css",
    description:
      "Components reference roles (--primary, --muted, --border, --ring) rather than raw hex values, so light, dark, and brand themes swap cleanly.",
  },
  {
    step: "Layer 03",
    title: "Thin Public Wrappers",
    source: "components/ui/*",
    description:
      "Small, typed CVA contracts (variant, size, render) isolate vendor details behind one folder and stop prop creep across product code.",
  },
] as const;

const SYSTEM_RULES = [
  "Color decisions live in semantic CSS tokens, never hardcoded inside feature components.",
  "Interactive states (hover, active, disabled, focus-visible) derive from token contrast and opacity rules.",
  "Feature code imports primitives from @/components/ui/* and never directly from @base-ui/react.",
  "Every public variant and size is documented as a separate route in this workbench so docs stay synced with production.",
] as const;

const BOUNDARY_SNIPPET = `// Product code only imports the thin wrapper, never @base-ui/react directly.
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaRow() {
  return (
    <div className="flex items-center gap-2.5">
      <Button nativeButton={false} render={<Link href="/design-system/components/button" />}>
        Inspect Button
        <ArrowRight data-icon="inline-end" />
      </Button>
      <Button variant="outline" nativeButton={false} render={<Link href="/design-system/tokens" />}>
        View Tokens
      </Button>
    </div>
  );
}`;

export default async function DesignSystemOverviewPage() {
  "use cache";
  cacheLife("max");

  const boundaryHtml = await highlightCode(BOUNDARY_SNIPPET, "tsx");

  return (
    <div className="space-y-10 pb-10">
      <header className="relative rounded-xl border border-border/80 bg-card/70 p-6 sm:p-7">
        <div
          aria-hidden="true"
          className="bg-dot-surface pointer-events-none absolute inset-0 -z-10 rounded-xl opacity-70 [mask-image:radial-gradient(ellipse_at_top_right,black_15%,transparent_75%)]"
        />

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="rounded-md font-mono text-[11px]">
            <Zap className="size-3" />
            Prerendered · use cache
          </Badge>
          <Badge variant="secondary" className="rounded-md font-mono text-[11px]">
            Base UI + Tailwind v4 + CVA + Shiki
          </Badge>
        </div>

        <h1 className="mt-4 text-balance text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
          Design System Workbench
        </h1>
        <p className="mt-2.5 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
          The living component catalog and semantic token architecture powering
          this site. Built directly into Next.js as static edge-cacheable routes
          so every demo runs the exact components shipped in production, with
          syntax-highlighted usage and source code.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <Button
            size="sm"
            nativeButton={false}
            render={<Link href="/design-system/components/button" />}
          >
            <Box className="size-3.5" />
            Open Button playground
          </Button>
          <Button
            size="sm"
            variant="outline"
            nativeButton={false}
            render={<Link href="/design-system/tokens" />}
          >
            <Palette className="size-3.5" />
            Explore OKLCH tokens
          </Button>
          <Button
            size="sm"
            variant="ghost"
            nativeButton={false}
            render={<Link href="/blog/the-art-of-building-a-design-system" />}
          >
            <BookOpen className="size-3.5" />
            Read the essay
          </Button>
        </div>
      </header>

      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-sm font-semibold tracking-tight text-foreground">
            How It Is Built
          </h2>
          <p className="text-xs text-muted-foreground">
            Three deliberate layers separate accessibility primitives, semantic
            visual tokens, and the public component API.
          </p>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-3">
          {ARCHITECTURE_LAYERS.map((layer) => (
            <div
              key={layer.step}
              className="flex flex-col gap-2 rounded-xl border border-border/80 bg-card/70 p-4"
            >
              <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                <span>{layer.step}</span>
                <span className="rounded bg-muted px-1.5 py-0.5 text-[10px]">
                  {layer.source}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-foreground">
                {layer.title}
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {layer.description}
              </p>
            </div>
          ))}
        </div>

        <VsCodeBlock
          tabs={[
            {
              id: "usage",
              label: "Boundary pattern",
              filename: "example.tsx",
              raw: BOUNDARY_SNIPPET,
              html: boundaryHtml,
            },
          ]}
        />
      </section>

      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold tracking-tight text-foreground">
              Component Catalog
            </h2>
            <p className="text-xs text-muted-foreground">
              Pick any primitive from the left sidebar or jump directly below to
              test live states, inspect props, and read the implementation.
            </p>
          </div>
          <span className="font-mono text-[11px] text-muted-foreground">
            {COMPONENT_REGISTRY.length} primitives
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {COMPONENT_REGISTRY.map((entry) => (
            <Link
              key={entry.slug}
              href={`/design-system/components/${entry.slug}`}
              className="group flex flex-col justify-between gap-2.5 rounded-xl border border-border/80 bg-card/70 p-4 transition-colors hover:border-foreground/25 hover:bg-card"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-foreground group-hover:text-primary">
                    {entry.name}
                  </span>
                  <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                </div>
                <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {entry.summary}
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-border/60 pt-2.5 font-mono text-[10px] text-muted-foreground">
                <span>{entry.category}</span>
                <span className="truncate">{entry.sourceFile}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-border/80 bg-card/70 p-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <ShieldCheck className="size-4 text-muted-foreground" />
          Boundaries That Keep It Healthy
        </div>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2">
          {SYSTEM_RULES.map((rule, index) => (
            <li
              key={rule}
              className="flex gap-3 rounded-lg border border-border/60 bg-background/70 p-3 text-xs leading-relaxed text-muted-foreground"
            >
              <span className="font-mono text-[11px] font-semibold text-foreground">
                0{index + 1}
              </span>
              <span>{rule}</span>
            </li>
          ))}
        </ol>
        <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-4">
          <span className="font-mono text-xs text-muted-foreground">
            Want the full rationale behind these trade-offs?
          </span>
          <Button
            size="sm"
            variant="ghost"
            nativeButton={false}
            render={<Link href="/blog/the-art-of-building-a-design-system" />}
          >
            Read the essay
            <ArrowRight className="size-3.5" />
          </Button>
        </div>
      </section>
    </div>
  );
}
