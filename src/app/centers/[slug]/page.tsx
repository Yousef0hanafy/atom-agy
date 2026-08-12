import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageBanner } from '@/components/eaea/PageBanner';
import { SectionWrapper } from '@/components/eaea/SectionWrapper';
import { EntityLink, NextSteps } from '@/components/eaea/EntityLink';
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

      {/* Documentary photograph — if available for this center */}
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
        <div className="mx-auto max-w-3xl">
          {/* Quick facts — what is this, where, when */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[0.8125rem]">
            <span className="text-gold font-semibold" dir="ltr">{center.abbr}</span>
            <span className="h-1 w-1 bg-border" aria-hidden="true" />
            <span className="text-muted-foreground">تأسس عام {center.year}</span>
            <span className="h-1 w-1 bg-border" aria-hidden="true" />
            <span className="text-muted-foreground">{center.location}</span>
          </div>

          {/* Primary: What is this center — editorial lead */}
          <div className="mt-6 space-y-4 text-[0.875rem] leading-[1.9] text-foreground/90">
            <p className="text-[0.9375rem] font-semibold leading-[1.85] text-foreground">
              {center.description}
            </p>
            <p>{center.descriptionLong}</p>
          </div>

          {/* Supporting: Divisions and internal structure */}
          <div className="mt-10">
            <h2 className="text-[0.9375rem] font-bold text-primary">
              الأقسام والوحدات
            </h2>
            <div className="gold-line mt-2.5" aria-hidden="true" />
            <div className="mt-5 space-y-4">
              {center.divisions.map((division) => (
                <div
                  key={division.name}
                  className="border-r-2 border-gold pr-4"
                >
                  <h3 className="text-[0.8125rem] font-bold text-primary">
                    {division.name}
                  </h3>
                  <p className="mt-1 text-[0.8125rem] leading-[1.8] text-foreground/70">
                    {division.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Evidence: Facilities — with photography and institutional links */}
          {relatedFacilities.length > 0 && (
            <div className="mt-10">
              <h2 className="text-[0.9375rem] font-bold text-primary">
                المنشآت التابعة
              </h2>
              <div className="gold-line mt-2.5" aria-hidden="true" />
              <p className="mt-4 text-[0.8125rem] leading-[1.8] text-muted-foreground">
                يضم المركز {relatedFacilities.length} منشآت رئيسية:
              </p>
              <div className="mt-4 space-y-4">
                {relatedFacilities.map((facility) => {
                  const facilityImage = getImageForEntity(facility.slug);
                  return (
                    <Link
                      key={facility.slug}
                      href={`/facilities/${facility.slug}`}
                      className="group block"
                    >
                      <div className="flex flex-col gap-4 border-b border-border pb-4 sm:flex-row">
                        <div className="sm:w-[40%]">
                          <InstitutionalImage
                            alt={facilityImage?.altAr || facility.nameAr}
                            aspectRatio="3:2"
                            src={facilityImage?.src}
                            fallback="solid"
                          />
                        </div>
                        <div className="sm:w-[60%]">
                          <h3 className="text-[0.8125rem] font-semibold text-foreground group-hover:text-primary">
                            {facility.nameAr}
                          </h3>
                          <p className="text-[0.6875rem] text-muted-foreground">
                            {facility.location}{' '}
                            <span className="text-border">—</span>{' '}
                            {facility.status === 'active' || facility.status === 'operational'
                              ? 'نشط'
                              : 'متوقف'}
                          </p>
                          <p className="mt-1.5 text-[0.75rem] leading-[1.8] text-foreground/70 line-clamp-3">
                            {facility.description}
                          </p>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {/* Research areas — integrated into editorial flow */}
          {center.researchAreas.length > 0 && (
            <div className="mt-10">
              <h2 className="text-[0.9375rem] font-bold text-primary">
                مجالات البحث
              </h2>
              <div className="gold-line mt-2.5" aria-hidden="true" />
              <ul className="mt-5 space-y-2.5">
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
          )}

          {/* Navigation: Services this center enables */}
          <NextSteps
            title="الخدمات المرتبطة"
            items={
              relatedServices.length > 0
                ? relatedServices.map((s) => ({
                    label: s.title,
                    href: `/services/${s.slug}`,
                    description: s.summary,
                  }))
                : [{
                    label: 'جميع الخدمات والتطبيقات',
                    href: '/services',
                    description: 'تعرف على الخدمات التسع التي تقدمها الهيئة',
                  }]
            }
          />
        </div>
      </SectionWrapper>
    </>
  );
}
