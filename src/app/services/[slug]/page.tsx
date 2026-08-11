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
        <div className="grid gap-10 lg:grid-cols-3 lg:gap-14">
          {/* Main content — 2/3 */}
          <div className="lg:col-span-2">
            <SectionHeading title="نظرة عامة" centered={false} />
            <p className="text-[0.875rem] leading-[1.9] text-foreground/90">
              {service.description}
            </p>

            {/* Beneficiaries */}
            <div className="mt-10 border border-border bg-section-alt p-6 sm:p-8">
              <SectionHeading title="المستفيدون" centered={false} />
              <ul className="space-y-2.5">
                {service.beneficiaries.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2.5 text-[0.875rem] leading-[1.85] text-foreground/85"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold"
                      aria-hidden="true"
                    />
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            {/* Key metrics */}
            {service.keyMetrics.length > 0 && (
              <div className="mt-10">
                <SectionHeading title="مؤشرات الأداء" centered={false} />
                <div className="grid gap-3 sm:grid-cols-2">
                  {service.keyMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="border border-border bg-section-alt p-3.5"
                    >
                      <p className="text-[0.75rem] text-muted-foreground">
                        {metric.label}
                      </p>
                      <p className="mt-0.5 text-[0.875rem] font-bold text-foreground">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar — 1/3 */}
          <aside className="lg:border-r lg:border-border lg:pr-5">
            <div className="sticky top-24 space-y-8">
              <div className="border border-border bg-section-alt p-4">
                <h3 className="mb-3 text-[0.8125rem] font-bold text-primary">
                  معلومات سريعة
                </h3>
                <dl className="space-y-2.5 text-[0.8125rem]">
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

              {relatedFacilities.length > 0 && (
                <div>
                  <h3 className="mb-3 text-[0.8125rem] font-bold text-primary">
                    المنشآت المرتبطة
                  </h3>
                  <ul className="space-y-2">
                    {relatedFacilities.map((facility) => (
                      <li key={facility.slug}>
                        <Link
                          href={`/facilities/${facility.slug}`}
                          className="block border-b border-border pb-2 text-[0.8125rem] font-medium text-foreground/75 transition-colors hover:text-primary"
                        >
                          {facility.nameAr}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {relatedCenters.length > 0 && (
                <div>
                  <h3 className="mb-3 text-[0.8125rem] font-bold text-primary">
                    المراكز المرتبطة
                  </h3>
                  <ul className="space-y-2">
                    {relatedCenters.map((center) => (
                      <li key={center.slug}>
                        <Link
                          href={`/centers/${center.slug}`}
                          className="block border-b border-border pb-2 text-[0.8125rem] font-medium text-foreground/75 transition-colors hover:text-primary"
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