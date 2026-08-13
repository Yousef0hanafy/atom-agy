import type { Metadata } from 'next';
import { PageBanner } from '@/components/eaea/PageBanner';
import { SectionWrapper } from '@/components/eaea/SectionWrapper';

export const metadata: Metadata = {
   title: 'التواصل',
  description:
    'معلومات التواصل مع هيئة الطاقة الذرية: المقر الرئيسي في مدينة نصر، والمجمع النووي في أنشاص.',
};

export default function ContactPage() {
   return (
    <>
      <PageBanner
        title="التواصل"
        titleEn="Contact"
        breadcrumb={[{ label: 'التواصل', href: '/contact' }]}
      />

      {/* ═══════════════════════════════════════════════════════════
         PRIMARY: Official contact information
      ═══════════════════════════════════════════════════════════ */}
      <SectionWrapper>
        <div className="mx-auto max-w-3xl">
          <dl className="border border-border divide-y divide-border">
            {/* Headquarters */}
            <div className="flex flex-col gap-1.5 p-4 sm:flex-row sm:items-center sm:gap-4">
              <dt className="text-[0.75rem] font-bold text-primary shrink-0 w-28">المقر الرئيسي</dt>
              <dd className="text-[0.8125rem] text-foreground/80">
                ٣ شارع أحمد الزمر، حي مدينة نصر، القاهرة
              </dd>
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5 p-4 sm:flex-row sm:items-start sm:gap-4">
              <dt className="text-[0.75rem] font-bold text-primary shrink-0 w-28">البريد الإلكتروني</dt>
              <dd className="text-[0.8125rem] text-foreground/80">
                <p dir="ltr" className="text-right">info@eaea.org.eg</p>
                <p className="mt-1 text-[0.75rem] text-muted-foreground">
                  <span>@eaea.org.eg للمراسلات العامة</span>
                  {' — '}
                  <span>@eaea.sci.eg للمراسلات العلمية</span>
                </p>
              </dd>
            </div>

            {/* Website */}
            <div className="flex flex-col gap-1.5 p-4 sm:flex-row sm:items-center sm:gap-4">
              <dt className="text-[0.75rem] font-bold text-primary shrink-0 w-28">البوابة الإلكترونية</dt>
              <dd className="text-[0.8125rem] text-foreground/80" dir="ltr">
                www.eaea.org.eg
              </dd>
            </div>

            {/* Nuclear Complex */}
            <div className="flex flex-col gap-1.5 p-4 sm:flex-row sm:items-start sm:gap-4">
              <dt className="text-[0.75rem] font-bold text-primary shrink-0 w-28">المجمع النووي</dt>
              <dd className="text-[0.8125rem] text-foreground/80">
                أنشاص، محافظة الشرقية (~60 كم شمال شرق القاهرة)
              </dd>
            </div>
          </dl>
        </div>
      </SectionWrapper>

      {/* ═══════════════════════════════════════════════════════════
         SUPPORTING: Operational presence
      ═══════════════════════════════════════════════════════════ */}
      <SectionWrapper alt>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-[0.9375rem] font-bold text-primary">
            منافذ الفحص الإشعاعي الجمركي
          </h2>
          <div className="gold-line mt-2.5" aria-hidden="true" />
          <div className="mt-5 space-y-4 text-[0.875rem] leading-[1.9] text-foreground/85">
            <p>
              تُغطّي فرق الفحص الإشعاعي ستة منافذ جمركية ضمن خدمة الفحص الإشعاعي
              الإلزامية التي تُقدّمها الهيئة بالتعاون مع مصلحة الجمارك المصرية.
            </p>
            <ul className="flex flex-wrap gap-2.5" role="list">
              {['ميناء الإسكندرية', 'الدخيلة', 'دمياط', 'شرق بورسعيد', 'غرب بورسعيد', 'مطار القاهرة الدولي'].map((port) => (
                <li
                  key={port}
                  className="border border-border bg-background px-3 py-1.5 text-[0.75rem] text-foreground/75"
                >
                  {port}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
