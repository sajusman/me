import { GraduationCap } from "lucide-react";

import { education, experience } from "@/lib/site";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/common/section-heading";

export function ExperienceSection() {
  return (
    <section className="py-10">
      <SectionHeading
        id="experience"
        index="02"
        subtitle="Six years shipping consumer products, browser extensions, enterprise SaaS, and AI systems."
      >
        Experience
      </SectionHeading>

      <div className="mt-8 flex flex-col gap-10">
        {experience.map((job, idx) => (
          <article
            key={job.company}
            className="relative border-l border-border pl-6"
          >
            <span
              aria-hidden="true"
              className={
                idx === 0
                  ? "absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-foreground ring-4 ring-background"
                  : "absolute -left-[4.5px] top-1.5 size-2 rounded-full border border-border bg-muted-foreground/60 ring-4 ring-background"
              }
            />

            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {job.company}
                </h3>
                <span className="text-sm font-medium text-muted-foreground">
                  {job.role}
                </span>
              </div>
              <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
                {job.period}
              </span>
            </div>

            <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-muted-foreground">
                {job.location}
              </span>
              <div className="flex flex-wrap gap-1">
                {job.stack.map((tech) => (
                  <Badge
                    key={tech}
                    variant="outline"
                    className="h-5 rounded-md border-border/70 px-1.5 font-mono text-[10px] font-normal text-muted-foreground"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <ul className="mt-4 flex flex-col gap-2.5">
              {job.highlights.map((point) => (
                <li
                  key={point.lead}
                  className="relative pl-4 text-sm leading-relaxed text-muted-foreground before:absolute before:left-0 before:top-[0.62rem] before:size-1 before:rounded-full before:bg-foreground/45"
                >
                  <span className="font-medium text-foreground">
                    {point.lead}:
                  </span>{" "}
                  {point.text}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="mt-10 flex flex-col gap-2 rounded-xl border border-border/80 bg-card/60 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/80 bg-muted/60 text-muted-foreground">
            <GraduationCap className="size-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-foreground">
              {education.degree}
            </p>
            <p className="text-xs text-muted-foreground">
              {education.institution}
            </p>
          </div>
        </div>
        <span className="pl-11 font-mono text-xs text-muted-foreground sm:pl-0">
          {education.location}
        </span>
      </div>
    </section>
  );
}
