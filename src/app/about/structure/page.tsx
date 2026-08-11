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
        <div className="prose-container">
          <SectionHeading
            title="البنية التنظيمية"
            subtitle="تسلسل الرقابة والإشراف داخل الهيئة"
          />
          <div className="space-y-4 text-[0.875rem] leading-[1.9] text-foreground/90">
            <p>
              تتبع هيئة الطاقة الذرية المصرية وزارة الكهرباء والطاقة المتجددة، وتتوزع
              البنية التنظيمية وفق تسلسل واضح يبدأ برئاسة الهيئة التي تتولى الإشراف
              العام والتوجيه الاستراتيجي، ثم الأمانة العامة التي تُعنى بالشؤون
              الإدارية والمالية والفنية، ثم المراكز البحثية الأربعة التي تُمثل الذراع
              التشغيلي والبحثي للهيئة.
            </p>
            <div className="border border-border bg-section-alt p-6 sm:p-8">
              <div className="flex flex-col items-center gap-3 text-center sm:gap-5">
                <div className="bg-primary px-6 py-2.5 text-[0.8125rem] font-bold text-white">
                  رئاسة الهيئة
                </div>
                <div className="h-px w-px bg-gold sm:h-5 sm:w-px" aria-hidden="true" />
                <div className="border border-primary/20 bg-background px-6 py-2.5 text-[0.8125rem] font-bold text-primary">
                  الأمانة العامة
                </div>
                <div className="h-px w-px bg-gold sm:h-5 sm:w-px" aria-hidden="true" />
                <div className="text-[0.8125rem] font-semibold text-muted-foreground">
                  المراكز البحثية الأربعة
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Section 2: Centers List */}
      <SectionWrapper alt>
        <div className="prose-container">
          <SectionHeading
            title="المراكز البحثية"
            subtitle="الوحدات التشغيلية والبحثية الرئيسية للهيئة"
          />
          <div className="divide-y divide-border border border-border bg-background">
            {centers.map((center) => (
              <Link
                key={center.slug}
                href={`/centers/${center.slug}`}
                className="group block p-4 transition-colors hover:bg-section-alt sm:p-5"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[0.875rem] font-bold text-primary group-hover:text-primary/80">
                      {center.nameAr}
                    </h3>
                    <span className="text-[0.6875rem] font-semibold text-gold">
                      {center.abbr}
                    </span>
                  </div>
                  <p className="text-[0.6875rem] text-muted-foreground" dir="ltr">
                    {center.nameEn}
                  </p>
                  <p className="text-[0.8125rem] leading-[1.8] text-foreground/80">
                    {center.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.6875rem] text-muted-foreground">
                    <span>تأسس عام {center.year}</span>
                    <span className="h-1 w-1 bg-border" aria-hidden="true" />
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
        <div className="prose-container">
          <div className="border border-border bg-section-alt p-4 sm:p-5">
            <h3 className="mb-2 text-[0.875rem] font-bold text-primary">
              كيانات مستقلة ذات صلة
            </h3>
            <p className="text-[0.8125rem] leading-[1.9] text-foreground/80">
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