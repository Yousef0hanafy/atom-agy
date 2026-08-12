import type { Metadata } from 'next';
import Link from 'next/link';
import { PageBanner } from '@/components/eaea/PageBanner';
import { SectionWrapper } from '@/components/eaea/SectionWrapper';
import { EntityLink } from '@/components/eaea/EntityLink';
import { InstitutionalImage } from '@/components/eaea/InstitutionalImage';
import { facilities } from '@/data/facilities';
import { getCenter } from '@/data/centers';
import { getImageForEntity, getImageForEntityExcluding } from '@/data/images';

export const metadata: Metadata = {
  title: 'المنشآت الرئيسية',
  description:
    'دليل المنشآت الرئيسية لهيئة الطاقة الذرية المصرية: المفاعلات البحثية، مصانع النظائر المشعة، وحدات التشعيع الصناعي، والمعامل المتخصصة.',
};

export default function FacilitiesPage() {
  return (
    <>
      <PageBanner
        title="المنشآت الرئيسية"
        titleEn="Major Facilities"
        breadcrumb={[{ label: 'المنشآت', href: '/facilities' }]}
      />

      <SectionWrapper>
        <div className="mx-auto max-w-4xl">
          {facilities.map((facility, index) => {
            const isEven = index % 2 === 1;
            const center = getCenter(facility.centerSlug);
            // Use highest-priority image for each facility
            // For ETRR-2, prefer the aerial view on this listing page
            // (the detail page uses the reactor pool instead)
            const facilityImage = facility.slug === 'etrr-2'
              ? getImageForEntityExcluding('etrr-2', 'etrr2-reactor-pool') || getImageForEntity('etrr-2')
              : getImageForEntity(facility.slug);

            return (
              <div
                key={facility.slug}
                className={`py-6 ${index < facilities.length - 1 ? 'border-b border-border' : ''}`}
              >
                <div
                  className={`flex flex-col gap-5 ${
                    isEven
                      ? 'lg:flex-row-reverse'
                      : 'lg:flex-row'
                  }`}
                >
                  <div className="lg:w-[44%]">
                    <InstitutionalImage
                      alt={facilityImage?.altAr || facility.nameAr}
                      aspectRatio={facilityImage?.aspectRatio || '16:9'}
                      src={facilityImage?.src}
                      fallback="solid"
                    />
                  </div>

                  <div className="lg:w-[56%]">
                    <h2 className="text-[1rem] font-bold text-foreground">
                      {facility.nameAr}
                    </h2>
                    <p className="text-[0.6875rem] text-muted-foreground" dir="ltr">
                      {facility.nameEn}
                    </p>
                    <p className="mt-0.5 text-[0.75rem] text-muted-foreground">
                      {facility.location}
                    </p>
                    {center && (
                      <p className="text-[0.75rem] text-muted-foreground">
                        <EntityLink href={`/centers/${center.slug}`}>{center.nameAr}</EntityLink>
                      </p>
                    )}
                    <p className="mt-2 text-[0.8125rem] leading-[1.85] text-foreground">
                      {facility.description}
                    </p>
                    <Link
                      href={`/facilities/${facility.slug}`}
                      className="mt-3 inline-block text-[0.8125rem] font-medium text-primary"
                    >
                      التفاصيل
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </SectionWrapper>
    </>
  );
}