import Link from "next/link";
import { ArrowRight, Layers, Mail, MapPin } from "lucide-react";

import { impactMetrics, site } from "@/lib/site";
import { GithubIcon, LinkedinIcon } from "@/components/common/brand-icons";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative pt-14 pb-12 sm:pt-20 sm:pb-16">
      <div
        aria-hidden="true"
        className="bg-dot-surface pointer-events-none absolute -inset-x-6 -top-8 -z-10 h-72 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_72%)]"
      />

      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border/80 bg-card px-3 py-1 text-xs text-muted-foreground shadow-2xs">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <span>Senior Software Engineer</span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <MapPin className="size-3.5" />
            {site.location}
          </span>
        </div>

        <div className="space-y-3">
          <h1 className="text-balance text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
            {site.name}
          </h1>
          <p className="max-w-2xl text-pretty text-lg font-medium leading-snug text-foreground/90 sm:text-xl">
            {site.tagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <Button
            size="lg"
            nativeButton={false}
            render={<Link href="/design-system" />}
          >
            <Layers className="size-4" />
            Explore design system
          </Button>
          <Button
            size="lg"
            variant="outline"
            nativeButton={false}
            render={<Link href="/blog" />}
          >
            Read writing
            <ArrowRight className="size-4" />
          </Button>
          <Button
            size="lg"
            variant="ghost"
            nativeButton={false}
            render={<a href={site.links.email} />}
          >
            <Mail className="size-4" />
            Get in touch
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-foreground"
          >
            <GithubIcon className="size-3.5" />
            github.com/sajusman
          </a>
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-foreground"
          >
            <LinkedinIcon className="size-3.5" />
            in/usman-sajjad21
          </a>
          <a
            href={site.links.email}
            className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-foreground"
          >
            <Mail className="size-3.5" />
            {site.email}
          </a>
        </div>

        <div className="mt-4 grid grid-cols-2 divide-y divide-border/70 overflow-hidden rounded-xl border border-border/80 bg-card/80 shadow-2xs sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {impactMetrics.map((metric) => (
            <div key={metric.label} className="flex flex-col gap-1 p-4">
              <span className="font-mono text-2xl font-semibold tracking-tight tabular-nums text-foreground">
                {metric.value}
              </span>
              <span className="text-xs font-medium text-foreground/90">
                {metric.label}
              </span>
              <span className="text-[11px] leading-relaxed text-muted-foreground">
                {metric.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
