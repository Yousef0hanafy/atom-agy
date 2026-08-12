import type { Metadata } from 'next';
import { PageBanner } from '@/components/eaea/PageBanner';
import { SectionWrapper } from '@/components/eaea/SectionWrapper';
import { partners } from '@/data/partners';

export const metadata: Metadata = {
  title: 'التعاون الدولي والمحلي',
  description:
    'الشراكات الدولية والمحلية لهيئة الطاقة الذرية مع الوكالة الدولية للطاقة الذرية (IAEA) وشركات هندسية وجامعات ومؤسسات وطنية.',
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

      {/* ═══════════════════════════════════════════════════════════
         EDITORIAL CONTEXT: Why cooperation matters
      ═══════════════════════════════════════════════════════════ */}
      <SectionWrapper>
        <div className="mx-auto max-w-3xl">
          <div className="space-y-4 text-[0.875rem] leading-[1.9] text-foreground/85">
            <p>
              تعتمد الهيئة على شبكة واسعة من الشراكات الدولية والمحلية لتعزيز قدراتها
              البحثية والإنتاجية. يشمل التعاون الوكالة الدولية للطاقة الذرية (IAEA)
              كشريك استراتيجي، وشركات هندسية رائدة في تصميم وتنفيذ المنشآت النووية،
              بالإضافة إلى جامعات ومؤسسات وطنية في إطار بناء القدرات البشرية.
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* International Partners */}
      <SectionWrapper alt>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-[0.9375rem] font-bold text-primary">
            الشراكات الدولية
          </h2>
          <div className="gold-line mt-2.5" aria-hidden="true" />

          <div className="mt-6 space-y-6">
            {international.map((partner) => (
              <article
                key={partner.nameEn}
                className="border-b border-border pb-6 last:border-b-0 last:pb-0"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-[0.875rem] font-semibold text-foreground">
                      {partner.nameAr}
                    </h3>
                    <p className="text-[0.6875rem] text-muted-foreground" dir="ltr">
                      {partner.nameEn}
                    </p>
                  </div>
                  {partner.country && (
                    <span className="shrink-0 bg-section-alt px-2 py-px text-[0.6875rem] text-muted-foreground">
                      {partner.country}
                    </span>
                  )}
                </div>
                <p className="mt-2.5 text-[0.8125rem] leading-[1.8] text-foreground/75">
                  {partner.description}
                </p>
                {partner.projects && partner.projects.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {partner.projects.map((project) => (
                      <li
                        key={project}
                        className="flex items-start gap-2 text-[0.8125rem] text-foreground/65"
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
        </div>
      </SectionWrapper>

      {/* Local Partners */}
      <SectionWrapper>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-[0.9375rem] font-bold text-primary">
            الشراكات المحلية
          </h2>
          <div className="gold-line mt-2.5" aria-hidden="true" />

          <div className="mt-6 space-y-6">
            {local.map((partner) => (
              <article
                key={partner.nameEn}
                className="border-b border-border pb-6 last:border-b-0 last:pb-0"
              >
                <h3 className="text-[0.875rem] font-semibold text-foreground">
                  {partner.nameAr}
                </h3>
                <p className="text-[0.6875rem] text-muted-foreground" dir="ltr">
                  {partner.nameEn}
                </p>
                <p className="mt-2.5 text-[0.8125rem] leading-[1.8] text-foreground/75">
                  {partner.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
