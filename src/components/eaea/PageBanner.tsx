import Link from 'next/link';

interface PageBannerProps {
  title: string;
  titleEn?: string;
  breadcrumb?: { label: string; href: string }[];
}

export function PageBanner({ title, titleEn, breadcrumb }: PageBannerProps) {
  return (
    <>
      <div className="bg-primary py-6 sm:py-8 lg:py-9">
        <div className="section-container">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-white sm:text-[1.5rem]">
                {title}
              </h1>
              {titleEn && (
                <p className="institutional-subtitle mt-0.5 text-white/35" dir="ltr">
                  {titleEn}
                </p>
              )}
            </div>
          </div>
          <div className="gold-line mt-3" />
        </div>
      </div>
      {breadcrumb && breadcrumb.length > 0 && (
        <div className="border-b border-border bg-background">
          <nav className="section-container py-2" aria-label="التنقل التفصيلي">
            <ol className="flex items-center gap-1.5 text-[0.75rem] text-muted-foreground">
              <li>
                <Link href="/" className="transition-colors hover:text-primary">
                  الرئيسية
                </Link>
              </li>
              {breadcrumb.map((item, i) => (
                <li key={item.href} className="flex items-center gap-1.5">
                  <span className="text-border" aria-hidden="true">‏‹‏</span>
                  {i === breadcrumb.length - 1 ? (
                    <span aria-current="page" className="text-foreground/70">{item.label}</span>
                  ) : (
                    <Link href={item.href} className="transition-colors hover:text-primary">
                      {item.label}
                    </Link>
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
