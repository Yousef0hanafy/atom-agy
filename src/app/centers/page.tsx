import type { Metadata } from 'next';
import Link from 'next/link';
import { PageBanner } from '@/components/eaea/PageBanner';
import { SectionWrapper } from '@/components/eaea/SectionWrapper';
import { InstitutionalImage } from '@/components/eaea/InstitutionalImage';
import { centers } from '@/data/centers';
import { getImageForEntity } from '@/data/images';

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
        <div className="grid gap-5 sm:grid-cols-2">
          {centers.map((center) => {
            const centerImage = getImageForEntity(center.slug);
            return (
              <Link
                key={center.slug}
                href={`/centers/${center.slug}`}
                className="group block border border-border transition-colors hover:border-primary/20"
              >
                <InstitutionalImage
                  alt={centerImage?.altAr || center.nameAr}
                  aspectRatio="16:9"
                  src={centerImage?.src}
                  fallback="geometric"
                  fallbackContent={center.abbr}
                />
                <div className="p-4">
                  <h2 className="text-[0.9375rem] font-bold text-primary group-hover:text-primary/80">
                    {center.nameAr}
                  </h2>
                  <p className="mt-0.5 text-[0.6875rem] text-muted-foreground" dir="ltr">
                    {center.nameEn}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="text-[0.6875rem] font-semibold text-gold">
                      {center.abbr}
                    </span>
                    <span className="border border-border bg-section-alt px-1.5 py-px text-[0.6875rem] text-muted-foreground">
                      {center.year}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[0.6875rem] text-muted-foreground">
                    {center.location}
                  </p>
                  <p className="mt-2 text-[0.8125rem] leading-[1.8] text-foreground/80 line-clamp-2">
                    {center.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </SectionWrapper>
    </>
  );
}
