interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  centered = true,
  light = false,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`mb-8 ${centered ? "text-center" : ""} ${className}`}>
      <h2
        className={`text-xl font-bold sm:text-2xl lg:text-[1.625rem] ${
          light ? "text-white" : "text-primary"
        }`}
      >
        {title}
      </h2>
      {!centered && <div className="gold-line mt-3" aria-hidden="true" />}
      {centered && <div className="gold-line mt-3 mx-auto" aria-hidden="true" />}
      {subtitle && (
        <p
          className={`mt-3 text-[0.875rem] leading-relaxed sm:text-[0.9375rem] ${
            light ? "text-white/60" : "text-muted-foreground"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
