export function SectionHeading({
  id,
  index,
  subtitle,
  children,
}: {
  id: string;
  index?: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div id={id} className="scroll-mt-20 space-y-1.5">
      <div className="flex items-center gap-3">
        {index && (
          <span className="font-mono text-xs tabular-nums text-muted-foreground">
            {index}
          </span>
        )}
        <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground">
          {children}
        </h2>
        <span aria-hidden="true" className="h-px flex-1 bg-border/70" />
      </div>
      {subtitle && (
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      )}
    </div>
  );
}
