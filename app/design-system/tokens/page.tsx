import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { highlightCode } from "@/lib/highlight";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  TokenWorkbench,
  type BrandPresetMeta,
} from "@/components/features/design-system/token-workbench";

export const metadata: Metadata = {
  title: "Semantic Tokens · Design System",
  description:
    "Live OKLCH semantic color tokens and brand-swap workbench powering usmansajjad.com.",
  alternates: {
    canonical: "/design-system/tokens",
  },
};

const RAW_PRESETS = [
  {
    id: "neutral",
    label: "Default",
    swatch: "oklch(0.22 0.006 260)",
    primary: "",
    primaryForeground: "",
    ring: "",
    cssRaw: `/* Site default semantic tokens (light mode) */\n:root {\n  --primary: oklch(0.195 0.006 260);\n  --primary-foreground: oklch(0.985 0 0);\n  --ring: oklch(0.58 0.02 260);\n}`,
  },
  {
    id: "indigo",
    label: "Indigo",
    swatch: "oklch(0.51 0.22 264)",
    primary: "oklch(0.51 0.22 264)",
    primaryForeground: "oklch(0.985 0 0)",
    ring: "oklch(0.62 0.19 264)",
    cssRaw: `:root {\n  --primary: oklch(0.51 0.22 264);\n  --primary-foreground: oklch(0.985 0 0);\n  --ring: oklch(0.62 0.19 264);\n}`,
  },
  {
    id: "emerald",
    label: "Emerald",
    swatch: "oklch(0.55 0.16 156)",
    primary: "oklch(0.55 0.16 156)",
    primaryForeground: "oklch(0.985 0 0)",
    ring: "oklch(0.66 0.14 156)",
    cssRaw: `:root {\n  --primary: oklch(0.55 0.16 156);\n  --primary-foreground: oklch(0.985 0 0);\n  --ring: oklch(0.66 0.14 156);\n}`,
  },
  {
    id: "amber",
    label: "Amber",
    swatch: "oklch(0.66 0.17 68)",
    primary: "oklch(0.66 0.17 68)",
    primaryForeground: "oklch(0.15 0.02 68)",
    ring: "oklch(0.74 0.15 68)",
    cssRaw: `:root {\n  --primary: oklch(0.66 0.17 68);\n  --primary-foreground: oklch(0.15 0.02 68);\n  --ring: oklch(0.74 0.15 68);\n}`,
  },
  {
    id: "rose",
    label: "Rose",
    swatch: "oklch(0.58 0.22 14)",
    primary: "oklch(0.58 0.22 14)",
    primaryForeground: "oklch(0.985 0 0)",
    ring: "oklch(0.68 0.19 14)",
    cssRaw: `:root {\n  --primary: oklch(0.58 0.22 14);\n  --primary-foreground: oklch(0.985 0 0);\n  --ring: oklch(0.68 0.19 14);\n}`,
  },
] as const;

export default async function SemanticTokensPage() {
  "use cache";
  cacheLife("max");

  const presets: BrandPresetMeta[] = await Promise.all(
    RAW_PRESETS.map(async (preset) => ({
      ...preset,
      cssHtml: await highlightCode(preset.cssRaw, "css"),
    })),
  );

  return (
    <div className="space-y-8 pb-10">
      <header className="space-y-3 border-b border-border/70 pb-6">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
          <span>Foundations</span>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">Semantic Tokens</span>
          <Badge variant="secondary" className="ml-1 rounded-md text-[10px]">
            OKLCH
          </Badge>
        </div>
        <h1 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
          Semantic Tokens
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Components describe intent rather than raw color values. Defining
          surfaces, borders, and brand roles in OKLCH keeps perceived lightness
          consistent across light mode, dark mode, and white-label brand swaps.
        </p>
      </header>

      <TokenWorkbench presets={presets} />

      <div className="flex items-center justify-between border-t border-border/70 pt-6">
        <Button
          variant="ghost"
          size="sm"
          nativeButton={false}
          render={<Link href="/design-system" />}
        >
          <ArrowLeft className="size-3.5" />
          Overview
        </Button>
        <Button
          variant="ghost"
          size="sm"
          nativeButton={false}
          render={<Link href="/design-system/components/button" />}
        >
          Button
          <ArrowRight className="size-3.5" />
        </Button>
      </div>
    </div>
  );
}
