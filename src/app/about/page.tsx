import type { Metadata } from 'next';
import { PageBanner } from '@/components/eaea/PageBanner';
import { SectionWrapper } from '@/components/eaea/SectionWrapper';
import { SectionHeading } from '@/components/eaea/SectionHeading';
import { InstitutionalImage } from '@/components/eaea/InstitutionalImage';
import { getEaeaImage } from '@/data/images';

export const metadata: Metadata = {
  title: 'نبذة عن الهيئة',
  description:
    'هيئة الطاقة الذرية المصرية هيئة حكومية ذات شخصية اعتبارية تتبع وزارة الكهرباء والطاقة المتجددة. تأسست عام 1955 كأول كيان نووي في العالم العربي وثاني كيان نووي في أفريقيا.',
};

const keyFacts = [
  'أول كيان نووي عربي (1955)',
  '4 مراكز بحثية متخصصة',
  '10+ منشآت نشطة',
  '9 مجالات خدمية',
];

export default function AboutPage() {
  const heroImage = getEaeaImage('etrr2-building-exterior');

  return (
    <>
      <PageBanner
        title="نبذة عن الهيئة"
        titleEn="About EAEA"
        breadcrumb={[{ label: 'عن الهيئة', href: '/about' }]}
      />

      {/* Institutional photograph */}
      {heroImage && (
        <SectionWrapper className="!py-0">
          <InstitutionalImage
            src={heroImage.src}
            alt={heroImage.altAr}
            aspectRatio="16:9"
          />
        </SectionWrapper>
      )}

      {/* Section 1: Identity */}
      <SectionWrapper>
        <div className="prose-container">
          <SectionHeading
            title="هوية الهيئة"
            subtitle="الكيان المؤسسي الرائد في التطبيقات السلمية للطاقة الذرية في مصر"
          />
          <div className="space-y-4 text-[0.875rem] leading-[1.9] text-foreground/90">
            <p>
              هيئة الطاقة الذرية المصرية هيئة حكومية ذات شخصية اعتبارية تتبع وزارة
              الكهرباء والطاقة المتجددة. تأسست عام 1955 لتكون أول كيان نووي في العالم
              العربي وثاني كيان نووي في أفريقيا.
            </p>
            <p>
              تضم الهيئة أربعة مراكز بحثية متخصصة تغطي مجالات العلوم النووية الأساسية
              وتطبيقات الإشعاع وإدارة النفايات المشعة والأمان النووي. يقع المقر الإداري
              الرئيسي في مدينة نصر بالقاهرة، بينما يقع المجمع النووي الرئيسي في أنشاص
              بمحافظة الشرقية على بُعد نحو 60 كيلومترًا شمال شرق القاهرة.
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* Section 2: Key Facts Strip */}
      <section className="bg-primary py-6 sm:py-8">
        <div className="section-container">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-0">
            {keyFacts.map((fact, i) => (
              <div
                key={fact}
                className="flex items-center gap-4 sm:gap-0"
              >
                <span className="text-[0.8125rem] font-semibold text-white sm:text-[0.875rem]">
                  {fact}
                </span>
                {i < keyFacts.length - 1 && (
                  <span
                    className="hidden h-4 w-px bg-gold sm:block"
                    aria-hidden="true"
                  />
                )}
                {i < keyFacts.length - 1 && (
                  <span
                    className="block h-px w-8 bg-gold/30 sm:hidden"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Institutional Overview */}
      <SectionWrapper alt>
        <div className="prose-container">
          <SectionHeading
            title="الرؤية المؤسسية والتفويض"
            subtitle="الريادة في البحث والتطوير في التطبيقات السلمية للطاقة الذرية"
          />
          <div className="space-y-4 text-[0.875rem] leading-[1.9] text-foreground/90">
            <p>
              تضطلع هيئة الطاقة الذرية المصرية بمهمة الريادة في البحث والتطوير في
              التطبيقات السلمية للطاقة الذرية. تُمارس الهيئة اختصاصاتها كجهة حكومية ذات
              شخصية اعتبارية عامة تتبع وزارة الكهرباء والطاقة المتجددة، وتمتلك بنية
              مؤسسية متكاملة تجمع بين البحث العلمي الأساسي والتطبيقات العملية الموجهة
              لخدمة القطاعات الصحية والزراعية والصناعية والبيئية.
            </p>
            <p>
              تمتد عمليات الهيئة عبر موقعين رئيسيين: المقر الإداري في مدينة نصر الذي
              يضم المركز القومي لبحوث وتكنولوجيا الإشعاع والمركز القومي للأمان النووي
              والرقابة على الإشعاع، والمجمع النووي في أنشاص الذي يضم مركز البحوث
              النووية ومركز المعامل الحارة وإدارة النفايات. يُعدّ مجمع أنشاص القلب
              التشغيلي للبرنامج النووي السلمي المصري، حيث تُجرى فيه الأبحاث النووية
              المتقدمة ويُشغَّل مفاعل البحث ETRR-2 ومصنع النظائر المشعة ومجمع
              السيكلوترون.
            </p>
            <p>
              تستند الهيئة في عملها إلى أربعة مراكز بحثية متخصصة: مركز البحوث النووية
              (NRC) المؤسس عام 1957 في أنشاص، والمركز القومي لبحوث وتكنولوجيا الإشعاع
              (NCRRT) المؤسس عام 1973 في مدينة نصر، ومركز المعامل الحارة وإدارة النفايات
              (HLWMC) المؤسس عام 1980 في أنشاص، والمركز القومي للأمان النووي والرقابة على
              الإشعاع (NCNSRC) المؤسس عام 1986 في مدينة نصر. يعمل في هذه المراكز
              الآلاف من الباحثين والمهندسين والفنيين المتخصصين.
            </p>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
