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
    <div className={`mb-6 ${centered ? "text-center" : ""} ${className}`}>
      <h2
        className={`text-lg font-bold sm:text-xl lg:text-[1.375rem] ${
          light ? "text-white" : "text-primary"
        }`}
      >
        {title}
      </h2>
      {!centered && <div className="gold-line mt-2.5" aria-hidden="true" />}
      {centered && <div className="gold-line mt-2.5 mx-auto" aria-hidden="true" />}
      {subtitle && (
        <p
          className={`mt-2 text-[0.8125rem] leading-relaxed ${
            light ? "text-white/60" : "text-muted-foreground"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
