import type { Metadata } from 'next';
import Link from 'next/link';
import { PageBanner } from '@/components/eaea/PageBanner';
import { SectionWrapper } from '@/components/eaea/SectionWrapper';
import { SectionHeading } from '@/components/eaea/SectionHeading';
import { centers } from '@/data/centers';

export const metadata: Metadata = {
  title: 'الهيكل التنظيمي',
  description:
    'الهيكل التنظيمي لهيئة الطاقة الذرية المصرية: رئاسة الهيئة، الأمانة العامة، وأربعة مراكز بحثية متخصصة.',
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

      {/* Section 1: Structure Overview */}
      <SectionWrapper>
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
          <SectionHeading
            title="البنية التنظيمية"
            subtitle="تسلسل الرقابة والإشراف داخل الهيئة"
          />
          <div className="space-y-6 text-base leading-[1.9] text-foreground/90 sm:text-lg">
            <p>
              تتبع هيئة الطاقة الذرية المصرية وزارة الكهرباء والطاقة المتجددة، وتتوزع
              البنية التنظيمية وفق تسلسل واضح يبدأ برئاسة الهيئة التي تتولى الإشراف
              العام والتوجيه الاستراتيجي، ثم الأمانة العامة التي تُعنى بالشؤون
              الإدارية والمالية والفنية، ثم المراكز البحثية الأربعة التي تُمثل الذراع
              التشغيلي والبحثي للهيئة.
            </p>
            <div className="rounded-lg border border-border bg-section-alt p-6 sm:p-8">
              <div className="flex flex-col items-center gap-4 text-center sm:gap-6">
                <div className="rounded bg-primary px-6 py-3 text-sm font-bold text-white sm:text-base">
                  رئاسة الهيئة
                </div>
                <div className="h-px w-px bg-gold sm:h-6 sm:w-px" aria-hidden="true" />
                <div className="rounded border border-primary/20 bg-background px-6 py-3 text-sm font-bold text-primary sm:text-base">
                  الأمانة العامة
                </div>
                <div className="h-px w-px bg-gold sm:h-6 sm:w-px" aria-hidden="true" />
                <div className="text-sm font-semibold text-muted-foreground sm:text-base">
                  المراكز البحثية الأربعة
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Section 2: Centers List */}
      <SectionWrapper alt>
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
          <SectionHeading
            title="المراكز البحثية"
            subtitle="الوحدات التشغيلية والبحثية الرئيسية للهيئة"
          />
          <div className="divide-y divide-border rounded-lg border border-border bg-background">
            {centers.map((center) => (
              <Link
                key={center.slug}
                href={`/centers/${center.slug}`}
                className="group block p-5 transition-colors hover:bg-section-alt sm:p-6"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-base font-bold text-primary group-hover:text-primary/80 sm:text-lg">
                      {center.nameAr}
                    </h3>
                    <span className="text-xs font-semibold text-gold">
                      {center.abbr}
                    </span>
                  </div>
                  <p
                    className="text-xs text-muted-foreground"
                    dir="ltr"
                  >
                    {center.nameEn}
                  </p>
                  <p className="text-sm leading-relaxed text-foreground/80">
                    {center.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    <span>تأسس عام {center.year}</span>
                    <span className="h-1 w-1 rounded-full bg-border" aria-hidden="true" />
                    <span>{center.location}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Section 3: Related Entities Note */}
      <SectionWrapper>
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
          <div className="rounded-lg border border-border bg-section-alt p-5 sm:p-6">
            <h3 className="mb-3 text-base font-bold text-primary sm:text-lg">
              كيانات مستقلة ذات صلة
            </h3>
            <p className="text-sm leading-[1.9] text-foreground/80 sm:text-base">
              توجد جهات مصرية أخرى تعمل في المجال النووي لكنها مستقلة تمامًا عن هيئة
              الطاقة الذرية المصرية ولا تتبعها تنظيميًا. من بينها: الهيئة المصرية للرقابة
              النووية والإشعاعي (ENRRA) وهي جهة تنظيمية رقابية مستقلة أنشئت بالقانون رقم 7
              لسنة 2010، وهيئة المحطات النووية لإنتاج الكهرباء (NPPA) المسؤولة عن مشروع
              محطة الضبعة للطاقة النووية، والهيئة الوطنية لمواد الذرة (NMA) المسؤولة عن
              إدارة المواد النووية. كلٌّ من هذه الجهات كيان قانوني مستقل بتبعيته وميزانيته
              واختصاصاته.
            </p>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
