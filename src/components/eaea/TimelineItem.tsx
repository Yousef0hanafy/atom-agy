interface TimelineItemProps {
  year: string;
  event: string;
  isLast?: boolean;
}

export function TimelineItem({ year, event, isLast = false }: TimelineItemProps) {
  return (
    <div className="relative flex gap-5 sm:gap-8">
      <div className="flex flex-col items-center">
        <div className="flex h-6 w-6 shrink-0 items-center justify-center border-2 border-primary bg-background">
          <div className="h-1.5 w-1.5 bg-gold" />
        </div>
        {!isLast && <div className="w-px flex-1 bg-border" />}
      </div>
      <div className={`pb-8 ${isLast ? "pb-0" : ""}`}>
        <span className="inline-block bg-primary/[0.06] px-2 py-0.5 text-[0.6875rem] font-bold text-primary">
          {year}
        </span>
        <p className="mt-2 text-[0.875rem] leading-[1.85] text-foreground/85">{event}</p>
      </div>
    </div>
  );
}
