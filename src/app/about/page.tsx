import type { Metadata } from 'next';
import Link from 'next/link';
import { PageBanner } from '@/components/eaea/PageBanner';
import { SectionWrapper } from '@/components/eaea/SectionWrapper';
import { EntityLink, NextSteps } from '@/components/eaea/EntityLink';
import { InstitutionalImage } from '@/components/eaea/InstitutionalImage';
import { getEaeaImage } from '@/data/images';
import { centers } from '@/data/centers';

export const metadata: Metadata = {
  title: 'نبذة عن هيئة الطاقة الذرية',
  description:
    'هيئة حكومية ذات شخصية اعتبارية تتبع وزارة الكهرباء والطاقة المتجددة. تأسست عام ١٩٥٥ كأول كيان نووي في العالم العربي وثاني كيان نووي في أفريقيا.',
};

export default function AboutPage() {
  const heroImage = getEaeaImage('eaea-facility-signage');

  return (
    <>
      <PageBanner
        title="نبذة عن الهيئة"
        titleEn="About EAEA"
        breadcrumb={[{ label: 'عن الهيئة', href: '/about' }]}
      />

      {/* Institutional photograph — proves physical presence */}
      {heroImage && (
        <SectionWrapper className="!py-0">
          <InstitutionalImage
            src={heroImage.src}
            alt={heroImage.altAr}
            aspectRatio={heroImage.aspectRatio}
          />
          <p className="mt-1.5 text-[0.6875rem] text-muted-foreground">
            مباني ومنشآت هيئة الطاقة الذرية — المصدر: {heroImage.attribution || heroImage.source.split(' — ')[0]}
          </p>
        </SectionWrapper>
      )}

      {/* ═══════════════════════════════════════════════════════════
         PRIMARY: What is EAEA?
         Establish identity before structure.
      ═══════════════════════════════════════════════════════════ */}
      <SectionWrapper>
        <div className="mx-auto max-w-3xl">
          <div className="space-y-4 text-[0.875rem] leading-[1.9] text-foreground/90">
            <p className="text-[0.9375rem] font-semibold leading-[1.85] text-foreground">
              هيئة الطاقة الذرية هيئة حكومية ذات شخصية اعتبارية تتبع وزارة الكهرباء والطاقة المتجددة.
              تأسست عام ١٩٥٥ لتكون أول كيان نووي في العالم العربي وثاني كيان نووي في أفريقيا.
            </p>
            <p>
              تضم الهيئة أربعة مراكز بحثية متخصصة تغطي مجالات العلوم النووية الأساسية
              وتطبيقات الإشعاع وإدارة النفايات المشعة والأمان النووي. يقع المقر الإداري
              الرئيسي في مدينة نصر بالقاهرة، بينما يقع المجمع النووي الرئيسي في أنشاص
              بمحافظة الشرقية على بُعد نحو 60 كيلومترًا شمال شرق القاهرة.
            </p>
          </div>

          {/* Key facts — institutional credibility strip */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-y border-border py-5 text-[0.8125rem]">
            <span className="text-muted-foreground">
              <span className="font-bold text-foreground">١٩٥٥</span> — سنة التأسيس
            </span>
            <span className="h-3.5 w-px bg-border" aria-hidden="true" />
            <span className="text-muted-foreground">
              <span className="font-bold text-foreground">٤</span> مراكز بحثية
            </span>
            <span className="h-3.5 w-px bg-border" aria-hidden="true" />
            <span className="text-muted-foreground">
              <span className="font-bold text-foreground">١٠+</span> منشآت
            </span>
            <span className="h-3.5 w-px bg-border" aria-hidden="true" />
            <span className="text-muted-foreground">
              <span className="font-bold text-foreground">٩</span> مجالات خدمية
            </span>
          </div>
        </div>
      </SectionWrapper>

      {/* ═══════════════════════════════════════════════════════════
         SECONDARY: Why does EAEA matter?
         Institutional role and mandate — not just structure.
      ═══════════════════════════════════════════════════════════ */}
      <SectionWrapper alt>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-[0.9375rem] font-bold text-primary">
            التفويض المؤسسي والدور الوطني
          </h2>
          <div className="gold-line mt-2.5" aria-hidden="true" />
          <div className="mt-5 space-y-4 text-[0.875rem] leading-[1.9] text-foreground/85">
            <p>
              تضطلع الهيئة بمهمة الريادة في البحث والتطوير في التطبيقات السلمية للطاقة الذرية.
              تمتلك بنية مؤسسية متكاملة تجمع بين البحث العلمي الأساسي والتطبيقات العملية
              الموجهة لخدمة القطاعات الصحية والزراعية والصناعية والبيئية.
            </p>
            <p>
              يُعدّ مجمع أنشاص القلب التشغيلي للبرنامج النووي السلمي المصري، حيث تُجرى
              فيه الأبحاث النووية المتقدمة ويُشغَّل{' '}
              <EntityLink href="/facilities/etrr-2">مفاعل البحث ETRR-2</EntityLink>
              {' '}ومصنع النظائر المشعة ومجمع السيكلوترون.
              على الجانب الآخر، يضم المقر في مدينة نصر مراكز التطبيقات الإشعاعية والأمان النووي.
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* ═══════════════════════════════════════════════════════════
         SUPPORTING: The four centers — with editorial context
      ═══════════════════════════════════════════════════════════ */}
      <SectionWrapper>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-[0.9375rem] font-bold text-primary">
            المراكز البحثية
          </h2>
          <div className="gold-line mt-2.5" aria-hidden="true" />
          <p className="mt-4 text-[0.8125rem] leading-[1.8] text-muted-foreground">
            تستند الهيئة في عملها إلى أربعة مراكز بحثية متخصصة:
          </p>
          <div className="mt-5 divide-y divide-border border-y border-border">
            {centers.map((center) => (
              <Link
                key={center.slug}
                href={`/centers/${center.slug}`}
                className="group block py-4 first:pt-4 transition-colors hover:bg-section-alt/30"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 text-[0.6875rem] font-semibold text-gold" dir="ltr">
                    {center.abbr}
                  </span>
                  <div>
                    <h3 className="text-[0.8125rem] font-bold text-foreground group-hover:text-primary">
                      {center.nameAr}
                    </h3>
                    <p className="text-[0.6875rem] text-muted-foreground">
                      {center.location} — {center.year}
                    </p>
                    <p className="mt-1.5 text-[0.8125rem] leading-[1.8] text-foreground/70">
                      {center.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Navigation: Meaningful next steps from About */}
        <div className="mx-auto max-w-3xl">
          <NextSteps
            title="تعرف المزيد"
            items={[
              { label: 'المسيرة التاريخية', href: '/about/history', description: 'منذ التأسيس عام 1955 إلى الاعتمادات الدولية المتقدمة' },
              { label: 'الهيكل التنظيمي', href: '/about/structure', description: 'رئاسة الهيئة، الأمانة العامة، والمراكز البحثية' },
              { label: 'التعاون الدولي والمحلي', href: '/partnerships', description: 'IAEA، INVAP، روساتوم والجامعات المصرية' },
            ]}
          />
        </div>
      </SectionWrapper>
    </>
  );
}
