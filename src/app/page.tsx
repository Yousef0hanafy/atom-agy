import Link from "next/link";
import { SectionWrapper } from "@/components/eaea/SectionWrapper";
import { InstitutionalImage } from "@/components/eaea/InstitutionalImage";
import { centers } from "@/data/centers";
import { getService } from "@/data/services";
import { getFacility } from "@/data/facilities";
import { getEaeaImage, getImageForEntity, getImageForEntityExcluding } from "@/data/images";
import { ajnsa } from "@/data/research";
import { ChevronLeft } from "lucide-react";

export default function HomePage() {
  const medicalIsotopes = getService("medical-isotopes");
  const customsInspection = getService("customs-inspection");
  const wasteManagement = getService("waste-management");
  const etrr2 = getFacility("etrr-2");
  const rpf = getFacility("rpf");

  // Signature hero: ETRR-2 entrance with full EAEA bilingual signage
  const heroImage = getEaeaImage("etrr2-entrance-signage");
  // Documentary: facility-specific images for homepage sections
  const facilitySignageImage = getEaeaImage("eaea-facility-signage");
  const rpfImage = getImageForEntity("fmpp");
  const labImage = getEaeaImage("eaea-laboratory-inshas");
  // For the ETRR-2 facility section, use the reactor pool (not the hero exterior)
  const reactorPoolImage = getEaeaImage("etrr2-reactor-pool");

  return (
    <div>
      {/* ═══════════════════════════════════════════════════════════
         HERO — Signature institutional photograph
         ETRR-2 entrance with full EAEA bilingual signage.
         Communicates: this is a real institution with real infrastructure.
      ═══════════════════════════════════════════════════════════ */}
      <section className="relative bg-primary">
        <div className="relative h-[180px] sm:h-[280px] lg:h-[360px] overflow-hidden">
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
              {/* Additional darkening for text readability over detailed photo */}
              <div className="absolute inset-0 bg-primary/30" />
            </>
          )}
          {!heroImage && (
            <div className="absolute inset-0 bg-primary" />
          )}
          <div className="section-container relative z-10 flex h-full items-end pb-8 sm:pb-10 lg:pb-12">
            <div className="max-w-2xl">
              <h1 className="text-[1.5rem] font-extrabold leading-[1.4] text-white sm:text-[1.875rem] lg:text-[2.25rem]">
                هيئة الطاقة الذرية المصرية
              </h1>
              <p className="institutional-subtitle mt-1 text-gold-light" dir="ltr">
                Egyptian Atomic Energy Authority
              </p>
              <div className="gold-line mt-3.5" />
              <p className="mt-3.5 text-[0.8125rem] leading-[1.85] text-white/75 sm:text-[0.875rem]">
                هيئة حكومية ذات شخصية اعتبارية تتبع وزارة الكهرباء والطاقة المتجددة.
                تأسست عام ١٩٥٥ لتكون أول كيان نووي في العالم العربي.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional facts strip */}
      <section className="border-b border-border bg-section-alt">
        <div className="section-container py-4 sm:py-5">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[0.75rem]">
            <span className="text-muted-foreground">
              <span className="font-bold text-foreground">١٩٥٥</span>{" "}
              سنة التأسيس
            </span>
            <span className="hidden text-border sm:block" aria-hidden="true">|</span>
            <span className="text-muted-foreground">
              <span className="font-bold text-foreground">٤</span>{" "}
              مراكز بحثية
            </span>
            <span className="hidden text-border sm:block" aria-hidden="true">|</span>
            <span className="text-muted-foreground">
              <span className="font-bold text-foreground">٩</span>{" "}
              مجالات خدمية
            </span>
            <span className="hidden text-border sm:block" aria-hidden="true">|</span>
            <span className="text-muted-foreground">
              <span className="font-bold text-foreground">أنشاص ومدينة نصر</span>{" "}
              المواقع الرئيسية
            </span>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
         CENTERS PREVIEW — Directory rows with facility imagery
      ═══════════════════════════════════════════════════════════ */}
      <SectionWrapper>
        <div className="mb-5 flex items-end justify-between">
          <div>
            <h2 className="text-lg font-bold text-primary sm:text-xl">المراكز البحثية</h2>
            <div className="gold-line mt-2" />
          </div>
          <Link
            href="/centers"
            className="hidden items-center gap-1 text-[0.8125rem] font-medium text-primary sm:flex"
          >
            جميع المراكز
            <ChevronLeft className="h-3.5 w-3.5" />
          </Link>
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
         FLAGSHIP FACILITIES — Documentary photography
         Each facility uses a DIFFERENT photograph to show breadth.
      ═══════════════════════════════════════════════════════════ */}
      <SectionWrapper>
        <div className="mb-5 flex items-end justify-between">
          <div>
            <h2 className="text-lg font-bold text-primary sm:text-xl">المنشآت الرئيسية</h2>
            <div className="gold-line mt-2" />
          </div>
          <Link
            href="/facilities"
            className="hidden items-center gap-1 text-[0.8125rem] font-medium text-primary sm:flex"
          >
            جميع المنشآت
            <ChevronLeft className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="mx-auto max-w-4xl space-y-6">
          {/* RPF — uses FMPP building photo (signed entry proof) */}
          {rpf && (
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
              <div className="lg:w-[48%]">
                <InstitutionalImage
                  alt={rpfImage?.altAr || rpf.nameAr}
                  aspectRatio="3:2"
                  src={rpfImage?.src}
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
                  {rpf.specs.slice(0, 3).map((s) => (
                    <span key={s.label}>
                      <span className="font-medium text-foreground">{s.value}</span>{" "}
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
          )}
          {/* ETRR-2 — uses reactor POOL photo (different from hero entrance) */}
          {etrr2 && (
            <div className="section-divider pt-6">
              <div className="flex flex-col gap-4 lg:flex-row-reverse lg:items-center lg:gap-6">
                <div className="lg:w-[48%]">
                  <InstitutionalImage
                    alt={reactorPoolImage?.altAr || etrr2.nameAr}
                    aspectRatio="3:2"
                    src={reactorPoolImage?.src}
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
                        <span className="font-medium text-foreground">{s.value}</span>{" "}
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
            </div>
          )}
        </div>
        <div className="mt-5 text-center sm:hidden">
          <Link
            href="/facilities"
            className="inline-flex items-center gap-1 text-[0.8125rem] font-medium text-primary"
          >
            جميع المنشآت
            <ChevronLeft className="h-3.5 w-3.5" />
          </Link>
        </div>
      </SectionWrapper>

      {/* ═══════════════════════════════════════════════════════════
         RESEARCH + AJNSA — with documentary laboratory photography
      ═══════════════════════════════════════════════════════════ */}
      <SectionWrapper alt>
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
          <p className="text-[0.875rem] leading-[1.85] text-foreground/85">
            تُوجّه الهيئة أبحاثها نحو التطبيقات العملية التي تُعالج تحديات وطنية
            في معالجة المياه وتحسين الأدوية وتطوير المواد الزراعية وحفظ التراث
            الثقافي. تصدر الهيئة المجلة العربية للعلوم النووية وتطبيقاتها (AJNSA)
            عبر بنك المعرفة المصري.
          </p>
          <div className="mt-5 border border-border p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-primary/[0.06]">
                <span className="text-[0.625rem] font-bold text-primary" dir="ltr">AJNSA</span>
              </div>
              <div>
                <h3 className="text-[0.875rem] font-bold text-foreground">{ajnsa.nameAr}</h3>
                <p className="institutional-subtitle text-muted-foreground" dir="ltr">{ajnsa.nameEn}</p>
                <p className="mt-1.5 text-[0.8125rem] leading-[1.8] text-foreground/80">{ajnsa.description}</p>
                <p className="mt-1.5 text-[0.6875rem] text-muted-foreground" dir="ltr">
                  ISSN: {ajnsa.issnPrint} (طباعة) — {ajnsa.issnOnline} (إلكتروني)
                </p>
              </div>
            </div>
          </div>
          <div className="mt-4">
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

      {/* ═══════════════════════════════════════════════════════════
         FEATURED SERVICES — Editorial list (no images — text authority)
      ═══════════════════════════════════════════════════════════ */}
      <SectionWrapper>
        <div className="mb-5">
          <h2 className="text-lg font-bold text-primary sm:text-xl">خدمات استراتيجية</h2>
          <div className="gold-line mt-2" />
          <p className="mt-2.5 text-[0.8125rem] text-muted-foreground">
            ثلاث خدمات تمثّل أبرز إسهامات الهيئة في خدمة المجتمع المصري
          </p>
        </div>
        <div className="mx-auto max-w-4xl">
          {medicalIsotopes && (
            <Link
              href={`/services/${medicalIsotopes.slug}`}
              className="group block border-b border-border py-4 first:pt-0"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-[0.875rem] font-bold text-foreground">
                    {medicalIsotopes.title}
                  </h3>
                  <p className="mt-1.5 text-[0.8125rem] leading-[1.85] text-muted-foreground">
                    {medicalIsotopes.summary}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[0.6875rem]">
                    {medicalIsotopes.keyMetrics.map((m) => (
                      <span key={m.label}>
                        <span className="font-bold text-foreground">{m.value}</span>{" "}
                        <span className="text-muted-foreground">{m.label}</span>
                      </span>
                    ))}
                  </div>
                </div>
                <ChevronLeft className="mt-0.5 h-4 w-4 shrink-0 text-border transition-colors group-hover:text-primary" />
              </div>
            </Link>
          )}
          {customsInspection && (
            <Link
              href={`/services/${customsInspection.slug}`}
              className="group block border-b border-border py-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-[0.875rem] font-bold text-foreground">
                    {customsInspection.title}
                  </h3>
                  <p className="mt-1.5 text-[0.8125rem] leading-[1.85] text-muted-foreground">
                    {customsInspection.summary}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[0.6875rem]">
                    {customsInspection.keyMetrics.map((m) => (
                      <span key={m.label}>
                        <span className="font-bold text-foreground">{m.value}</span>{" "}
                        <span className="text-muted-foreground">{m.label}</span>
                      </span>
                    ))}
                  </div>
                </div>
                <ChevronLeft className="mt-0.5 h-4 w-4 shrink-0 text-border transition-colors group-hover:text-primary" />
              </div>
            </Link>
          )}
          {wasteManagement && (
            <Link
              href={`/services/${wasteManagement.slug}`}
              className="group block py-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-[0.875rem] font-bold text-foreground">
                    {wasteManagement.title}
                  </h3>
                  <p className="mt-1.5 text-[0.8125rem] leading-[1.85] text-muted-foreground">
                    {wasteManagement.summary}
                  </p>
                  <div className="mt-2.5 text-[0.6875rem]">
                    <span className="font-bold text-foreground">{wasteManagement.keyMetrics[0]?.value}</span>{" "}
                    <span className="text-muted-foreground">{wasteManagement.keyMetrics[0]?.label}</span>
                  </div>
                </div>
                <ChevronLeft className="mt-0.5 h-4 w-4 shrink-0 text-border transition-colors group-hover:text-primary" />
              </div>
            </Link>
          )}
        </div>
        <div className="mt-5 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-1 text-[0.8125rem] font-medium text-primary"
          >
            جميع الخدمات والتطبيقات
            <ChevronLeft className="h-3.5 w-3.5" />
          </Link>
        </div>
      </SectionWrapper>

      {/* ═══════════════════════════════════════════════════════════
         INSTITUTIONAL PHOTOGRAPH — EAEA facility with Arabic signage
         Proves this is a real Egyptian institution with real buildings.
      ═══════════════════════════════════════════════════════════ */}
      {facilitySignageImage && (
        <SectionWrapper alt className="!py-0">
          <InstitutionalImage
            src={facilitySignageImage.src}
            alt={facilitySignageImage.altAr}
            aspectRatio="4:3"
          />
          <p className="mt-1.5 text-[0.6875rem] text-muted-foreground">
            مباني ومنشآت الهيئة المصرية للطاقة الذرية — المصدر: {facilitySignageImage.source}
          </p>
        </SectionWrapper>
      )}

      {/* ═══════════════════════════════════════════════════════════
         QUALITY ACCREDITATIONS — Institutional credentials
      ═══════════════════════════════════════════════════════════ */}
      <SectionWrapper>
        <div className="mb-5">
          <h2 className="text-lg font-bold text-primary sm:text-xl">الاعتمادات والمواصفات</h2>
          <div className="gold-line mt-2" />
        </div>
        <div className="mx-auto max-w-4xl">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="border border-border p-3.5">
              <h3 className="text-[0.8125rem] font-bold text-foreground">ISO/IEC 17025:2017</h3>
              <p className="mt-1 text-[0.75rem] leading-[1.7] text-muted-foreground">
                المعمل المركزي للقياسات الإشعاعية — مارس ٢٠٢٤
              </p>
              <p className="mt-1 text-[0.6875rem] font-medium text-gold-dark">
                أول معمل معتمد في هذا المجال في مصر والشرق الأوسط وأفريقيا
              </p>
            </div>
            <div className="border border-border p-3.5">
              <h3 className="text-[0.8125rem] font-bold text-foreground">ISO 9001:2015</h3>
              <p className="mt-1 text-[0.75rem] leading-[1.7] text-muted-foreground">
                مصنع إنتاج النظائر المشعة (RPF) مع تراخيص وزارة الصحة
              </p>
            </div>
            <div className="border border-border p-3.5">
              <h3 className="text-[0.8125rem] font-bold text-foreground">شبكة IAEA/WHO</h3>
              <p className="mt-1 text-[0.75rem] leading-[1.7] text-muted-foreground">
                المعمل المرجعي الوطني للمعايرة الدوزيمترية — عضو شبكة المعايير الدولية
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
