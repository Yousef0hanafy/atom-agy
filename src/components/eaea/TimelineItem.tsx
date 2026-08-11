interface TimelineItemProps {
  year: string;
  event: string;
  isLast?: boolean;
}

export function TimelineItem({ year, event, isLast = false }: TimelineItemProps) {
  return (
    <div className="relative flex gap-5 sm:gap-8">
      <div className="flex flex-col items-center">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-background">
          <div className="h-2 w-2 rounded-full bg-gold" />
        </div>
        {!isLast && <div className="w-px flex-1 bg-border" />}
      </div>
      <div className={`pb-10 ${isLast ? "pb-0" : ""}`}>
        <span className="inline-block rounded bg-primary/5 px-2 py-0.5 text-xs font-bold text-primary">
          {year}
        </span>
        <p className="mt-2 text-sm leading-relaxed text-foreground">{event}</p>
      </div>
    </div>
  );
}
