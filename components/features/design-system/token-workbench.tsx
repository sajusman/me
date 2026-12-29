"use client";

import { useState, type CSSProperties } from "react";
import { ArrowRight, Check, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VsCodeBlock } from "@/components/features/design-system/code-viewer";
import { cn } from "@/lib/utils";

export type BrandPresetMeta = {
  id: string;
  label: string;
  swatch: string;
  primary: string;
  primaryForeground: string;
  ring: string;
  cssRaw: string;
  cssHtml: string;
};

const SEMANTIC_TOKENS = [
  { name: "--background", role: "Page canvas", sampleClass: "bg-background border" },
  { name: "--card", role: "Elevated surface", sampleClass: "bg-card border" },
  { name: "--muted", role: "Subtle fill", sampleClass: "bg-muted border" },
  { name: "--secondary", role: "Secondary control", sampleClass: "bg-secondary border" },
  { name: "--primary", role: "Brand action", sampleClass: "bg-primary" },
  { name: "--destructive", role: "Danger state", sampleClass: "bg-destructive" },
  { name: "--border", role: "Hairline divider", sampleClass: "bg-border" },
  { name: "--ring", role: "Focus outline", sampleClass: "bg-ring" },
] as const;

export function TokenWorkbench({
  presets,
}: {
  presets: BrandPresetMeta[];
}) {
  const [presetId, setPresetId] = useState<string>(presets[0]?.id ?? "neutral");
  const active = presets.find((p) => p.id === presetId) ?? presets[0];

  const scopedVars: CSSProperties = active.primary
    ? ({
        "--primary": active.primary,
        "--primary-foreground": active.primaryForeground,
        "--ring": active.ring,
      } as CSSProperties)
    : {};

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-border/80 bg-card/80 p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-semibold text-foreground">
              Live Brand Token Swap
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Change one semantic role and every button, badge, and focus ring
              inside the preview recomputes automatically.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {presets.map((preset) => {
              const selected = preset.id === active.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setPresetId(preset.id)}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    selected
                      ? "border-foreground/30 bg-muted text-foreground"
                      : "border-border/70 bg-background text-muted-foreground hover:text-foreground",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="size-2.5 rounded-full border border-black/15"
                    style={{ backgroundColor: preset.swatch }}
                  />
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          style={scopedVars}
          className="bg-dot-surface mt-5 rounded-xl border border-border/80 bg-background/80 p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <Button>
                <Sparkles className="size-3.5" />
                Primary Action
              </Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="link">
                Inspect tokens
                <ArrowRight className="size-3.5" />
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Badge>
                <Check className="size-3" />
                Synced
              </Badge>
              <Badge variant="outline">Tab to test ring</Badge>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <VsCodeBlock
            key={active.id}
            tabs={[
              {
                id: "css",
                label: "tokens.css",
                filename: "app/globals.css",
                raw: active.cssRaw,
                html: active.cssHtml,
              },
            ]}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {SEMANTIC_TOKENS.map((token) => (
          <div
            key={token.name}
            className="flex flex-col gap-2 rounded-xl border border-border/80 bg-card/70 p-3"
          >
            <div
              className={cn("h-10 w-full rounded-lg", token.sampleClass)}
              aria-hidden="true"
            />
            <div>
              <p className="font-mono text-[11px] font-medium text-foreground">
                {token.name}
              </p>
              <p className="text-[11px] text-muted-foreground">{token.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
