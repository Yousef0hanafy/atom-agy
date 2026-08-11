import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageBanner } from '@/components/eaea/PageBanner';
import { SectionWrapper } from '@/components/eaea/SectionWrapper';
import { SectionHeading } from '@/components/eaea/SectionHeading';
import { services, getService, serviceCategoryGroups } from '@/data/services';
import { getCenter } from '@/data/centers';
import { getFacility } from '@/data/facilities';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: 'غير موجود' };
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const groupLabel =
    serviceCategoryGroups.find((g) => g.key === service.categoryGroup)?.label ??
    '';

  const relatedFacilities = service.facilitySlugs
    .map((fs) => getFacility(fs))
    .filter((f): f is NonNullable<typeof f> => f !== undefined);

  const relatedCenters = service.centerSlugs
    .map((cs) => getCenter(cs))
    .filter((c): c is NonNullable<typeof c> => c !== undefined);

  return (
    <>
      <PageBanner
        title={service.title}
        breadcrumb={[
          { label: 'الخدمات', href: '/services' },
          { label: service.title, href: `/services/${service.slug}` },
        ]}
      />

      <SectionWrapper>
        <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">
          {/* Main content — 2/3 */}
          <div className="lg:col-span-2">
            {/* Full description */}
            <SectionHeading title="نظرة عامة" centered={false} />
            <p className="text-base leading-[2] text-foreground/90 sm:text-lg">
              {service.description}
            </p>

            {/* Beneficiaries — alt bg */}
            <div className="mt-16 rounded-sm bg-section-alt py-10 sm:mt-20 sm:py-12">
              <div className="px-0">
                <SectionHeading title="المستفيدون" centered={false} />
                <ul className="space-y-3">
                  {service.beneficiaries.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-3 text-base leading-[1.9] text-foreground/90"
                    >
                      <span
                        className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-gold"
                        aria-hidden="true"
                      />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Key metrics */}
            {service.keyMetrics.length > 0 && (
              <div className="mt-16 sm:mt-20">
                <SectionHeading title="مؤشرات الأداء" centered={false} />
                <div className="grid gap-4 sm:grid-cols-2">
                  {service.keyMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="bg-section-alt p-4"
                    >
                      <p className="text-sm text-muted-foreground">
                        {metric.label}
                      </p>
                      <p className="mt-1 text-base font-bold text-foreground">
                        {metric.value}
                      </p>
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
                    <dt className="text-muted-foreground">الفئة</dt>
                    <dd className="font-medium text-foreground">{service.category}</dd>
                  </div>
                  <div className="h-px bg-border" />
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">المجموعة</dt>
                    <dd className="font-medium text-foreground text-start">{groupLabel}</dd>
                  </div>
                </dl>
              </div>

              {/* Related facilities */}
              {relatedFacilities.length > 0 && (
                <div>
                  <h3 className="mb-4 text-base font-bold text-primary">
                    المنشآت المرتبطة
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

              {/* Related centers */}
              {relatedCenters.length > 0 && (
                <div>
                  <h3 className="mb-4 text-base font-bold text-primary">
                    المراكز المرتبطة
                  </h3>
                  <ul className="space-y-2.5">
                    {relatedCenters.map((center) => (
                      <li key={center.slug}>
                        <Link
                          href={`/centers/${center.slug}`}
                          className="block border-b border-border pb-2.5 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
                        >
                          {center.nameAr}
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