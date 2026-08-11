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

      {/* ── Section 1: Research Areas ─────────────────────────── */}
      <SectionWrapper id="research-areas">
        <SectionHeading title="مجالات البحث الرئيسية" />

        <div className="mx-auto max-w-4xl">
          {researchAreas.map((area, i) => {
            const center = getCenter(area.centerSlug);
            return (
              <article
                key={area.title}
                className={`py-6 sm:py-8 ${
                  i < researchAreas.length - 1
                    ? 'border-b border-border'
                    : ''
                }`}
              >
                <h3 className="text-lg font-bold leading-snug text-primary sm:text-xl">
                  {area.title}
                </h3>
                {center && (
                  <span className="mt-1 block text-xs font-medium text-gold">
                    {center.nameAr}
                  </span>
                )}
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {area.description}
                </p>
              </article>
            );
          })}
        </div>
      </SectionWrapper>

      {/* ── Section 2: AJNSA Journal ─────────────────────────── */}
      <SectionWrapper id="ajnsa" alt>
        <SectionHeading title="المجلة العربية للعلوم النووية وتطبيقاتها (AJNSA)" />

        <div className="mx-auto max-w-4xl">
          <div className="border border-border bg-background p-6 sm:p-8">
            <h3 className="text-lg font-bold text-primary sm:text-xl">
              {ajnsa.nameAr}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground" dir="ltr">
              {ajnsa.nameEn}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-foreground sm:text-base">
              {ajnsa.description}
            </p>

            <dl className="mt-6 space-y-2 border-t border-border pt-5 text-xs text-muted-foreground sm:text-sm">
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
              <div className="mt-5 border-t border-border pt-4 text-xs text-muted-foreground sm:text-sm">
                <span className="font-medium text-foreground">العنوان الرقمي: </span>
                <span dir="ltr" className="inline-block text-left">
                  {ajnsa.url}
                </span>
              </div>
            )}
          </div>
        </div>
      </SectionWrapper>

      {/* ── Section 3: Current Research Direction ─────────────── */}
      <SectionWrapper id="current-direction">
        <SectionHeading title="اتجاه البحث الحالي" />

        <div className="mx-auto max-w-3xl">
          <p className="text-base leading-loose text-muted-foreground sm:text-lg sm:leading-loose">
            تشهد الهيئة تحولًا استراتيجيًا نحو الأبحاث التطبيقية التي تُعنى بحلّ المشكلات الوطنية الملحّة. يتّجه البحث حاليًا نحو معالجة المياه من التلوث الصناعي باستخدام هيدروجيلات إشعاعية متقدمة، وتحسين فعالية الأدوية بالتكنولوجيا النانوية النووية لتحقيق توصيل دوائي موجّه يقلّل الآثار الجانبية. كذلك يمتد العمل البحثي إلى إطالة عمر السلع الزراعية الاستراتيجية عبر تقنيات التشعيع، فضلًا عن التوسع الإقليمي في تقييم مفاعلات خارجية لتبادل الخبرات وتعزيز التعاون التقني في مجال الأمان النووي.
          </p>
        </div>
      </SectionWrapper>
    </>
  );
}
