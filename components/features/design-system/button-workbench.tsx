"use client";

import { useState } from "react";
import { ArrowRight, Plus, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LiveTsxCode } from "@/components/features/design-system/live-tsx-code";
import { cn } from "@/lib/utils";

const VARIANTS = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "link",
] as const;

const SIZES = ["xs", "sm", "default", "lg"] as const;
const ICON_SIZES = ["icon-xs", "icon-sm", "icon", "icon-lg"] as const;

type ButtonVariant = (typeof VARIANTS)[number];
type ButtonSize = (typeof SIZES)[number] | (typeof ICON_SIZES)[number];
type IconPosition = "none" | "leading" | "trailing";

export function ButtonWorkbench() {
  const [variant, setVariant] = useState<ButtonVariant>("default");
  const [size, setSize] = useState<ButtonSize>("default");
  const [iconPos, setIconPos] = useState<IconPosition>("trailing");
  const [disabled, setDisabled] = useState(false);

  const isIconOnly = size.startsWith("icon");

  const codeSnippet = buildSnippet({
    variant,
    size,
    iconPos,
    disabled,
    isIconOnly,
  });

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-xl border border-border/80 bg-card/80">
        <div className="grid divide-y divide-border/70 xl:grid-cols-[1.15fr_1fr] xl:divide-x xl:divide-y-0">
          <div className="bg-dot-surface flex min-h-56 flex-col justify-between p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Live Stage
              </span>
              <Badge
                variant="outline"
                className="rounded-md font-mono text-[10px] font-normal"
              >
                @base-ui/react/button
              </Badge>
            </div>

            <div className="flex flex-1 items-center justify-center py-8">
              <Button
                variant={variant}
                size={size}
                disabled={disabled}
                aria-label={isIconOnly ? "Add item" : undefined}
                onClick={() =>
                  toast("Button clicked", {
                    description: `variant="${variant}" · size="${size}"`,
                  })
                }
              >
                {isIconOnly ? (
                  <Plus />
                ) : (
                  <>
                    {iconPos === "leading" && (
                      <Sparkles data-icon="inline-start" />
                    )}
                    Ship feature
                    {iconPos === "trailing" && (
                      <ArrowRight data-icon="inline-end" />
                    )}
                  </>
                )}
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
              <span>Click for toast · Tab to inspect focus ring</span>
              <span>active:translate-y-px</span>
            </div>
          </div>

          <div className="flex flex-col gap-4 p-5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Controls
            </span>

            <div className="space-y-2">
              <label className="font-mono text-xs text-muted-foreground">
                variant
              </label>
              <div className="flex flex-wrap gap-1.5">
                {VARIANTS.map((v) => (
                  <ControlChip
                    key={v}
                    active={variant === v}
                    onClick={() => setVariant(v)}
                  >
                    {v}
                  </ControlChip>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-mono text-xs text-muted-foreground">
                size
              </label>
              <div className="flex flex-wrap gap-1.5">
                {[...SIZES, ...ICON_SIZES].map((s) => (
                  <ControlChip
                    key={s}
                    active={size === s}
                    onClick={() => setSize(s)}
                  >
                    {s}
                  </ControlChip>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div className="space-y-2">
                <label className="font-mono text-xs text-muted-foreground">
                  icon
                </label>
                <div className="flex gap-1.5">
                  {(["none", "leading", "trailing"] as const).map((pos) => (
                    <ControlChip
                      key={pos}
                      active={!isIconOnly && iconPos === pos}
                      disabled={isIconOnly}
                      onClick={() => setIconPos(pos)}
                    >
                      {pos}
                    </ControlChip>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-mono text-xs text-muted-foreground">
                  state
                </label>
                <div>
                  <ControlChip
                    active={disabled}
                    onClick={() => setDisabled((prev) => !prev)}
                  >
                    {disabled ? "disabled: true" : "disabled: false"}
                  </ControlChip>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border/70 p-4">
          <LiveTsxCode code={codeSnippet} filename="button-playground.tsx" />
        </div>
      </div>

      <div className="rounded-xl border border-border/80 bg-card/70 p-5">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold text-foreground">
              All Variants Matrix
            </h2>
            <p className="text-xs text-muted-foreground">
              Every documented variant across the four text sizes. If a prop is
              not in this story, it stays out of the public API.
            </p>
          </div>
          <span className="font-mono text-[11px] text-muted-foreground">
            6 variants × 4 sizes
          </span>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[500px] divide-y divide-border/60">
            {VARIANTS.map((v) => (
              <div
                key={v}
                className="grid grid-cols-[100px_1fr] items-center gap-4 py-3 first:pt-1 last:pb-1"
              >
                <span className="font-mono text-xs text-muted-foreground">
                  {v}
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {SIZES.map((s) => (
                    <Button key={s} variant={v} size={s}>
                      {s}
                    </Button>
                  ))}
                  <Button
                    variant={v}
                    size="icon-sm"
                    aria-label={`${v} icon button`}
                  >
                    <Plus />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ControlChip({
  active,
  disabled,
  onClick,
  children,
}: {
  active: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "cursor-pointer rounded-md border px-2 py-1 font-mono text-[11px] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-40",
        active
          ? "border-foreground/30 bg-foreground text-background"
          : "border-border/70 bg-background text-muted-foreground hover:border-foreground/20 hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

function buildSnippet({
  variant,
  size,
  iconPos,
  disabled,
  isIconOnly,
}: {
  variant: ButtonVariant;
  size: ButtonSize;
  iconPos: IconPosition;
  disabled: boolean;
  isIconOnly: boolean;
}): string {
  const props: string[] = [];
  if (variant !== "default") props.push(`variant="${variant}"`);
  if (size !== "default") props.push(`size="${size}"`);
  if (disabled) props.push("disabled");
  if (isIconOnly) props.push('aria-label="Add item"');

  const propStr = props.length > 0 ? ` ${props.join(" ")}` : "";

  if (isIconOnly) {
    return `import { Plus } from "lucide-react";\nimport { Button } from "@/components/ui/button";\n\n<Button${propStr}>\n  <Plus />\n</Button>`;
  }

  if (iconPos === "leading") {
    return `import { Sparkles } from "lucide-react";\nimport { Button } from "@/components/ui/button";\n\n<Button${propStr}>\n  <Sparkles data-icon="inline-start" />\n  Ship feature\n</Button>`;
  }

  if (iconPos === "trailing") {
    return `import { ArrowRight } from "lucide-react";\nimport { Button } from "@/components/ui/button";\n\n<Button${propStr}>\n  Ship feature\n  <ArrowRight data-icon="inline-end" />\n</Button>`;
  }

  return `import { Button } from "@/components/ui/button";\n\n<Button${propStr}>Ship feature</Button>`;
}
