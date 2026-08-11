interface FacilityBlockProps {
  name: string;
  nameEn: string;
  location: string;
  description: string;
  specs: string[];
  reverse?: boolean;
}

export function FacilityBlock({ name, nameEn, location, description, specs, reverse = false }: FacilityBlockProps) {
  return (
    <div
      className={`flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-12 ${
        reverse ? "lg:flex-row-reverse" : ""
      }`}
    >
      <div className="flex-1">
        <span className="text-xs font-medium tracking-wide text-gold" dir="ltr">
          {nameEn}
      </span>
        <h3 className="mt-1 text-xl font-bold text-foreground">{name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{location}</p>
        <p className="mt-4 text-sm leading-relaxed text-foreground">{description}</p>
      </div>
      <div className="w-full lg:w-80 shrink-0">
        <div className="rounded-lg bg-section-alt p-5">
          <h4 className="mb-3 text-xs font-semibold tracking-wide text-primary">
            أبرز المواصفات
          </h4>
          <ul className="space-y-2">
            {specs.map((spec, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                {spec}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
