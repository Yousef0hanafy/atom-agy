import type { Metadata } from 'next';
import { MapPin, Mail, Globe, FlaskConical } from 'lucide-react';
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

      {/* ── Section 1: Main Address & Info ──────────────────── */}
      <SectionWrapper id="main-info">
        <SectionHeading title="المقر الرئيسي" />

        <div className="mx-auto max-w-3xl sm:grid sm:grid-cols-2 sm:gap-6">
          {/* Headquarters */}
          <div className="flex items-start gap-4 py-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/5">
              <MapPin className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-foreground">
                المقر الرئيسي
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                ٣ شارع أحمد الزمر، حي مدينة نصر، القاهرة
              </p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start gap-4 py-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/5">
              <Mail className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-foreground">
                البريد الإلكتروني
              </h3>
              <p
                className="mt-1 text-sm leading-relaxed text-muted-foreground"
                dir="ltr"
              >
                info@eaea.org.eg
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                @eaea.org.eg للمراسلات العامة
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                @eaea.sci.eg للمراسلات العلمية
              </p>
            </div>
          </div>

          {/* Website */}
          <div className="flex items-start gap-4 py-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/5">
              <Globe className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-foreground">
                البوابة الإلكترونية
              </h3>
              <p
                className="mt-1 text-sm leading-relaxed text-muted-foreground"
                dir="ltr"
              >
                www.eaea.org.eg
              </p>
            </div>
          </div>

          {/* Nuclear Complex */}
          <div className="flex items-start gap-4 py-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/5">
              <FlaskConical className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-foreground">
                المجمع النووي
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                أنشاص، محافظة الشرقية (~60 كم شمال شرق القاهرة)
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ── Section 2: Radiation Inspection Outlets ──────────── */}
      <SectionWrapper id="inspection-outlets" alt>
        <SectionHeading title="منافذ الفحص الإشعاعي" />

        <div className="mx-auto max-w-3xl">
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            فرق الفحص الإشعاعي تنتشر في 6 منافذ: ميناء الإسكندرية، الدخيلة،
            دمياط، شرق بورسعيد، غرب بورسعيد، مطار القاهرة الدولي.
          </p>
        </div>
      </SectionWrapper>
    </>
  );
}
