import type { Metadata } from 'next';
import { PageBanner } from '@/components/eaea/PageBanner';
import { SectionWrapper } from '@/components/eaea/SectionWrapper';
import { SectionHeading } from '@/components/eaea/SectionHeading';
import { researchAreas, ajnsa } from '@/data/research';
import { getCenter } from '@/data/centers';

export const metadata: Metadata = {
  title: 'البحث العلمي والنشر',
  description:
    'مجالات البحث العلمي في هيئة الطاقة الذرية المصرية تشمل الفيزياء النووية، كيمياء البوليمرات، التطبيقات النانوية الطبية، البيولوجيا الإشعاعية الزراعية، والاختبارات غير الإتلافية. تصدر الهيئة المجلة العربية للعلوم النووية وتطبيقاتها (AJNSA).',
};

export default function ResearchPage() {
  return (
    <>
      <PageBanner
        title="البحث العلمي والنشر"
        titleEn="Research & Publications"
        breadcrumb={[{ label: 'البحث والنشر', href: '/research' }]}
      />

      {/* Research Areas */}
      <SectionWrapper id="research-areas">
        <SectionHeading title="مجالات البحث الرئيسية" />

        <div className="mx-auto max-w-4xl">
          {researchAreas.map((area, i) => {
            const center = getCenter(area.centerSlug);
            return (
              <article
                key={area.title}
                className={`py-5 ${
                  i < researchAreas.length - 1
                    ? 'border-b border-border'
                    : ''
                }`}
              >
                <h3 className="text-[0.9375rem] font-bold text-primary">
                  {area.title}
                </h3>
                {center && (
                  <span className="mt-0.5 block text-[0.6875rem] font-medium text-gold">
                    {center.nameAr}
                  </span>
                )}
                <p className="mt-2 text-[0.8125rem] leading-[1.8] text-foreground/75">
                  {area.description}
                </p>
              </article>
            );
          })}
        </div>
      </SectionWrapper>

      {/* AJNSA Journal */}
      <SectionWrapper id="ajnsa" alt>
        <SectionHeading title="المجلة العربية للعلوم النووية وتطبيقاتها (AJNSA)" />

        <div className="mx-auto max-w-4xl">
          <div className="border border-border p-5 sm:p-6">
            <h3 className="text-[0.9375rem] font-bold text-primary">
              {ajnsa.nameAr}
            </h3>
            <p className="mt-0.5 text-[0.6875rem] text-muted-foreground" dir="ltr">
              {ajnsa.nameEn}
            </p>

            <p className="mt-4 text-[0.8125rem] leading-[1.8] text-foreground">
              {ajnsa.description}
            </p>

            <dl className="mt-5 space-y-1.5 border-t border-border pt-4 text-[0.75rem] text-muted-foreground">
              <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                <dt className="font-medium text-foreground">الناشر</dt>
                <dd className="sm:mr-auto">{ajnsa.publisher}</dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                <dt className="font-medium text-foreground">
                  ISSN (طباعة)
                </dt>
                <dd className="sm:mr-auto">{ajnsa.issnPrint}</dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                <dt className="font-medium text-foreground">
                  ISSN (إلكتروني)
                </dt>
                <dd className="sm:mr-auto">{ajnsa.issnOnline}</dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                <dt className="font-medium text-foreground">المنصة</dt>
                <dd className="sm:mr-auto">{ajnsa.platform}</dd>
              </div>
            </dl>

            {ajnsa.url && (
              <div className="mt-4 border-t border-border pt-3 text-[0.75rem] text-muted-foreground">
                <span className="font-medium text-foreground">العنوان الرقمي: </span>
                <span dir="ltr" className="inline-block text-left">
                  {ajnsa.url}
                </span>
              </div>
            )}
          </div>
        </div>
      </SectionWrapper>

      {/* Current Research Direction */}
      <SectionWrapper id="current-direction">
        <SectionHeading title="اتجاه البحث الحالي" />

        <div className="mx-auto max-w-3xl">
          <p className="text-[0.875rem] leading-[1.9] text-foreground/80">
            تشهد الهيئة تحولًا استراتيجيًا نحو الأبحاث التطبيقية التي تُعنى بحلّ المشكلات الوطنية الملحّة. يتّجه البحث حاليًا نحو معالجة المياه من التلوث الصناعي باستخدام هيدروجيلات إشعاعية متقدمة، وتحسين فعالية الأدوية بالتكنولوجيا النانوية النووية لتحقيق توصيل دوائي موجّه يقلّل الآثار الجانبية. كذلك يمتد العمل البحثي إلى إطالة عمر السلع الزراعية الاستراتيجية عبر تقنيات التشعيع، فضلًا عن التوسع الإقليمي في تقييم مفاعلات خارجية لتبادل الخبرات وتعزيز التعاون التقني في مجال الأمان النووي.
          </p>
        </div>
      </SectionWrapper>
    </>
  );
}
