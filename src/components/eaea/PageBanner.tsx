interface PageBannerProps {
  title: string;
  titleEn?: string;
  breadcrumb?: { label: string; href: string }[];
}

export function PageBanner({ title, titleEn, breadcrumb }: PageBannerProps) {
  return (
    <>
      <div className="bg-primary py-16 sm:py-20 lg:py-24">
        <div className="section-container">
          <h1 className="text-3xl font-bold text-white sm:text-4xl lg:text-[2.75rem]">
            {title}
          </h1>
          {titleEn && (
            <p className="mt-2 text-sm font-medium text-white/50" dir="ltr">
              {titleEn}
            </p>
          )}
          <div className="gold-line mt-5" />
        </div>
      </div>
      {breadcrumb && breadcrumb.length > 0 && (
        <div className="border-b border-border bg-background">
          <nav className="section-container py-3" aria-label="التنقل التفصيلي">
            <ol className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <li>
                <a href="/" className="transition-colors hover:text-primary">
                  الرئيسية
                </a>
              </li>
              {breadcrumb.map((item, i) => (
                <li key={item.href} className="flex items-center gap-1.5">
                  <span className="text-border" aria-hidden="true">/</span>
                  {i === breadcrumb.length - 1 ? (
                    <span className="text-foreground">{item.label}</span>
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
