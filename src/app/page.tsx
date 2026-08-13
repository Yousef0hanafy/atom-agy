import Link from "next/link";
import { SectionWrapper } from "@/components/eaea/SectionWrapper";
import { InstitutionalImage } from "@/components/eaea/InstitutionalImage";
import { EntityLink } from "@/components/eaea/EntityLink";
import { centers } from "@/data/centers";
import { services, serviceCategoryGroups } from "@/data/services";
import { getFacility } from "@/data/facilities";
import { getEaeaImage, getImageForEntity } from "@/data/images";
import { ajnsa } from "@/data/research";
import { ChevronLeft } from "lucide-react";

export default function HomePage() {
  const etrr2 = getFacility('etrr-2');
  const rpf = getFacility('rpf');

  const heroImage = getEaeaImage('etrr2-entrance-signage');
  const labImage = getEaeaImage('eaea-laboratory-inshas');

  return (
    <div>
      {/* ═══════════════════════════════════════════════════════════
         HERO — Answers: Who is EAEA? + institutional presence
      ═══════════════════════════════════════════════════════════ */}
      <section className="relative bg-primary">
        <div className="relative h-[200px] sm:h-[300px] lg:h-[380px] overflow-hidden">
          {heroImage && (
            <>
              <InstitutionalImage
                src={heroImage.src}
                alt={heroImage.altAr}
                aspectRatio="16:9"
                overlay={true}
                objectPosition="object-top"
                className="!absolute inset-0 !aspect-auto !h-full"
              />
              <div className="absolute inset-0 bg-primary/30" />
            </>
          )}
          {!heroImage && (
            <div className="absolute inset-0 bg-primary" />
          )}
          <div className="section-container relative z-10 flex h-full items-end pb-8 sm:pb-10 lg:pb-12">
            <div className="max-w-2xl">
              <h1 className="text-[1.5rem] font-extrabold leading-[1.4] text-white sm:text-[1.875rem] lg:text-[2.25rem]">
                هيئة الطاقة الذرية
              </h1>
              <p className="institutional-subtitle mt-1 text-gold-light" dir="ltr">
                Egyptian Atomic Energy Authority
              </p>
              <div className="gold-line mt-3.5" />
              <p className="mt-3.5 text-[0.8125rem] leading-[1.85] text-white/75 sm:text-[0.875rem]">
                هيئة حكومية ذات شخصية اعتبارية تتبع وزارة الكهرباء والطاقة المتجددة.
                تأسست عام ١٩٥٥ كأول كيان نووي في العالم العربي وثاني كيان نووي في أفريقيا.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
         WHAT EAEA DOES — Answers: What does EAEA actually do?
         Brief editorial statement, not a full overview.
      ═══════════════════════════════════════════════════════════ */}
      <SectionWrapper>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[0.875rem] leading-[1.9] text-foreground/85 sm:text-[0.9375rem]">
            تُوجّه الهيئة أبحاثها وخدماتها نحو التطبيقات السلمية للطاقة الذرية
            في أربعة مجالات رئيسية:{' '}
            <span className="font-medium text-foreground">الصحة</span>، و{' '}
            <span className="font-medium text-foreground">الزراعة والصناعة</span>، و{' '}
            <span className="font-medium text-foreground">البيئة</span>، و{' '}
            <span className="font-medium text-foreground">الأمان النووي</span>.
            {' '}تمتد عملياتها عبر موقعين رئيسيين:
            {' '}المقر الإداري في مدينة نصر، والمجمع النووي في أنشاص.
          </p>
        </div>
      </SectionWrapper>

      {/* ═══════════════════════════════════════════════════════════
         CAPABILITIES — Answers: What important capabilities?
         Two flagship facilities with editorial composition.
      ═══════════════════════════════════════════════════════════ */}
      <SectionWrapper alt>
        <div className="mb-5">
          <h2 className="text-lg font-bold text-primary sm:text-xl">القدرات الرئيسية</h2>
          <div className="gold-line mt-2" />
          <p className="mt-2.5 text-[0.8125rem] text-muted-foreground">
            منشآت بحثية وإنتاجية تخدم القطاعات الصحية والصناعية والبيئية
          </p>
        </div>
        <div className="mx-auto max-w-4xl space-y-6">
          {/* ETRR-2 — the flagship */}
          {etrr2 && (
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
              <div className="lg:w-[48%]">
                <InstitutionalImage
                  alt={getEaeaImage('etrr2-reactor-pool')?.altAr || etrr2.nameAr}
                  aspectRatio="3:2"
                  src={getEaeaImage('etrr2-reactor-pool')?.src}
                  fallback="solid"
                />
              </div>
              <div className="lg:w-[52%]">
                <span className="text-[0.6875rem] font-semibold text-gold" dir="ltr">
                  {etrr2.nameEn}
                </span>
                <h3 className="mt-0.5 text-[0.9375rem] font-bold text-foreground">{etrr2.nameAr}</h3>
                <p className="mt-0.5 text-[0.75rem] text-muted-foreground">{etrr2.location}</p>
                <p className="mt-2 text-[0.8125rem] leading-[1.85] text-foreground/85">
                  {etrr2.description}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[0.6875rem] text-muted-foreground">
                  {etrr2.specs.slice(0, 3).map((s) => (
                    <span key={s.label}>
                      <span className="font-medium text-foreground">{s.value}</span>{' '}
                      <span>{s.label}</span>
                    </span>
                  ))}
                </div>
                <Link
                  href={`/facilities/${etrr2.slug}`}
                  className="mt-2.5 inline-flex items-center gap-1 text-[0.8125rem] font-medium text-primary"
                >
                  التفاصيل
                  <ChevronLeft className="h-3 w-3" />
                </Link>
              </div>
            </div>
          )}
          {/* RPF — production capability */}
          {rpf && (
            <div className="section-divider pt-6">
              <div className="flex flex-col gap-4 lg:flex-row-reverse lg:items-center lg:gap-6">
                <div className="lg:w-[48%]">
                  <InstitutionalImage
                    alt={getImageForEntity('fmpp')?.altAr || rpf.nameAr}
                    aspectRatio="3:2"
                    src={getImageForEntity('fmpp')?.src}
                    fallback="solid"
                  />
                </div>
                <div className="lg:w-[52%]">
                  <span className="text-[0.6875rem] font-semibold text-gold" dir="ltr">
                    {rpf.nameEn}
                  </span>
                  <h3 className="mt-0.5 text-[0.9375rem] font-bold text-foreground">{rpf.nameAr}</h3>
                  <p className="mt-0.5 text-[0.75rem] text-muted-foreground">{rpf.location}</p>
                  <p className="mt-2 text-[0.8125rem] leading-[1.85] text-foreground/85">
                    {rpf.description}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[0.6875rem] text-muted-foreground">
                    {rpf.specs.slice(0, 2).map((s) => (
                      <span key={s.label}>
                        <span className="font-medium text-foreground">{s.value}</span>{' '}
                        <span>{s.label}</span>
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/facilities/${rpf.slug}`}
                    className="mt-2.5 inline-flex items-center gap-1 text-[0.8125rem] font-medium text-primary"
                  >
                    التفاصيل
                    <ChevronLeft className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </SectionWrapper>

      {/* ═══════════════════════════════════════════════════════════
         WHERE TO GO — Answers: Where should I go next?
         Audience-oriented paths, not a giant CTA collection.
      ═══════════════════════════════════════════════════════════ */}
      <SectionWrapper>
        <div className="mb-5">
          <h2 className="text-lg font-bold text-primary sm:text-xl">المراكز البحثية</h2>
          <div className="gold-line mt-2" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {centers.map((center) => {
            const centerImage = getImageForEntity(center.slug);
            return (
              <Link
                key={center.slug}
                href={`/centers/${center.slug}`}
                className="group block border border-border transition-colors hover:border-primary/20"
              >
                <InstitutionalImage
                  alt={centerImage?.altAr || center.nameAr}
                  aspectRatio="16:9"
                  src={centerImage?.src}
                  fallback="solid"
                />
                <div className="p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[0.6875rem] font-semibold text-gold" dir="ltr">
                        {center.abbr}
                      </span>
                      <h3 className="mt-0.5 text-[0.875rem] font-bold text-foreground">
                        {center.nameAr}
                      </h3>
                      <p className="text-[0.6875rem] text-muted-foreground" dir="ltr">
                        {center.nameEn}
                      </p>
                    </div>
                    <span className="shrink-0 text-[0.6875rem] text-muted-foreground">
                      {center.year}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[0.75rem] leading-[1.8] text-muted-foreground line-clamp-2">
                    {center.description}
                  </p>
                  <p className="mt-1 text-[0.6875rem] text-muted-foreground">
                    {center.location}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
        <div className="mt-3.5 text-center sm:hidden">
          <Link
            href="/centers"
            className="inline-flex items-center gap-1 text-[0.8125rem] font-medium text-primary"
          >
            جميع المراكز
            <ChevronLeft className="h-3.5 w-3.5" />
          </Link>
        </div>
      </SectionWrapper>

      {/* ═══════════════════════════════════════════════════════════
         SERVICES — Editorial list with audience-oriented framing
      ═══════════════════════════════════════════════════════════ */}
      <SectionWrapper alt>
        <div className="mb-5">
          <h2 className="text-lg font-bold text-primary sm:text-xl">الخدمات والتطبيقات</h2>
          <div className="gold-line mt-2" />
          <p className="mt-2.5 text-[0.8125rem] text-muted-foreground">
            خدمات تخدم القطاعات الصحية والصناعية والعلمية والبيئية
          </p>
        </div>
        <div className="mx-auto max-w-4xl">
          {serviceCategoryGroups.map((group) => {
            const groupServices = services.filter(s => s.categoryGroup === group.key);
            if (groupServices.length === 0) return null;
            return (
              <div key={group.key} className="mb-8 last:mb-0">
                <h3 className="mb-3 text-[0.8125rem] font-bold text-primary">
                  {group.label}
                </h3>
                <div className="divide-y divide-border border-t border-b border-border">
                  {groupServices.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="group flex items-start justify-between gap-4 py-3.5 transition-colors hover:bg-section-alt/30"
                    >
                      <div className="min-w-0 flex-1">
                        <h4 className="text-[0.8125rem] font-semibold text-foreground group-hover:text-primary">
                          {service.title}
                        </h4>
                        <p className="mt-1 text-[0.75rem] leading-[1.75] text-muted-foreground line-clamp-2">
                          {service.summary}
                        </p>
                      </div>
                      <ChevronLeft className="mt-1 h-4 w-4 shrink-0 text-border transition-colors group-hover:text-gold" />
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-3.5 text-center sm:hidden">
          <Link
            href="/services"
            className="inline-flex items-center gap-1 text-[0.8125rem] font-medium text-primary"
          >
            جميع الخدمات
            <ChevronLeft className="h-3.5 w-3.5" />
          </Link>
        </div>
      </SectionWrapper>

      {/* ═══════════════════════════════════════════════════════════
         RESEARCH + AJNSA — Scientific credibility with evidence
      ═══════════════════════════════════════════════════════════ */}
      <SectionWrapper>
        <div className="mx-auto max-w-3xl">
          <div className="mb-5">
            <h2 className="text-lg font-bold text-primary sm:text-xl">البحث العلمي</h2>
            <div className="gold-line mt-2" />
          </div>
          {labImage && (
            <div className="mb-6">
              <InstitutionalImage
                src={labImage.src}
                alt={labImage.altAr}
                aspectRatio="16:9"
              />
              <p className="mt-1.5 text-[0.6875rem] text-muted-foreground">
                فريق عمل داخل أحد معامل المجمع النووي في أنشاص — المصدر: {labImage.attribution}
              </p>
            </div>
          )}
          <p className="text-[0.875rem] leading-[1.9] text-foreground/85">
            تشمل مجالات البحث الفيزياء النووية، كيمياء البوليمرات المتقدمة،
            التطبيقات النانوية الطبية، البيولوجيا الإشعاعية الزراعية،
            والاختبارات غير الإتلافية. تصدر الهيئة{' '}
            <EntityLink href="/research">المجلة العربية للعلوم النووية وتطبيقاتها (AJNSA)</EntityLink>
            {' '}عبر بنك المعرفة المصري.
          </p>
          <div className="mt-5">
            <Link
              href="/research"
              className="inline-flex items-center gap-1 text-[0.8125rem] font-medium text-primary"
            >
              البحث والنشر
              <ChevronLeft className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
