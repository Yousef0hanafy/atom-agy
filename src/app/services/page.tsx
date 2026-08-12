import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { PageBanner } from '@/components/eaea/PageBanner';
import { SectionWrapper } from '@/components/eaea/SectionWrapper';
import { services, serviceCategoryGroups } from '@/data/services';

export const metadata: Metadata = {
  title: 'الخدمات والتطبيقات',
  description:
    'خدمات وتطبيقات هيئة الطاقة الذرية المصرية في المجالات الطبية والصناعية والعلمية والبيئية وبناء القدرات البشرية.',
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        title="الخدمات والتطبيقات"
        titleEn="Services"
        breadcrumb={[{ label: 'الخدمات', href: '/services' }]}
      />

      {/* ═══════════════════════════════════════════════════════════
         EDITORIAL CONTEXT: What does EAEA provide and to whom?
      ═══════════════════════════════════════════════════════════ */}
      <SectionWrapper>
        <div className="mx-auto max-w-3xl">
          <div className="space-y-4 text-[0.875rem] leading-[1.9] text-foreground/85">
            <p>
              تُقدّم الهيئة تسع خدمات في مجالات طبية وصناعية وعلمية وبيئية.
              بعضها خدمات سيادية حصرية (مثل الفحص الجمركي وإدارة النفايات المشعة)،
              وبعضها خدمات إنتاجية تخدم السوق المحلي (مثل النظائر الطبية والتشعيع الصناعي).
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* ═══════════════════════════════════════════════════════════
         SERVICES — Grouped with editorial framing per category
      ═══════════════════════════════════════════════════════════ */}
      <SectionWrapper alt>
        <div className="mx-auto max-w-3xl">
          {serviceCategoryGroups.map((group) => {
            const groupServices = services.filter(
              (s) => s.categoryGroup === group.key
            );
            if (groupServices.length === 0) return null;

            return (
              <div key={group.key} className="mb-10 last:mb-0">
                <h2 className="text-[0.9375rem] font-bold text-primary">
                  {group.label}
                </h2>
                <div className="gold-line mt-2.5" aria-hidden="true" />

                <div className="mt-4">
                  {groupServices.map((service, idx) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className={`group flex items-center gap-4 py-4 transition-colors hover:bg-section-alt/30 ${
                        idx < groupServices.length - 1
                          ? 'border-b border-border'
                          : ''
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <h3 className="text-[0.8125rem] font-semibold text-primary group-hover:text-primary/80">
                          {service.title}
                        </h3>
                        <p className="mt-1 text-[0.8125rem] leading-[1.8] text-muted-foreground line-clamp-2">
                          {service.summary}
                        </p>
                      </div>
                      <ChevronLeft
                        className="h-4 w-4 shrink-0 text-border transition-colors group-hover:text-gold"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </SectionWrapper>
    </>
  );
}
