import type { Metadata } from 'next';
import { PageBanner } from '@/components/eaea/PageBanner';
import { SectionWrapper } from '@/components/eaea/SectionWrapper';
import { NextSteps } from '@/components/eaea/EntityLink';

export const metadata: Metadata = {
  title: 'الهيكل التنظيمي',
  description:
    'الهيكل التنظيمي لهيئة الطاقة الذرية: رئاسة الهيئة، الأمانة العامة، وأربعة مراكز بحثية متخصصة.',
};

export default function StructurePage() {
  return (
    <>
      <PageBanner
        title="الهيكل التنظيمي"
        titleEn="Organizational Structure"
        breadcrumb={[
          { label: 'عن الهيئة', href: '/about' },
          { label: 'الهيكل التنظيمي', href: '/about/structure' },
        ]}
      />

      {/* ═══════════════════════════════════════════════════════════
         PRIMARY: The organizational chain
      ═══════════════════════════════════════════════════════════ */}
      <SectionWrapper>
        <div className="mx-auto max-w-3xl">
          <div className="space-y-4 text-[0.875rem] leading-[1.9] text-foreground/90">
            <p>
              تتبع هيئة الطاقة الذرية وزارة الكهرباء والطاقة المتجددة.
              تتوزع البنية التنظيمية وفق تسلسل واضح يبدأ برئاسة الهيئة التي تتولى الإشراف
              العام والتوجيه الاستراتيجي، ثم الأمانة العامة التي تُعنى بالشؤون
              الإدارية والمالية والفنية، ثم المراكز البحثية الأربعة.
            </p>
          </div>

          {/* Visual org chain — simple, not decorative */}
          <div className="mt-8 border border-border bg-section-alt p-6 sm:p-8">
            <div className="flex flex-col items-center gap-3 text-center sm:gap-5">
              <div className="bg-primary px-6 py-2.5 text-[0.8125rem] font-bold text-white">
                وزارة الكهرباء والطاقة المتجددة
              </div>
              <div className="h-px w-12 bg-gold" aria-hidden="true" />
              <div className="bg-primary px-6 py-2.5 text-[0.8125rem] font-bold text-white">
                رئاسة الهيئة
              </div>
              <div className="h-px w-12 bg-gold" aria-hidden="true" />
              <div className="border border-primary/20 bg-background px-6 py-2.5 text-[0.8125rem] font-bold text-primary">
                الأمانة العامة
              </div>
              <div className="h-px w-12 bg-gold" aria-hidden="true" />
              <div className="text-[0.8125rem] font-semibold text-muted-foreground">
                المراكز البحثية الأربعة
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ═══════════════════════════════════════════════════════════
         SUPPORTING: Independent entities — important clarification
      ═══════════════════════════════════════════════════════════ */}
      <SectionWrapper alt>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-[0.9375rem] font-bold text-primary">
            كيانات مستقلة ذات صلة
          </h2>
          <div className="gold-line mt-2.5" aria-hidden="true" />
          <div className="mt-5 space-y-4 text-[0.875rem] leading-[1.9] text-foreground/85">
            <p>
              توجد جهات مصرية أخرى تعمل في المجال النووي لكنها مستقلة تمامًا عن هيئة
              الطاقة الذرية ولا تتبعها تنظيميًا. من بينها:
            </p>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold" aria-hidden="true" />
                <span>
                  <span className="font-medium">الهيئة المصرية للرقابة النووية والإشعاعي (ENRRA)</span>{' '}
                  — جهة تنظيمية رقابية مستقلة أنشئت بالقانون رقم 7 لسنة 2010
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold" aria-hidden="true" />
                <span>
                  <span className="font-medium">هيئة المحطات النووية لإنتاج الكهرباء (NPPA)</span>{' '}
                  — المسؤولة عن مشروع محطة الضبعة للطاقة النووية
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold" aria-hidden="true" />
                <span>
                  <span className="font-medium">الهيئة الوطنية لمواد الذرة (NMA)</span>{' '}
                  — المسؤولة عن إدارة المواد النووية
                </span>
              </li>
            </ul>
            <p className="text-[0.8125rem] text-muted-foreground">
              كلٌّ من هذه الجهات كيان قانوني مستقل بتبعيته وميزانيته واختصاصاته.
            </p>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="mx-auto max-w-3xl">
          <NextSteps
            title="تعرف المزيد"
            items={[
              { label: 'نبذة عن الهيئة', href: '/about', description: 'الهوية، التفويض المؤسسي، والدور الوطني' },
              { label: 'المسيرة التاريخية', href: '/about/history', description: 'منذ التأسيس عام 1955 إلى الاعتمادات الدولية' },
            ]}
          />
        </div>
      </SectionWrapper>
    </>
  );
}