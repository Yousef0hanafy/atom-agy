import type { Metadata } from 'next';
import { PageBanner } from '@/components/eaea/PageBanner';
import { SectionWrapper } from '@/components/eaea/SectionWrapper';
import { SectionHeading } from '@/components/eaea/SectionHeading';

export const metadata: Metadata = {
  title: 'التواصل',
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="التواصل"
        titleEn="Contact"
        breadcrumb={[{ label: 'التواصل', href: '/contact' }]}
      />

      {/* Main Address & Info */}
      <SectionWrapper id="main-info">
        <SectionHeading title="المقر الرئيسي" />

        <div className="mx-auto max-w-3xl">
          <div className="border border-border divide-y divide-border">
            {/* Headquarters */}
            <div className="flex flex-col gap-1.5 p-4 sm:flex-row sm:items-center sm:gap-4">
              <dt className="text-[0.75rem] font-bold text-primary shrink-0 w-24">المقر الرئيسي</dt>
              <dd className="text-[0.8125rem] text-foreground/80">
                ٣ شارع أحمد الزمر، حي مدينة نصر، القاهرة
              </dd>
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5 p-4 sm:flex-row sm:items-start sm:gap-4">
              <dt className="text-[0.75rem] font-bold text-primary shrink-0 w-24">البريد الإلكتروني</dt>
              <dd className="text-[0.8125rem] text-foreground/80">
                <p dir="ltr" className="text-right">info@eaea.org.eg</p>
                <p className="mt-1">@eaea.org.eg للمراسلات العامة</p>
                <p>@eaea.sci.eg للمراسلات العلمية</p>
              </dd>
            </div>

            {/* Website */}
            <div className="flex flex-col gap-1.5 p-4 sm:flex-row sm:items-center sm:gap-4">
              <dt className="text-[0.75rem] font-bold text-primary shrink-0 w-24">البوابة الإلكترونية</dt>
              <dd className="text-[0.8125rem] text-foreground/80" dir="ltr">
                www.eaea.org.eg
              </dd>
            </div>

            {/* Nuclear Complex */}
            <div className="flex flex-col gap-1.5 p-4 sm:flex-row sm:items-start sm:gap-4">
              <dt className="text-[0.75rem] font-bold text-primary shrink-0 w-24">المجمع النووي</dt>
              <dd className="text-[0.8125rem] text-foreground/80">
                أنشاص، محافظة الشرقية (~60 كم شمال شرق القاهرة)
              </dd>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Radiation Inspection Outlets */}
      <SectionWrapper id="inspection-outlets" alt>
        <SectionHeading title="منافذ الفحص الإشعاعي" />

        <div className="mx-auto max-w-3xl">
          <p className="text-[0.8125rem] leading-[1.8] text-foreground/80">
            فرق الفحص الإشعاعي تنتشر في 6 منافذ: ميناء الإسكندرية، الدخيلة،
            دمياط، شرق بورسعيد، غرب بورسعيد، مطار القاهرة الدولي.
          </p>
        </div>
      </SectionWrapper>
    </>
  );
}
