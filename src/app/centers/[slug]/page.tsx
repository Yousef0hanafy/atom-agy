import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageBanner } from '@/components/eaea/PageBanner';
import { SectionWrapper } from '@/components/eaea/SectionWrapper';
import { SectionHeading } from '@/components/eaea/SectionHeading';
import { centers, getCenter } from '@/data/centers';
import { facilities, getFacility } from '@/data/facilities';
import { services, getService } from '@/data/services';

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

      <SectionWrapper>
        <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">
          {/* Main content — 2/3 */}
          <div className="lg:col-span-2">
            {/* Full description */}
            <SectionHeading title="نظرة عامة" centered={false} />
            <p className="text-base leading-[2] text-foreground/90 sm:text-lg">
              {center.descriptionLong}
            </p>

            {/* Divisions — alt */}
            <div className="mt-16 rounded-sm bg-section-alt py-10 sm:mt-20 sm:py-12">
              <div className="px-0">
                <SectionHeading title="الأقسام والوحدات" centered={false} />
                <div className="space-y-6">
                  {center.divisions.map((division) => (
                    <div
                      key={division.name}
                      className="border-r-4 border-gold bg-background py-4 pr-5"
                    >
                      <h3 className="text-base font-bold text-primary sm:text-lg">
                        {division.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-foreground/80">
                        {division.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Research areas */}
            <div className="mt-16 sm:mt-20">
              <SectionHeading title="مجالات البحث" centered={false} />
              <ul className="space-y-3">
                {center.researchAreas.map((area) => (
                  <li
                    key={area}
                    className="flex items-start gap-3 text-base leading-[1.9] text-foreground/90"
                  >
                    <span
                      className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-gold"
                      aria-hidden="true"
                    />
                    {area}
                  </li>
                ))}
              </ul>
            </div>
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

              {/* Related facilities */}
              {relatedFacilities.length > 0 && (
                <div>
                  <h3 className="mb-4 text-base font-bold text-primary">
                    المنشآت التابعة
                  </h3>
                  <ul className="space-y-2.5">
                    {relatedFacilities.map((facility) => (
                      <li key={facility.slug}>
                        <Link
                          href={`/facilities/${facility.slug}`}
                          className="block border-b border-border pb-2.5 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
                        >
                          {facility.nameAr}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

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