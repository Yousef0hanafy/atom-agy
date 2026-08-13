import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageBanner } from '@/components/eaea/PageBanner';
import { SectionWrapper } from '@/components/eaea/SectionWrapper';
import { EntityLink, NextSteps } from '@/components/eaea/EntityLink';
import { InstitutionalImage } from '@/components/eaea/InstitutionalImage';
import { facilities, getFacility } from '@/data/facilities';
import { getCenter } from '@/data/centers';
import { services, getService } from '@/data/services';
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

  // For ETRR-2, show the reactor pool on the detail page
  const detailImage = slug === 'etrr-2'
    ? getEaeaImage('etrr2-reactor-pool')
    : getImageForEntity(facility.slug);

  // Get a second image for ETRR-2 to show breadth
  const secondImage = slug === 'etrr-2'
    ? getEaeaImage('etrr2-reactor-hall-ports')
    : undefined;

  // Other facilities in the same center
  const siblingFacilities = facilities.filter(
    (f) => f.centerSlug === facility.centerSlug && f.slug !== facility.slug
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

      {/* Documentary photograph — establishes physical reality */}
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
        <div className="mx-auto max-w-3xl">
          {/* Quick facts strip — what is this, where, status */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[0.8125rem]">
            {center && (
              <span className="text-muted-foreground">
                <EntityLink href={`/centers/${center.slug}`}>{center.nameAr}</EntityLink>
              </span>
            )}
            <span className="h-1 w-1 bg-border" aria-hidden="true" />
            <span className="text-muted-foreground">{facility.location}</span>
            <span className="h-1 w-1 bg-border" aria-hidden="true" />
            <span className="text-muted-foreground">
              الحالة:{' '}
              <span className="font-medium text-foreground">
                {statusMap[facility.status] || facility.status}
              </span>
            </span>
          </div>

          {/* Primary: What is this facility and why does it matter */}
          <div className="mt-6 space-y-4 text-[0.875rem] leading-[1.9] text-foreground/90">
            <p className="text-[0.9375rem] font-semibold leading-[1.85] text-foreground">
              {facility.description}
            </p>
          </div>

          {/* Extended description — the full story */}
          <div className="mt-6 space-y-4 text-[0.875rem] leading-[1.9] text-foreground/85">
            <p>{facility.descriptionLong}</p>
          </div>

          {/* Second photograph for flagship facilities */}
          {secondImage && (
            <div className="mt-10">
              <InstitutionalImage
                alt={secondImage.altAr}
                aspectRatio={secondImage.aspectRatio}
                src={secondImage.src}
              />
              <p className="mt-1.5 text-[0.6875rem] text-muted-foreground">
                {secondImage.depiction.substring(0, 200)} — المصدر: {secondImage.source}
              </p>
            </div>
          )}

          {/* Historical context — if available */}
          {facility.history && (
            <div className="mt-10">
              <h2 className="text-[0.9375rem] font-bold text-primary">
                السياق التاريخي
              </h2>
              <div className="gold-line mt-2.5" aria-hidden="true" />
              <p className="mt-5 text-[0.875rem] leading-[1.9] text-foreground/85">
                {facility.history}
              </p>
            </div>
          )}

          {/* Technical specs — presented as reference, not as the main content */}
          {facility.specs.length > 0 && (
            <div className="mt-10">
              <h2 className="text-[0.9375rem] font-bold text-primary">
                المواصفات الفنية
              </h2>
              <div className="gold-line mt-2.5" aria-hidden="true" />
              <dl className="mt-5 grid gap-0 border border-border sm:grid-cols-2">
                {facility.specs.map((spec, i) => (
                  <div
                    key={spec.label}
                    className={`p-3.5 ${
                      i > 0 && i % 2 !== 0 ? 'sm:border-r-0' : ''
                    } ${
                      i < facility.specs.length - 1
                        ? 'border-b sm:border-b-0'
                        : ''
                    } ${
                      i % 2 === 0 ? 'sm:border-r border-border' : ''
                    }`}
                  >
                    <dt className="text-[0.75rem] text-muted-foreground">
                      {spec.label}
                    </dt>
                    <dd className="mt-0.5 text-[0.875rem] font-medium text-foreground">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* Navigation: Services this facility enables + sibling facilities */}
          <NextSteps
            title="استكشف المزيد"
            items={[
              ...relatedServices.map((s) => ({
                label: s.title,
                href: `/services/${s.slug}`,
                description: s.summary,
              })),
              ...siblingFacilities.slice(0, 1).map((f) => ({
                label: f.nameAr,
                href: `/facilities/${f.slug}`,
                description: f.description,
              })),
            ]}
          />
        </div>
      </SectionWrapper>
    </>
  );
}
