import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageBanner } from '@/components/eaea/PageBanner';
import { SectionWrapper } from '@/components/eaea/SectionWrapper';
import { EntityLink, NextSteps } from '@/components/eaea/EntityLink';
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

  // Get other services in the same group for "explore more"
  const siblingServices = services.filter(
    (s) => s.categoryGroup === service.categoryGroup && s.slug !== service.slug
  );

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
        <div className="mx-auto max-w-3xl">
          {/* Primary: Category context + Description */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.75rem] text-muted-foreground">
            <span>{groupLabel}</span>
            <span className="h-1 w-1 bg-border" aria-hidden="true" />
            <span>الفئة {service.category}</span>
          </div>

          <div className="mt-5 space-y-4 text-[0.875rem] leading-[1.9] text-foreground/90">
            <p>{service.description}</p>
          </div>

          {/* Secondary: Who it serves — with editorial framing */}
          <div className="mt-10">
            <h2 className="text-[0.9375rem] font-bold text-primary">
              من يستفيد من هذه الخدمة
            </h2>
            <div className="gold-line mt-2.5" aria-hidden="true" />
            <div className="mt-5 space-y-2.5">
              {service.beneficiaries.map((b) => (
                <div
                  key={b}
                  className="flex items-start gap-2.5 text-[0.875rem] leading-[1.85] text-foreground/85"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold"
                    aria-hidden="true"
                  />
                  {b}
                </div>
              ))}
            </div>
          </div>

          {/* Evidence: Key metrics — only if meaningful */}
          {service.keyMetrics.length > 0 && (
            <div className="mt-10">
              <h2 className="text-[0.9375rem] font-bold text-primary">
                مؤشرات
              </h2>
              <div className="gold-line mt-2.5" aria-hidden="true" />
              <dl className="mt-5 grid gap-0 border border-border sm:grid-cols-2">
                {service.keyMetrics.map((metric, i) => (
                  <div
                    key={metric.label}
                    className={`p-3.5 ${
                      i < service.keyMetrics.length - 1 ? 'border-b border-border' : ''
                    } ${
                      i % 2 === 0 && i < service.keyMetrics.length - (service.keyMetrics.length % 2 === 0 ? 0 : 1)
                        ? 'sm:border-b-0 sm:border-l border-border'
                        : ''
                    }`}
                  >
                    <dt className="text-[0.75rem] text-muted-foreground">
                      {metric.label}
                    </dt>
                    <dd className="mt-0.5 text-[1rem] font-bold text-foreground">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* Institutional context: Where this service lives */}
          {(relatedCenters.length > 0 || relatedFacilities.length > 0) && (
            <div className="mt-10">
              <h2 className="text-[0.9375rem] font-bold text-primary">
                البنية المؤسسية الداعمة
              </h2>
              <div className="gold-line mt-2.5" aria-hidden="true" />
              <div className="mt-5 space-y-4 text-[0.875rem] leading-[1.9] text-foreground/85">
                {relatedCenters.map((center) => (
                  <div key={center.slug}>
                    <p>
                      تُقدَّم هذه الخدمة عبر{' '}
                      <EntityLink href={`/centers/${center.slug}`}>
                        {center.nameAr}
                      </EntityLink>
                      {' '}
                      ({center.abbr}) في {center.location}.
                    </p>
                  </div>
                ))}
                {relatedFacilities.length > 0 && (
                  <div className="mt-3">
                    <p className="text-[0.8125rem] text-muted-foreground">
                      المنشآت المعنية:
                    </p>
                    <ul className="mt-2 space-y-2">
                      {relatedFacilities.map((facility) => {
                        const facilityCenter = getCenter(facility.centerSlug);
                        return (
                          <li key={facility.slug}>
                            <Link
                              href={`/facilities/${facility.slug}`}
                              className="group flex items-start justify-between gap-3 border-b border-border pb-3 transition-colors hover:text-primary"
                            >
                              <div>
                                <span className="text-[0.8125rem] font-semibold">
                                  {facility.nameAr}
                                </span>
                                <p className="text-[0.6875rem] text-muted-foreground">
                                  {facilityCenter?.nameAr} — {facility.location}
                                </p>
                              </div>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Navigation: Meaningful next steps */}
          <NextSteps
            title="استكشف المزيد"
            items={[
              ...siblingServices.slice(0, 2).map((s) => ({
                label: s.title,
                href: `/services/${s.slug}`,
                description: s.summary,
              })),
              ...relatedCenters.slice(0, 1).map((c) => ({
                label: c.nameAr,
                href: `/centers/${c.slug}`,
                description: c.description,
              })),
            ]}
          />
        </div>
      </SectionWrapper>
    </>
  );
}
