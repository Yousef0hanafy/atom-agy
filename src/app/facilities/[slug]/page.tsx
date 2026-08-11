import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageBanner } from '@/components/eaea/PageBanner';
import { SectionWrapper } from '@/components/eaea/SectionWrapper';
import { SectionHeading } from '@/components/eaea/SectionHeading';
import { InstitutionalImage } from '@/components/eaea/InstitutionalImage';
import { facilities, getFacility } from '@/data/facilities';
import { getCenter } from '@/data/centers';
import { services, getService } from '@/data/services';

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

      {/* Hero image */}
      <SectionWrapper className="!py-0">
        <InstitutionalImage
          alt={facility.nameAr}
          aspectRatio="21:9"
          fallback="geometric"
          fallbackContent={facility.slug}
        />
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">
          {/* Main content — 2/3 */}
          <div className="lg:col-span-2">
            {/* Full description */}
            <SectionHeading title="نظرة عامة" centered={false} />
            <p className="text-base leading-[2] text-foreground/90 sm:text-lg">
              {facility.descriptionLong}
            </p>

            {/* History — alt bg */}
            {facility.history && (
              <div className="mt-16 rounded-sm bg-section-alt py-10 sm:mt-20 sm:py-12">
                <SectionHeading title="السياق التاريخي" centered={false} />
                <p className="text-base leading-[2] text-foreground/90 sm:text-lg">
                  {facility.history}
                </p>
              </div>
            )}

            {/* Technical specs */}
            {facility.specs.length > 0 && (
              <div className="mt-16 sm:mt-20">
                <SectionHeading title="المواصفات الفنية" centered={false} />
                <div className="grid gap-4 sm:grid-cols-2">
                  {facility.specs.map((spec) => (
                    <div key={spec.label} className="bg-section-alt p-4">
                      <dt className="text-sm text-muted-foreground">
                        {spec.label}
                      </dt>
                      <dd className="mt-1 font-medium text-foreground">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar — 1/3 */}
          <aside className="lg:border-r lg:border-border lg:pr-6">
            <div className="sticky top-8 space-y-10">
              {/* Quick facts */}
              <div className="bg-section-alt rounded-sm p-5">
                <h3 className="mb-4 text-base font-bold text-primary">
                  معلومات سريعة
                </h3>
                <dl className="space-y-3 text-sm">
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

              {/* Related services */}
              {relatedServices.length > 0 && (
                <div>
                  <h3 className="mb-4 text-base font-bold text-primary">
                    الخدمات المرتبطة
                  </h3>
                  <ul className="space-y-2.5">
                    {relatedServices.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}`}
                          className="block border-b border-border pb-2.5 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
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