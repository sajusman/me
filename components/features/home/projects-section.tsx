import Link from "next/link";
import { ArrowUpRight, ExternalLink, Layers } from "lucide-react";

import { projects } from "@/lib/site";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SectionHeading } from "@/components/common/section-heading";

export function ProjectsSection() {
  const systemProject = projects.find((p) => p.kind === "system");
  const otherProjects = projects.filter((p) => p.kind !== "system");

  return (
    <section className="py-10">
      <SectionHeading
        id="projects"
        index="03"
        subtitle="Selected systems, platforms, and builds."
      >
        Projects & Systems
      </SectionHeading>

      <div className="mt-6 flex flex-col gap-4">
        {systemProject && systemProject.internalHref && (
          <Card className="group relative overflow-hidden border border-border/80 bg-card/90 ring-0 transition-colors hover:border-foreground/25">
            <div className="grid gap-6 p-5 sm:grid-cols-[1.2fr_1fr] sm:items-center sm:p-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <span className="flex size-7 items-center justify-center rounded-md border border-border/80 bg-muted/70 text-foreground">
                    <Layers className="size-3.5" />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    {systemProject.context}
                  </span>
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {systemProject.name}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {systemProject.description}
                </p>
                {systemProject.tags && (
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {systemProject.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="rounded-md font-mono text-[11px] font-normal"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
                <div className="pt-1">
                  <Button
                    size="sm"
                    nativeButton={false}
                    render={<Link href={systemProject.internalHref} />}
                  >
                    Open workbench
                    <ArrowUpRight className="size-3.5" />
                  </Button>
                </div>
              </div>

              <div className="bg-dot-surface flex flex-col gap-3 rounded-xl border border-border/80 bg-background/80 p-4">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  <span>Live Primitives</span>
                  <span>OKLCH Tokens</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Button size="xs" tabIndex={-1}>
                    Primary
                  </Button>
                  <Button size="xs" variant="secondary" tabIndex={-1}>
                    Secondary
                  </Button>
                  <Button size="xs" variant="outline" tabIndex={-1}>
                    Outline
                  </Button>
                  <Button size="xs" variant="ghost" tabIndex={-1}>
                    Ghost
                  </Button>
                </div>
                <div className="grid grid-cols-5 gap-1.5 pt-1">
                  <div className="h-6 rounded-md border border-border/80 bg-background" title="--background" />
                  <div className="h-6 rounded-md border border-border/80 bg-muted" title="--muted" />
                  <div className="h-6 rounded-md border border-border/80 bg-secondary" title="--secondary" />
                  <div className="h-6 rounded-md bg-primary" title="--primary" />
                  <div className="h-6 rounded-md bg-destructive/80" title="--destructive" />
                </div>
                <div className="flex items-center justify-between border-t border-border/60 pt-2 font-mono text-[10px] text-muted-foreground">
                  <span>components/ui/*</span>
                  <span>Static shell · use cache</span>
                </div>
              </div>
            </div>
          </Card>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          {otherProjects.map((project) => (
            <Card
              key={project.name}
              className="project-card relative overflow-visible border border-border/80 bg-card/80 ring-0 transition-colors hover:border-foreground/25"
            >
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="flex items-center gap-2 text-base font-semibold">
                    {project.name}
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Visit ${project.name}`}
                        className="rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2"
                      >
                        <ExternalLink aria-hidden="true" className="size-3.5" />
                      </a>
                    )}
                  </CardTitle>
                  {project.award && (
                    <Badge className="shrink-0 rounded-md font-mono text-[10px]">
                      {project.award}
                    </Badge>
                  )}
                </div>
                <CardDescription className="font-mono text-xs">
                  {project.context}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col justify-between gap-3">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                {project.tags && (
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="rounded-md font-mono text-[10px] font-normal"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
              {project.url && (
                <div
                  aria-hidden="true"
                  className="project-preview pointer-events-none absolute top-[calc(100%+0.75rem)] left-1/2 z-20 hidden w-[min(480px,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-xl border border-border bg-card opacity-0 shadow-2xl sm:block"
                >
                  <div className="flex items-center gap-1.5 border-b border-border/70 bg-muted/60 px-3 py-2">
                    <span className="size-2 rounded-full bg-muted-foreground/30" />
                    <span className="size-2 rounded-full bg-muted-foreground/30" />
                    <span className="size-2 rounded-full bg-muted-foreground/30" />
                    <span className="ml-2 truncate font-mono text-[10px] text-muted-foreground">
                      {project.url.replace(/^https?:\/\//, "")}
                    </span>
                  </div>
                  <div className="h-[270px] overflow-hidden">
                    <iframe
                      src={project.url}
                      title={`${project.name} website preview`}
                      tabIndex={-1}
                      loading="lazy"
                      sandbox="allow-scripts"
                      className="h-[720px] w-[1280px] origin-top-left scale-[0.375] border-0 bg-white"
                    />
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
