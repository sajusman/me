import Link from "next/link";
import { Mail, Rss } from "lucide-react";

import { site } from "@/lib/site";
import { GithubIcon, LinkedinIcon } from "@/components/common/brand-icons";

const YEAR = new Date().getFullYear();

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6">
        <div className="space-y-1">
          <p className="text-sm text-foreground">
            © {YEAR} {site.name}
          </p>
          <p className="text-xs text-muted-foreground">
            Built with Next.js Cache Components, Base UI, and semantic OKLCH
            tokens.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
          <Link
            href="/design-system"
            className="text-xs font-medium transition-colors hover:text-foreground"
          >
            Design System
          </Link>
          <Link
            href="/blog"
            className="text-xs font-medium transition-colors hover:text-foreground"
          >
            Writing
          </Link>
          <a
            href="/feed.xml"
            aria-label="RSS Feed"
            className="transition-colors hover:text-foreground"
          >
            <Rss className="size-4" />
          </a>
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="transition-colors hover:text-foreground"
          >
            <GithubIcon className="size-[1.05rem]" />
          </a>
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="transition-colors hover:text-foreground"
          >
            <LinkedinIcon className="size-[1.05rem]" />
          </a>
          <a
            href={site.links.email}
            aria-label="Email"
            className="transition-colors hover:text-foreground"
          >
            <Mail className="size-[1.05rem]" />
          </a>
        </div>
      </div>
    </footer>
  );
}
