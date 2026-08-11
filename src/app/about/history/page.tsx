import type { Metadata } from 'next';
import { PageBanner } from '@/components/eaea/PageBanner';
import { SectionWrapper } from '@/components/eaea/SectionWrapper';
import { SectionHeading } from '@/components/eaea/SectionHeading';
import { TimelineItem } from '@/components/eaea/TimelineItem';
import { timeline, historicalEras } from '@/data/timeline';

export const metadata: Metadata = {
  title: 'المسيرة التاريخية',
  description:
    'مسيرة هيئة الطاقة الذرية المصرية منذ التأسيس عام 1955: من أول مفاعل بحثي عربي إلى الاعتمادات الدولية المتقدمة في القياسات الإشعاعية.',
};

export default function HistoryPage() {
  return (
    <>
      <PageBanner
        title="المسيرة التاريخية"
        titleEn="History"
        breadcrumb={[
          { label: 'عن الهيئة', href: '/about' },
          { label: 'المسيرة التاريخية', href: '/about/history' },
        ]}
      />

      {/* Section 1: Historical Eras */}
      <SectionWrapper>
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
          <SectionHeading
            title="الحقب التاريخية"
            subtitle="أكثر من ستة عقود من البحث والتطوير في التطبيقات السلمية للطاقة الذرية"
          />
          <div className="space-y-0">
            {historicalEras.map((era, i) => (
              <div
                key={era.period}
                className={`${i > 0 ? 'border-t border-border' : ''} py-8 first:pt-0 last:pb-0`}
              >
                <h3 className="text-lg font-bold text-primary sm:text-xl">
                  {era.title}
                </h3>
                <span className="mt-1 inline-block text-sm font-semibold text-gold">
                  {era.period}
                </span>
                <p className="mt-3 text-base leading-[1.9] text-foreground/90">
                  {era.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Section 2: Full Timeline */}
      <SectionWrapper alt>
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
          <SectionHeading
            title="الخط الزمني"
            subtitle="محطات رئيسية في مسيرة هيئة الطاقة الذرية المصرية"
          />
          <div>
            {timeline.map((item, i) => (
              <TimelineItem
                key={item.year + item.event.slice(0, 20)}
                year={item.year}
                event={item.event}
                isLast={i === timeline.length - 1}
              />
            ))}
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
