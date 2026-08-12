import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageBanner } from '@/components/eaea/PageBanner';
import { SectionWrapper } from '@/components/eaea/SectionWrapper';
import { SectionHeading } from '@/components/eaea/SectionHeading';
import { InstitutionalImage } from '@/components/eaea/InstitutionalImage';
import { centers, getCenter } from '@/data/centers';
import { facilities, getFacility } from '@/data/facilities';
import { services, getService } from '@/data/services';
import { getImageForEntity } from '@/data/images';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return centers.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const center = getCenter(slug);
  if (!center) return { title: 'غير موجود' };
  return {
    title: center.nameAr,
    description: center.description,
  };
}

export default async function CenterDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const center = getCenter(slug);
  if (!center) notFound();

  const relatedFacilities = facilities.filter(
    (f) => f.centerSlug === center.slug
  );
  const relatedServices = services.filter(
    (s) => s.centerSlugs.includes(center.slug)
  );
  const centerImage = getImageForEntity(center.slug);

  return (
    <>
      <PageBanner
        title={center.nameAr}
        titleEn={center.nameEn}
        breadcrumb={[
          { label: 'المراكز البحثية', href: '/centers' },
          { label: center.nameAr, href: `/centers/${center.slug}` },
        ]}
      />

      {/* Institutional photograph — if available for this center */}
      {centerImage && (
        <SectionWrapper className="!py-0">
          <InstitutionalImage
            src={centerImage.src}
            alt={centerImage.altAr}
            aspectRatio="16:9"
          />
          {centerImage.attribution && (
            <p className="mt-1.5 text-[0.6875rem] text-muted-foreground">
              المصدر: {centerImage.attribution}
            </p>
          )}
        </SectionWrapper>
      )}

      <SectionWrapper>
        <div className="grid gap-10 lg:grid-cols-3 lg:gap-14">
          {/* Main content — 2/3 */}
          <div className="lg:col-span-2">
            {/* Full description */}
            <SectionHeading title="نظرة عامة" centered={false} />
            <p className="text-[0.875rem] leading-[1.9] text-foreground/90">
              {center.descriptionLong}
            </p>

            {/* Related facilities — with photography evidence */}
            {relatedFacilities.length > 0 && (
              <div className="mt-10">
                <SectionHeading title="المنشآت التابعة" centered={false} />
                <div className="space-y-5">
                  {relatedFacilities.slice(0, 3).map((facility) => {
                    const facilityImage = getImageForEntity(facility.slug);
                    return (
                      <Link
                        key={facility.slug}
                        href={`/facilities/${facility.slug}`}
                        className="group block border border-border transition-colors hover:border-primary/20"
                      >
                        <div className="flex flex-col gap-4 sm:flex-row">
                          <div className="sm:w-[40%]">
                            <InstitutionalImage
                              alt={facilityImage?.altAr || facility.nameAr}
                              aspectRatio="3:2"
                              src={facilityImage?.src}
                              fallback="solid"
                            />
                          </div>
                          <div className="sm:w-[60%] p-3.5 sm:p-0">
                            <h3 className="text-[0.875rem] font-bold text-foreground group-hover:text-primary/80">
                              {facility.nameAr}
                            </h3>
                            <p className="text-[0.6875rem] text-muted-foreground" dir="ltr">
                              {facility.nameEn}
                            </p>
                            <p className="mt-1.5 text-[0.75rem] leading-[1.8] text-foreground/80 line-clamp-3">
                              {facility.description}
                            </p>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
                {relatedFacilities.length > 3 && (
                  <div className="mt-3">
                    <Link
                      href="/facilities"
                      className="inline-flex items-center gap-1 text-[0.8125rem] font-medium text-primary"
                    >
                      جميع المنشآت التابعة
                    </Link>
                  </div>
                )}
              </div>
            )}

            {/* Research areas */}
            <div className="mt-10">
              <SectionHeading title="مجالات البحث" centered={false} />
              <ul className="space-y-2.5">
                {center.researchAreas.map((area) => (
                  <li
                    key={area}
                    className="flex items-start gap-2.5 text-[0.875rem] leading-[1.85] text-foreground/85"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold"
                      aria-hidden="true"
                    />
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar — 1/3 */}
          <aside className="lg:border-r lg:border-border lg:pr-5">
            <div className="sticky top-24 space-y-7">
              {/* Quick facts */}
              <div className="border border-border bg-section-alt p-4">
                <h3 className="mb-3 text-[0.8125rem] font-bold text-primary">
                  معلومات سريعة
                </h3>
                <dl className="space-y-2.5 text-[0.8125rem]">
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">التأسيس</dt>
                    <dd className="font-medium text-foreground">{center.year}</dd>
                  </div>
                  <div className="h-px bg-border" />
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">الموقع</dt>
                    <dd className="font-medium text-foreground text-start">{center.location}</dd>
                  </div>
                  <div className="h-px bg-border" />
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">الاختصار</dt>
                    <dd className="font-medium text-gold" dir="ltr">{center.abbr}</dd>
                  </div>
                </dl>
              </div>

              {/* Divisions */}
              <div>
                <h3 className="mb-3 text-[0.8125rem] font-bold text-primary">
                  الأقسام والوحدات
                </h3>
                <div className="space-y-3">
                  {center.divisions.map((division) => (
                    <div
                      key={division.name}
                      className="border-r-2 border-gold py-2.5 pr-4"
                    >
                      <h4 className="text-[0.8125rem] font-bold text-primary">
                        {division.name}
                      </h4>
                      <p className="mt-0.5 text-[0.75rem] leading-[1.75] text-foreground/70">
                        {division.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Related services */}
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
