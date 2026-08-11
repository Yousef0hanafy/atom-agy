import type { Metadata } from 'next';
import Link from 'next/link';
import { PageBanner } from '@/components/eaea/PageBanner';
import { SectionWrapper } from '@/components/eaea/SectionWrapper';
import { InstitutionalImage } from '@/components/eaea/InstitutionalImage';
import { facilities } from '@/data/facilities';
import { getCenter } from '@/data/centers';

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
            const fallbackAbbr = facility.slug.slice(0, 4).toUpperCase();
            const center = getCenter(facility.centerSlug);

            return (
              <div
                key={facility.slug}
                className={`border-b border-border py-8 ${index === facilities.length - 1 ? 'border-b-0 pb-0' : ''}`}
              >
                <div
                  className={`flex flex-col gap-8 ${
                    isEven
                      ? 'lg:flex-row-reverse'
                      : 'lg:flex-row'
                  }`}
                >
                  <div className="lg:w-[45%]">
                    <InstitutionalImage
                      alt={facility.nameAr}
                      aspectRatio="16:9"
                      fallback="geometric"
                      fallbackContent={fallbackAbbr}
                    />
                  </div>

                  <div className="lg:w-[55%]">
                    <h2 className="text-xl font-bold text-foreground">
                      {facility.nameAr}
                    </h2>
                    <p className="text-sm text-muted-foreground" dir="ltr">
                      {facility.nameEn}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {facility.location}
                    </p>
                    {center && (
                      <p className="text-sm text-muted-foreground">
                        {center.nameAr}
                      </p>
                    )}
                    <p className="mt-3 text-sm leading-relaxed text-foreground">
                      {facility.description}
                    </p>
                    <Link
                      href={`/facilities/${facility.slug}`}
                      className="mt-4 inline-block text-sm font-medium text-primary"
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
