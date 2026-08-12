import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageBanner } from '@/components/eaea/PageBanner';
import { SectionWrapper } from '@/components/eaea/SectionWrapper';
import { SectionHeading } from '@/components/eaea/SectionHeading';
import { InstitutionalImage } from '@/components/eaea/InstitutionalImage';
import { facilities, getFacility } from '@/data/facilities';
import { getCenter } from '@/data/centers';
import { services } from '@/data/services';
import { getImageForEntity, getEaeaImage } from '@/data/images';

interface PageProps {
  params: Promise<{ slug: string }>;
}

const statusMap: Record<string, string> = {
  active: 'نشط',
  operational: 'نشط',
  shutdown: 'متوقف',
};

export async function generateStaticParams() {
  return facilities.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const facility = getFacility(slug);
  if (!facility) return { title: 'غير موجود' };
  return {
    title: facility.nameAr,
    description: facility.description,
  };
}

export default async function FacilityDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const facility = getFacility(slug);
  if (!facility) notFound();

  const center = getCenter(facility.centerSlug);
  const relatedServices = services.filter((s) =>
    s.facilitySlugs.includes(facility.slug)
  );
  const facilityImage = getImageForEntity(facility.slug);

  // For ETRR-2, show the reactor pool on the detail page
  // (the entrance/signage photo is used on the homepage hero)
  const detailImage = slug === 'etrr-2'
    ? getEaeaImage('etrr2-reactor-pool')
    : facilityImage;

  return (
    <>
      <PageBanner
        title={facility.nameAr}
        titleEn={facility.nameEn}
        breadcrumb={[
          { label: 'المنشآت', href: '/facilities' },
          { label: facility.nameAr, href: `/facilities/${facility.slug}` },
        ]}
      />

      {/* Hero image — documentary photograph of the actual facility */}
      <SectionWrapper className="!py-0">
        <InstitutionalImage
          alt={detailImage?.altAr || facility.nameAr}
          aspectRatio={detailImage?.aspectRatio || '16:9'}
          src={detailImage?.src}
          fallback="geometric"
          fallbackContent={facility.slug}
        />
        {detailImage && (
          <p className="mt-1.5 text-[0.6875rem] text-muted-foreground">
            {detailImage.depiction.substring(0, 200)} — المصدر: {detailImage.source}
          </p>
        )}
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid gap-10 lg:grid-cols-3 lg:gap-14">
          {/* Main content */}
          <div className="lg:col-span-2">
            <SectionHeading title="نظرة عامة" centered={false} />
            <p className="text-[0.875rem] leading-[1.9] text-foreground/90">
              {facility.descriptionLong}
            </p>

            {/* History */}
            {facility.history && (
              <div className="mt-10 border border-border bg-section-alt p-6 sm:p-8">
                <SectionHeading title="السياق التاريخي" centered={false} />
                <p className="text-[0.875rem] leading-[1.9] text-foreground/90">
                  {facility.history}
                </p>
              </div>
            )}

            {/* Technical specs */}
            {facility.specs.length > 0 && (
              <div className="mt-10">
                <SectionHeading title="المواصفات الفنية" centered={false} />
                <div className="grid gap-3 sm:grid-cols-2">
                  {facility.specs.map((spec) => (
                    <div key={spec.label} className="border border-border bg-section-alt p-3.5">
                      <dt className="text-[0.75rem] text-muted-foreground">
                        {spec.label}
                      </dt>
                      <dd className="mt-0.5 text-[0.875rem] font-medium text-foreground">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:border-r lg:border-border lg:pr-5">
            <div className="sticky top-24 space-y-8">
              <div className="border border-border bg-section-alt p-4">
                <h3 className="mb-3 text-[0.8125rem] font-bold text-primary">
                  معلومات سريعة
                </h3>
                <dl className="space-y-2.5 text-[0.8125rem]">
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">الموقع</dt>
                    <dd className="font-medium text-foreground text-start">
                      {facility.location}
                    </dd>
                  </div>
                  <div className="h-px bg-border" />
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">الحالة التشغيلية</dt>
                    <dd className="font-medium text-foreground">
                      {statusMap[facility.status] || facility.status}
                    </dd>
                  </div>
                  <div className="h-px bg-border" />
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">المركز التابع</dt>
                    <dd className="font-medium text-foreground text-start">
                      {center ? (
                        <Link
                          href={`/centers/${center.slug}`}
                          className="transition-colors hover:text-primary"
                        >
                          {center.nameAr}
                        </Link>
                      ) : (
                        facility.centerSlug
                      )}
                    </dd>
                  </div>
                </dl>
              </div>

              {relatedServices.length > 0 && (
                <div>
                  <h3 className="mb-3 text-[0.8125rem] font-bold text-primary">
                    الخدمات المرتبطة
                  </h3>
                  <ul className="space-y-2">
                    {relatedServices.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}`}
                          className="block border-b border-border pb-2 text-[0.8125rem] font-medium text-foreground/75 transition-colors hover:text-primary"
                        >
                          {service.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </SectionWrapper>
    </>
  );
}