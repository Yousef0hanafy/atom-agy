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
      className={`py-12 sm:py-14 lg:py-16 ${alt ? "bg-section-alt" : "bg-background"} ${className}`}
    >
      <div className="section-container">{children}</div>
    </section>
  );
}
