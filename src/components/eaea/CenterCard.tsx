interface CenterCardProps {
  nameAr: string;
  nameEn: string;
  abbr: string;
  year: number;
  location: string;
  description: string;
}

export function CenterCard({ nameAr, nameEn, abbr, year, location, description }: CenterCardProps) {
  return (
    <div className="flex h-full flex-col bg-card p-6">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <span className="text-xs font-medium tracking-wide text-gold">{abbr}</span>
          <h3 className="mt-1 text-xl font-bold text-foreground">{nameAr}</h3>
          <p className="mt-0.5 text-sm text-muted-foreground" dir="ltr">{nameEn}</p>
        </div>
        <span className="shrink-0 rounded-full bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
          {year}
        </span>
      </div>
      <p className="mb-4 text-xs text-muted-foreground">{location}</p>
      <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
