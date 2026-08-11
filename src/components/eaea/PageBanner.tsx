interface PageBannerProps {
  title: string;
  titleEn?: string;
  breadcrumb?: { label: string; href: string }[];
}

export function PageBanner({ title, titleEn, breadcrumb }: PageBannerProps) {
  return (
    <>
      <div className="bg-primary py-8 sm:py-10 lg:py-12">
        <div className="section-container">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-white sm:text-[1.75rem]">
                {title}
              </h1>
              {titleEn && (
                <p className="mt-1 text-[0.75rem] font-medium text-white/40" dir="ltr">
                  {titleEn}
                </p>
              )}
            </div>
          </div>
          <div className="gold-line mt-4" />
        </div>
      </div>
      {breadcrumb && breadcrumb.length > 0 && (
        <div className="border-b border-border bg-background">
          <nav className="section-container py-2.5" aria-label="التنقل التفصيلي">
            <ol className="flex items-center gap-1.5 text-[0.75rem] text-muted-foreground">
              <li>
                <a href="/" className="transition-colors hover:text-primary">
                  الرئيسية
                </a>
              </li>
              {breadcrumb.map((item, i) => (
                <li key={item.href} className="flex items-center gap-1.5">
                  <span className="text-border" aria-hidden="true">/</span>
                  {i === breadcrumb.length - 1 ? (
                    <span className="text-foreground/70">{item.label}</span>
                  ) : (
                    <a href={item.href} className="transition-colors hover:text-primary">
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </div>
      )}
    </>
  );
}
