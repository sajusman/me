"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Box,
  Layers,
  PanelLeft,
  Palette,
  Search,
  Sparkles,
  X,
} from "lucide-react";

import {
  COMPONENT_CATEGORIES,
  COMPONENT_REGISTRY,
  FOUNDATION_NAV,
} from "@/lib/design-system-registry";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

function SidebarTree({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const [query, setQuery] = useState("");

  const normalized = query.trim().toLowerCase();

  const grouped = useMemo(() => {
    return COMPONENT_CATEGORIES.map((category) => ({
      category,
      items: COMPONENT_REGISTRY.filter((item) => {
        if (item.category !== category) return false;
        if (!normalized) return true;
        return (
          item.name.toLowerCase().includes(normalized) ||
          item.category.toLowerCase().includes(normalized) ||
          item.slug.toLowerCase().includes(normalized)
        );
      }),
    })).filter((group) => group.items.length > 0);
  }, [normalized]);

  const matchedFoundations = useMemo(() => {
    if (!normalized) return [...FOUNDATION_NAV];
    return FOUNDATION_NAV.filter((item) =>
      item.label.toLowerCase().includes(normalized),
    );
  }, [normalized]);

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className="flex size-6 items-center justify-center rounded-md border border-border/80 bg-muted/70 text-foreground">
            <Layers className="size-3.5" />
          </span>
          <span className="text-xs font-semibold tracking-tight text-foreground">
            Design System
          </span>
        </div>
        <Badge
          variant="secondary"
          className="h-5 rounded-md px-1.5 font-mono text-[10px] font-normal"
        >
          {COMPONENT_REGISTRY.length}
        </Badge>
      </div>

      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter components..."
          aria-label="Filter design system components"
          className="h-8 w-full rounded-lg border border-border/80 bg-background pr-7 pl-8 text-xs text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear filter"
            className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded p-0.5 text-muted-foreground hover:text-foreground"
          >
            <X className="size-3" />
          </button>
        )}
      </div>

      <nav
        aria-label="Design system components"
        className="flex flex-1 flex-col gap-5 overflow-y-auto pr-1"
      >
        {matchedFoundations.length > 0 && (
          <div className="space-y-1">
            <p className="px-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              Foundations
            </p>
            <div className="flex flex-col gap-0.5">
              {matchedFoundations.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    className={cn(
                      "flex items-center justify-between rounded-lg px-2 py-1.5 text-xs font-medium transition-colors",
                      active
                        ? "bg-muted text-foreground ring-1 ring-border/70"
                        : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                    )}
                  >
                    <span className="flex items-center gap-2">
                      {item.href.endsWith("tokens") ? (
                        <Palette className="size-3.5 opacity-75" />
                      ) : (
                        <Sparkles className="size-3.5 opacity-75" />
                      )}
                      {item.label}
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {item.badge}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {grouped.map((group) => (
          <div key={group.category} className="space-y-1">
            <p className="px-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              {group.category}
            </p>
            <div className="flex flex-col gap-0.5">
              {group.items.map((item) => {
                const href = `/design-system/components/${item.slug}`;
                const active = pathname === href;
                return (
                  <Link
                    key={item.slug}
                    href={href}
                    onClick={onNavigate}
                    className={cn(
                      "flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-medium transition-colors",
                      active
                        ? "bg-muted text-foreground ring-1 ring-border/70"
                        : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                    )}
                  >
                    <Box
                      className={cn(
                        "size-3.5 shrink-0",
                        active ? "text-foreground" : "opacity-60",
                      )}
                    />
                    <span className="truncate">{item.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}

        {matchedFoundations.length === 0 && grouped.length === 0 && (
          <p className="px-2 py-4 text-xs text-muted-foreground">
            No matching components.
          </p>
        )}
      </nav>

      <div className="border-t border-border/70 pt-3">
        <Link
          href="/blog/the-art-of-building-a-design-system"
          onClick={onNavigate}
          className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
        >
          <BookOpen className="size-3.5 shrink-0" />
          <span className="truncate">Read the design system essay</span>
        </Link>
      </div>
    </div>
  );
}

export function DesignSystemSidebar() {
  return (
    <aside className="hidden w-60 shrink-0 lg:block">
      <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-xl border border-border/80 bg-card/70 p-3.5">
        <SidebarTree />
      </div>
    </aside>
  );
}

export function MobileDesignSystemNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const currentLabel = useMemo(() => {
    const foundFoundation = FOUNDATION_NAV.find((f) => f.href === pathname);
    if (foundFoundation) return foundFoundation.label;
    const foundComponent = COMPONENT_REGISTRY.find(
      (c) => `/design-system/components/${c.slug}` === pathname,
    );
    return foundComponent?.name ?? "Overview";
  }, [pathname]);

  return (
    <div className="mb-6 flex items-center justify-between rounded-xl border border-border/80 bg-card/80 px-3 py-2 lg:hidden">
      <div className="flex items-center gap-2 text-xs">
        <span className="font-mono text-muted-foreground">System /</span>
        <span className="font-medium text-foreground">{currentLabel}</span>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={
            <Button variant="outline" size="xs" className="gap-1.5">
              <PanelLeft className="size-3.5" />
              Components
            </Button>
          }
        />
        <SheetContent side="left" className="w-72 p-4">
          <SheetHeader className="sr-only">
            <SheetTitle>Design System Navigation</SheetTitle>
          </SheetHeader>
          <SidebarTree onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
    </div>
  );
}
