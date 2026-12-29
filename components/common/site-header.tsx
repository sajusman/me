import Link from "next/link";

import { site } from "@/lib/site";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { HeaderNav } from "@/components/common/header-nav";
import { Button } from "@/components/ui/button";
import { GithubIcon, LinkedinIcon } from "@/components/common/brand-icons";
import { MobileNav } from "@/components/common/mobile-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-semibold tracking-tight"
        >
          <span className="flex size-7 items-center justify-center rounded-md border border-border/80 bg-primary font-mono text-[11px] font-bold tracking-wider text-primary-foreground transition-transform duration-150 group-hover:scale-[1.03]">
            {site.initials}
          </span>
          <span className="hidden text-sm sm:inline">{site.name}</span>
        </Link>

        <HeaderNav />

        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="hidden sm:inline-flex"
            aria-label="GitHub"
            nativeButton={false}
            render={
              <a
                href={site.links.github}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <GithubIcon className="size-[1.1rem]" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="hidden sm:inline-flex"
            aria-label="LinkedIn"
            nativeButton={false}
            render={
              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <LinkedinIcon className="size-[1.1rem]" />
          </Button>
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
