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

      {/* International Partners */}
      <SectionWrapper id="international">
        <SectionHeading title="الشراكات الدولية" />

        <div className="mx-auto max-w-4xl">
          {international.map((partner, i) => (
            <article
              key={partner.nameEn}
              className={`py-5 ${
                i < international.length - 1 ? 'border-b border-border' : ''
              }`}
            >
              <h3 className="text-[0.9375rem] font-semibold text-foreground">
                {partner.nameAr}
              </h3>
              <p className="mt-0.5 text-[0.6875rem] text-muted-foreground" dir="ltr">
                {partner.nameEn}
              </p>
              {partner.country && (
                <span className="mt-1.5 inline-block bg-section-alt px-2 py-px text-[0.6875rem] text-muted-foreground">
                  {partner.country}
                </span>
              )}
              <p className="mt-2.5 text-[0.8125rem] leading-[1.8] text-foreground/75">
                {partner.description}
              </p>
              {partner.projects && partner.projects.length > 0 && (
                <ul className="mt-2 space-y-1">
                  {partner.projects.map((project) => (
                    <li
                      key={project}
                      className="flex items-start gap-2 text-[0.8125rem] text-foreground/70"
                    >
                      <span
                        className="mt-1.5 block h-1.5 w-1.5 shrink-0 bg-gold"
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

      {/* Local Partners */}
      <SectionWrapper id="local" alt>
        <SectionHeading title="الشراكات المحلية" />

        <div className="mx-auto max-w-4xl sm:grid sm:grid-cols-2 sm:gap-x-8">
          {local.map((partner, i) => (
            <article
              key={partner.nameEn}
              className={`py-5 ${
                i < local.length - 1 ? 'border-b border-border' : ''
              }`}
            >
              <h3 className="text-[0.9375rem] font-semibold text-foreground">
                {partner.nameAr}
              </h3>
              <p className="mt-0.5 text-[0.6875rem] text-muted-foreground" dir="ltr">
                {partner.nameEn}
              </p>
              {partner.country && (
                <span className="mt-1.5 inline-block bg-background px-2 py-px text-[0.6875rem] text-muted-foreground">
                  {partner.country}
                </span>
              )}
              <p className="mt-2.5 text-[0.8125rem] leading-[1.8] text-foreground/75">
                {partner.description}
              </p>
              {partner.projects && partner.projects.length > 0 && (
                <ul className="mt-2 space-y-1">
                  {partner.projects.map((project) => (
                    <li
                      key={project}
                      className="flex items-start gap-2 text-[0.8125rem] text-foreground/70"
                    >
                      <span
                        className="mt-1.5 block h-1.5 w-1.5 shrink-0 bg-gold"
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
