"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navItems } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function HeaderNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="hidden items-center gap-0.5 md:flex">
      {navItems.map((item) => {
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : !item.href.startsWith("/#") && pathname.startsWith(item.href);

        return (
          <Button
            key={item.href}
            variant="ghost"
            size="sm"
            nativeButton={false}
            className={cn(
              "text-muted-foreground transition-colors hover:text-foreground",
              isActive && "bg-muted/80 text-foreground",
            )}
            render={<Link href={item.href} />}
          >
            {item.label}
          </Button>
        );
      })}
    </nav>
  );
}
