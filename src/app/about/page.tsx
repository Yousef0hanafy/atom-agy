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

export default function AboutPage() {
  // Use the facility with Arabic signage — proves institutional presence
  const heroImage = getEaeaImage('eaea-facility-signage');

  return (
    <>
      <PageBanner
        title="نبذة عن الهيئة"
        titleEn="About EAEA"
        breadcrumb={[{ label: 'عن الهيئة', href: '/about' }]}
      />

      {/* Institutional photograph — EAEA building with Arabic signage */}
      {heroImage && (
        <SectionWrapper className="!py-0">
          <InstitutionalImage
            src={heroImage.src}
            alt={heroImage.altAr}
            aspectRatio={heroImage.aspectRatio}
          />
          <p className="mt-1.5 text-[0.6875rem] text-muted-foreground">
            مباني الهيئة المصرية للطاقة الذرية — المصدر: {heroImage.source}
          </p>
        </SectionWrapper>
      )}

      {/* Section 1: Identity */}
      <SectionWrapper>
        <div className="prose-container">
          <SectionHeading
            title="هوية الهيئة"
            subtitle="الكيان المؤسسي الرائد في التطبيقات السلمية للطاقة الذرية في مصر"
          />
          <div className="space-y-3.5 text-[0.875rem] leading-[1.9] text-foreground/90">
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

      {/* Section 2: Key Facts — institutional strip */}
      <section className="bg-primary py-5 sm:py-6">
        <div className="section-container">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:gap-x-10">
            <span className="text-[0.8125rem] text-white/75">
              <span className="font-bold text-white">١٩٥٥</span> — سنة التأسيس
            </span>
            <span className="hidden h-3.5 w-px bg-gold/40 sm:block" aria-hidden="true" />
            <span className="text-[0.8125rem] text-white/75">
              <span className="font-bold text-white">٤</span> مراكز بحثية
            </span>
            <span className="hidden h-3.5 w-px bg-gold/40 sm:block" aria-hidden="true" />
            <span className="text-[0.8125rem] text-white/75">
              <span className="font-bold text-white">١٠+</span> منشآت
            </span>
            <span className="hidden h-3.5 w-px bg-gold/40 sm:block" aria-hidden="true" />
            <span className="text-[0.8125rem] text-white/75">
              <span className="font-bold text-white">٩</span> مجالات خدمية
            </span>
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
          <div className="space-y-3.5 text-[0.875rem] leading-[1.9] text-foreground/90">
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
