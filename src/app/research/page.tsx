import type { Metadata } from 'next';
import Link from 'next/link';
import { PageBanner } from '@/components/eaea/PageBanner';
import { SectionWrapper } from '@/components/eaea/SectionWrapper';
import { EntityLink, NextSteps } from '@/components/eaea/EntityLink';
import { researchAreas, ajnsa } from '@/data/research';
import { getCenter } from '@/data/centers';

export const metadata: Metadata = {
  title: 'البحث العلمي والنشر',
  description:
    'مجالات البحث العلمي في هيئة الطاقة الذرية تشمل الفيزياء النووية، كيمياء البوليمرات، التطبيقات النانوية الطبية، البيولوجيا الإشعاعية الزراعية، والاختبارات غير الإتلافية. تصدر الهيئة المجلة العربية للعلوم النووية وتطبيقاتها (AJNSA).',
};

export default function ResearchPage() {
  return (
    <>
      <PageBanner
        title="البحث العلمي والنشر"
        titleEn="Research & Publications"
        breadcrumb={[{ label: 'البحث والنشر', href: '/research' }]}
      />

      {/* ═══════════════════════════════════════════════════════════
         EDITORIAL CONTEXT: What is EAEA's research direction?
      ═══════════════════════════════════════════════════════════ */}
      <SectionWrapper>
        <div className="mx-auto max-w-3xl">
          <div className="space-y-4 text-[0.875rem] leading-[1.9] text-foreground/85">
            <p>
              تشهد الهيئة تحولًا استراتيجيًا نحو الأبحاث التطبيقية التي تُعنى بحلّ المشكلات الوطنية الملحّة.
              يتّجه البحث حاليًا نحو معالجة المياه من التلوث الصناعي، وتحسين فعالية الأدوية بالتكنولوجيا النانوية النووية،
              وإطالة عمر السلع الزراعية الاستراتيجية عبر تقنيات التشعيع.
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* ═══════════════════════════════════════════════════════════
         RESEARCH AREAS — Grouped by center, with contextual links
      ═══════════════════════════════════════════════════════════ */}
      <SectionWrapper alt>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-[0.9375rem] font-bold text-primary">
            مجالات البحث الرئيسية
          </h2>
          <div className="gold-line mt-2.5" aria-hidden="true" />

          <div className="mt-6 space-y-8">
            {/* Group areas by center for institutional coherence */}
            {['nrc', 'ncrrt', 'ncnsrc', 'hlwmc'].map((centerSlug) => {
              const center = getCenter(centerSlug);
              const areas = researchAreas.filter(a => a.centerSlug === centerSlug);
              if (areas.length === 0) return null;
              return (
                <div key={centerSlug}>
                  <div className="mb-3 flex items-center gap-2">
                    <span className="text-[0.6875rem] font-semibold text-gold" dir="ltr">{center?.abbr}</span>
                    <span className="h-1 w-1 bg-border" aria-hidden="true" />
                    <EntityLink href={`/centers/${centerSlug}`}>
                      {center?.nameAr}
                    </EntityLink>
                  </div>
                  <div className="space-y-4 border-r-2 border-gold/30 pr-5 mr-2">
                    {areas.map((area) => (
                      <article key={area.title} className="group">
                        <h3 className="text-[0.8125rem] font-semibold text-foreground">
                          {area.title}
                        </h3>
                        <p className="mt-1.5 text-[0.8125rem] leading-[1.8] text-foreground/70">
                          {area.description}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </SectionWrapper>

      {/* ═══════════════════════════════════════════════════════════
         AJNSA — Institutional publication, not a blog
      ═══════════════════════════════════════════════════════════ */}
      <SectionWrapper>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-[0.9375rem] font-bold text-primary">
            المجلة العربية للعلوم النووية وتطبيقاتها
          </h2>
          <div className="gold-line mt-2.5" aria-hidden="true" />
          <p className="institutional-subtitle mt-1.5 text-muted-foreground" dir="ltr">AJNSA</p>

          <div className="mt-5 space-y-4 text-[0.875rem] leading-[1.9] text-foreground/85">
            <p>
              {ajnsa.description}
            </p>
            <p className="mt-3 text-[0.8125rem] leading-[1.85] text-foreground/75">
              تُصدر المجلة عبر مكتب المعلومات والتوثيق والنشر (SIDPO) التابع لرئاسة الهيئة.
            </p>
          </div>

          {/* Journal metadata — clean reference list */}
          <dl className="mt-6 grid gap-0 border border-border sm:grid-cols-2">
            <div className="sm:border-r border-border p-3.5">
              <dt className="text-[0.75rem] text-muted-foreground">الناشر</dt>
              <dd className="mt-0.5 text-[0.8125rem] font-medium text-foreground">{ajnsa.publisher}</dd>
            </div>
            <div className="p-3.5">
              <dt className="text-[0.75rem] text-muted-foreground">المنصة</dt>
              <dd className="mt-0.5 text-[0.8125rem] font-medium text-foreground">{ajnsa.platform}</dd>
            </div>
            <div className="sm:border-r border-b sm:border-b-0 border-border p-3.5">
              <dt className="text-[0.75rem] text-muted-foreground">ISSN (طباعة)</dt>
              <dd className="mt-0.5 text-[0.8125rem] font-medium text-foreground" dir="ltr">{ajnsa.issnPrint}</dd>
            </div>
            <div className="border-b sm:border-b-0 border-border p-3.5">
              <dt className="text-[0.75rem] text-muted-foreground">ISSN (إلكتروني)</dt>
              <dd className="mt-0.5 text-[0.8125rem] font-medium text-foreground" dir="ltr">{ajnsa.issnOnline}</dd>
            </div>
          </dl>

          {ajnsa.url && (
            <div className="mt-4 text-[0.75rem] text-muted-foreground">
              <span className="font-medium text-foreground">العنوان الرقمي: </span>
              <span dir="ltr" className="inline-block text-left">{ajnsa.url}</span>
            </div>
          )}
        </div>

        {/* Navigation: Centers that conduct this research */}
        <div className="mx-auto max-w-3xl">
          <NextSteps
            title="المراكز البحثية"
            items={[
              { label: 'مركز البحوث النووية (NRC)', href: '/centers/nrc', description: 'الفيزياء النووية، المفاعلات، الاختبارات اللاإتلافية' },
              { label: 'المركز القومي لبحوث وتكنولوجيا الإشعاع (NCRRT)', href: '/centers/ncrrt', description: 'البوليمرات، التطبيقات النانوية، البيولوجيا الإشعاعية' },
              { label: 'المركز القومي للأمان النووي (NCNSRC)', href: '/centers/ncnsrc', description: 'هيدرولوجيا النظائر، تحليلات الأمان' },
            ]}
          />
        </div>
      </SectionWrapper>
    </>
  );
}
