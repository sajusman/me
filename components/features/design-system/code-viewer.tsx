"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CodeTab = {
  id: string;
  label: string;
  filename: string;
  raw: string;
  html: string;
};

/**
 * Code viewer styled identically to the blog's `rehype-pretty-code` blocks
 * (`bg-muted/40`, `rounded-lg border`, `github-light` / `github-dark`, `text-sm`),
 * with Usage / Source tabs and one-click copy.
 */
export function VsCodeBlock({
  tabs,
  defaultTabId,
}: {
  tabs: CodeTab[];
  defaultTabId?: string;
}) {
  const [activeId, setActiveId] = useState(defaultTabId ?? tabs[0]?.id ?? "");
  const [copied, setCopied] = useState(false);

  const activeTab = tabs.find((t) => t.id === activeId) ?? tabs[0];
  if (!activeTab) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeTab.raw);
      setCopied(true);
      toast.success(`Copied ${activeTab.filename}`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy to clipboard");
    }
  };

  return (
    <div className="overflow-hidden rounded-lg border bg-muted/40">
      <div className="flex items-center justify-between gap-2 border-b px-4 py-2">
        <div className="flex min-w-0 items-center gap-1 overflow-x-auto">
          {tabs.length > 1 ? (
            tabs.map((tab) => {
              const isActive = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveId(tab.id)}
                  className={cn(
                    "shrink-0 cursor-pointer rounded-md px-2 py-0.5 text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive
                      ? "bg-background text-foreground shadow-2xs ring-1 ring-border/70"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {tab.label}
                </button>
              );
            })
          ) : (
            <span className="truncate font-mono text-xs font-medium text-muted-foreground">
              {activeTab.filename}
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          {tabs.length > 1 && (
            <span className="hidden font-mono text-xs text-muted-foreground sm:inline">
              {activeTab.filename}
            </span>
          )}
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={handleCopy}
            className="h-6 gap-1 font-mono text-xs text-muted-foreground hover:text-foreground"
          >
            {copied ? (
              <>
                <Check className="size-3 text-emerald-500" />
                Copied
              </>
            ) : (
              <>
                <Copy className="size-3" />
                Copy
              </>
            )}
          </Button>
        </div>
      </div>

      <div
        className="shiki-code max-h-[460px] overflow-auto"
        dangerouslySetInnerHTML={{ __html: activeTab.html }}
      />
    </div>
  );
}
