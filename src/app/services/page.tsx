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

      <SectionWrapper>
        <div className="mx-auto max-w-4xl">
          {serviceCategoryGroups.map((group) => {
            const groupServices = services.filter(
              (s) => s.categoryGroup === group.key
            );
            if (groupServices.length === 0) return null;

            return (
              <div key={group.key} className="mb-12 last:mb-0">
                <div className="mb-5">
                  <h2 className="text-lg font-bold text-primary sm:text-xl">
                    {group.label}
                  </h2>
                  <div className="gold-line mt-2.5" aria-hidden="true" />
                </div>

                <div>
                  {groupServices.map((service, idx) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className={`group flex items-center gap-4 py-4 transition-colors hover:bg-section-alt/50 ${
                        idx < groupServices.length - 1
                          ? 'border-b border-border'
                          : ''
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <h3 className="text-[0.875rem] font-semibold text-primary">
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
