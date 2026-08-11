import type { Metadata } from 'next';
import { PageBanner } from '@/components/eaea/PageBanner';
import { SectionWrapper } from '@/components/eaea/SectionWrapper';
import { SectionHeading } from '@/components/eaea/SectionHeading';
import { partners } from '@/data/partners';

export const metadata: Metadata = {
  title: 'التعاون الدولي والمحلي',
};

export default function PartnershipsPage() {
  const international = partners.filter((p) => p.type === 'international');
  const local = partners.filter((p) => p.type === 'local');

  return (
    <>
      <PageBanner
        title="التعاون الدولي والمحلي"
        titleEn="Partnerships"
        breadcrumb={[{ label: 'التعاون', href: '/partnerships' }]}
      />

      {/* ── Section 1: International Partners ──────────────────── */}
      <SectionWrapper id="international">
        <SectionHeading title="الشراكات الدولية" />

        <div className="mx-auto max-w-4xl">
          {international.map((partner, i) => (
            <article
              key={partner.nameEn}
              className={`py-6 sm:py-8 ${
                i < international.length - 1 ? 'border-b border-border' : ''
              }`}
            >
              <h3 className="text-lg font-semibold text-foreground">
                {partner.nameAr}
              </h3>
              <p className="mt-0.5 text-sm text-muted-foreground" dir="ltr">
                {partner.nameEn}
              </p>
              {partner.country && (
                <span className="mt-2 inline-block rounded bg-section-alt px-2 py-0.5 text-xs font-medium text-muted-foreground">
                  {partner.country}
                </span>
              )}
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {partner.description}
              </p>
              {partner.projects && partner.projects.length > 0 && (
                <ul className="mt-3 space-y-1">
                  {partner.projects.map((project) => (
                    <li
                      key={project}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <span
                        className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                        aria-hidden="true"
                      />
                      {project}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </SectionWrapper>

      {/* ── Section 2: Local Partners ──────────────────────────── */}
      <SectionWrapper id="local" alt>
        <SectionHeading title="الشراكات المحلية" />

        <div className="mx-auto max-w-4xl sm:grid sm:grid-cols-2 sm:gap-x-8">
          {local.map((partner, i) => (
            <article
              key={partner.nameEn}
              className={`py-6 sm:py-8 ${
                i < local.length - 1 ? 'border-b border-border' : ''
              }`}
            >
              <h3 className="text-lg font-semibold text-foreground">
                {partner.nameAr}
              </h3>
              <p className="mt-0.5 text-sm text-muted-foreground" dir="ltr">
                {partner.nameEn}
              </p>
              {partner.country && (
                <span className="mt-2 inline-block rounded bg-background px-2 py-0.5 text-xs font-medium text-muted-foreground">
                  {partner.country}
                </span>
              )}
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {partner.description}
              </p>
              {partner.projects && partner.projects.length > 0 && (
                <ul className="mt-3 space-y-1">
                  {partner.projects.map((project) => (
                    <li
                      key={project}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <span
                        className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                        aria-hidden="true"
                      />
                      {project}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}
