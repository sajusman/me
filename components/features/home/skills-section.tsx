import { skills } from "@/lib/site";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/common/section-heading";

export function SkillsSection() {
  return (
    <section className="py-10">
      <SectionHeading
        id="skills"
        index="01"
        subtitle="Tools I reach for in production across UI systems, AI pipelines, and cloud backends."
      >
        Capabilities
      </SectionHeading>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {skills.map((group) => (
          <div
            key={group.label}
            className="flex flex-col gap-3.5 rounded-xl border border-border/80 bg-card/70 p-4 transition-colors hover:border-foreground/20"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold tracking-tight text-foreground">
                  {group.label}
                </h3>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {group.description}
                </p>
              </div>
              <span className="shrink-0 rounded-md border border-border/70 bg-muted/50 px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-muted-foreground">
                {group.items.length}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <Badge
                  key={item}
                  variant="secondary"
                  className="rounded-md border border-border/50 bg-secondary/70 px-2 py-0.5 font-normal text-foreground/85 transition-colors hover:border-border hover:bg-secondary"
                >
                  {item}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
