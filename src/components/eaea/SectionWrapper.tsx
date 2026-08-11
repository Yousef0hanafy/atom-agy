interface SectionWrapperProps {
  children: React.ReactNode;
  id?: string;
  alt?: boolean;
  className?: string;
}

export function SectionWrapper({ children, id, alt = false, className = "" }: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`py-16 sm:py-20 lg:py-24 ${alt ? "bg-section-alt" : "bg-background"} ${className}`}
    >
      <div className="section-container">{children}</div>
    </section>
  );
}
