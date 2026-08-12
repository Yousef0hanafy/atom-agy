import Link from 'next/link';

/**
 * Contextual entity link — used inline within editorial prose.
 * Renders as a subtle inline link with the entity name, not a card.
 * Use sparingly: only when the entity is contextually relevant to the sentence.
 */
interface EntityLinkProps {
  href: string;
  children: React.ReactNode;
}

export function EntityLink({ href, children }: EntityLinkProps) {
  return (
    <Link
      href={href}
      className="font-medium text-primary/85 underline decoration-primary/20 underline-offset-2 transition-colors hover:decoration-primary/50 hover:text-primary"
    >
      {children}
    </Link>
  );
}

/**
 * Section-level navigation block: "المنشآت التابعة", "الخدمات المرتبطة", etc.
 * Used at the bottom of detail pages as a meaningful next step.
 */
interface NextStepsProps {
  title: string;
  items: { label: string; href: string; description?: string }[];
}

export function NextSteps({ title, items }: NextStepsProps) {
  return (
    <div className="mt-12 border-t-2 border-primary/10 pt-8">
      <h3 className="text-[0.875rem] font-bold text-primary">
        {title}
      </h3>
      <div className="mt-4 space-y-3">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group block border border-border p-3.5 transition-colors hover:border-primary/15 hover:bg-section-alt/50 sm:p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="text-[0.8125rem] font-semibold text-foreground group-hover:text-primary">
                  {item.label}
                </h4>
                {item.description && (
                  <p className="mt-1 text-[0.75rem] leading-[1.75] text-muted-foreground">
                    {item.description}
                  </p>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
