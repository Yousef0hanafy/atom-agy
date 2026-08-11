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
      className={`py-10 sm:py-12 lg:py-14 ${alt ? "bg-section-alt" : "bg-background"} ${className}`}
    >
      <div className="section-container">{children}</div>
    </section>
  );
}
