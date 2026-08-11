import type { Metadata } from 'next';
import Link from 'next/link';
import { PageBanner } from '@/components/eaea/PageBanner';
import { SectionWrapper } from '@/components/eaea/SectionWrapper';
import { InstitutionalImage } from '@/components/eaea/InstitutionalImage';
import { centers } from '@/data/centers';

export const metadata: Metadata = {
  title: 'المراكز البحثية',
  description:
    'المراكز البحثية الأربعة لهيئة الطاقة الذرية المصرية: مركز البحوث النووية، المركز القومي لبحوث وتكنولوجيا الإشعاع، مركز المعامل الحارة وإدارة النفايات، والمركز القومي للأمان النووي.',
};

export default function CentersPage() {
  return (
    <>
      <PageBanner
        title="المراكز البحثية"
        titleEn="Research Centers"
        breadcrumb={[{ label: 'المراكز البحثية', href: '/centers' }]}
      />

      <SectionWrapper>
        <div className="grid gap-8 sm:grid-cols-2">
          {centers.map((center) => (
            <Link
              key={center.slug}
              href={`/centers/${center.slug}`}
              className="group block border border-border transition-colors hover:border-primary/30"
            >
              <InstitutionalImage
                alt={center.nameAr}
                aspectRatio="16:9"
                fallback="geometric"
                fallbackContent={center.abbr}
              />
              <div className="p-5 sm:p-6">
                <h2 className="text-xl font-bold text-primary group-hover:text-primary/80">
                  {center.nameAr}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground" dir="ltr">
                  {center.nameEn}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <span className="text-xs font-medium text-gold">
                    {center.abbr}
                  </span>
                  <span className="rounded-sm border border-border bg-section-alt px-2 py-0.5 text-xs text-muted-foreground">
                    {center.year}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {center.location}
                </p>
                <p className="mt-3 text-sm leading-[1.8] text-foreground/80 line-clamp-2">
                  {center.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}
