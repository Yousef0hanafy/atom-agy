import Link from "next/link";
import { SectionWrapper } from "@/components/eaea/SectionWrapper";
import { InstitutionalImage } from "@/components/eaea/InstitutionalImage";
import { centers } from "@/data/centers";
import { getService } from "@/data/services";
import { getFacility } from "@/data/facilities";
import { getEaeaImage, getImageForEntity } from "@/data/images";
import { ajnsa } from "@/data/research";
import { ChevronLeft } from "lucide-react";

export default function HomePage() {
  const medicalIsotopes = getService("medical-isotopes");
  const customsInspection = getService("customs-inspection");
  const wasteManagement = getService("waste-management");
  const etrr2 = getFacility("etrr-2");
  const rpf = getFacility("rpf");

  const heroImage = getEaeaImage("etrr2-building-exterior");
  const etrr2Image = getImageForEntity("etrr-2");
  const rpfImage = getImageForEntity("fmpp");
  const labImage = getEaeaImage("eaea-laboratory-inshas");

  return (
    <div>
      {/* Hero — Institutional Declaration with photographic evidence */}
      <section className="relative bg-primary">
        {/* Background photograph with institutional overlay */}
        <div className="relative h-[220px] sm:h-[340px] lg:h-[440px] overflow-hidden">
          {heroImage && (
            <InstitutionalImage
              src={heroImage.src}
              alt={heroImage.altAr}
              aspectRatio="16:9"
              overlay={true}
              className="!absolute inset-0 !aspect-auto !h-full"
            />
          )}
          {!heroImage && (
            <div className="absolute inset-0 bg-primary" />
          )}
          <div className="section-container relative z-10 flex h-full items-center">
            <div className="max-w-2xl py-10 sm:py-14 lg:py-16">
              <h1 className="text-[1.75rem] font-extrabold leading-[1.35] text-white sm:text-[2.25rem] lg:text-4xl">
                هيئة الطاقة الذرية المصرية
              </h1>
              <p className="mt-1.5 text-[0.8125rem] font-medium tracking-wide text-gold-light" dir="ltr">
                Egyptian Atomic Energy Authority
              </p>
              <div className="gold-line mt-4" />
              <p className="mt-4 text-[0.875rem] leading-[1.85] text-white/80 sm:text-[0.9375rem]">
                الريادة في مجالات البحث والتطوير الوطني في التطبيقات السلمية
                للطاقة الذرية، ونقل التكنولوجيا لخدمة الصحة والزراعة والصناعة
                والبيئة. تأسست عام ١٩٥٥ كأول كيان نووي في العالم العربي.
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.75rem]">
                <span className="text-white/50">
                  <span className="font-semibold text-white/70">١٩٥٥</span> — سنة التأسيس
                </span>
                <span className="hidden sm:inline text-white/20" aria-hidden="true">·</span>
                <span className="text-white/50">
                  <span className="font-semibold text-white/70">٤</span> مراكز بحثية
                </span>
                <span className="hidden sm:inline text-white/20" aria-hidden="true">·</span>
                <span className="text-white/50">
                  <span className="font-semibold text-white/70">٩</span> مجالات خدمية
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Centers Preview — Editorial rows */}
      <SectionWrapper>
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-xl font-bold text-primary sm:text-2xl">المراكز البحثية</h2>
            <div className="gold-line mt-2.5" />
          </div>
          <Link
            href="/centers"
            className="hidden items-center gap-1 text-[0.8125rem] font-medium text-primary sm:flex"
          >
            جميع المراكز
            <ChevronLeft className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {centers.map((center) => {
            const centerImage = getImageForEntity(center.slug);
            return (
              <Link
                key={center.slug}
                href={`/centers/${center.slug}`}
                className="group block border border-border transition-colors hover:border-primary/20"
              >
                <InstitutionalImage
                  alt={center.nameAr}
                  aspectRatio="16:9"
                  src={centerImage?.src}
                  fallback="geometric"
                  fallbackContent={center.abbr}
                />
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[0.6875rem] font-semibold tracking-wide text-gold">
                        {center.abbr}
                      </span>
                      <h3 className="mt-0.5 text-[0.9375rem] font-bold text-foreground">
                        {center.nameAr}
                      </h3>
                      <p className="text-[0.6875rem] text-muted-foreground" dir="ltr">
                        {center.nameEn}
                      </p>
                    </div>
                    <span className="shrink-0 bg-primary/[0.05] px-2 py-0.5 text-[0.6875rem] font-medium text-primary">
                      {center.year}
                    </span>
                  </div>
                  <p className="mt-2 text-[0.75rem] leading-[1.8] text-muted-foreground line-clamp-2">
                    {center.description}
                  </p>
                  <p className="mt-1.5 text-[0.6875rem] text-muted-foreground">
                    {center.location}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
        <div className="mt-4 text-center sm:hidden">
          <Link
            href="/centers"
            className="inline-flex items-center gap-1 text-[0.8125rem] font-medium text-primary"
          >
            جميع المراكز
            <ChevronLeft className="h-3.5 w-3.5" />
          </Link>
        </div>
      </SectionWrapper>

      {/* Featured Capabilities — Editorial List */}
      <SectionWrapper alt>
        <div className="mb-6">
          <h2 className="text-xl font-bold text-primary sm:text-2xl">خدمات استراتيجية</h2>
          <div className="gold-line mt-2.5" />
          <p className="mt-3 text-[0.8125rem] text-muted-foreground">
            ثلاث خدمات تمثّل أبرز إسهامات الهيئة في خدمة المجتمع المصري
          </p>
        </div>
        <div className="mx-auto max-w-4xl">
          {medicalIsotopes && (
            <Link
              href={`/services/${medicalIsotopes.slug}`}
              className="group block border-b border-border py-5 first:pt-0"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-[0.9375rem] font-bold text-foreground">
                    {medicalIsotopes.title}
                  </h3>
                  <p className="mt-1.5 text-[0.8125rem] leading-[1.85] text-muted-foreground">
                    {medicalIsotopes.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.6875rem]">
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
              className="group block border-b border-border py-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-[0.9375rem] font-bold text-foreground">
                    {customsInspection.title}
                  </h3>
                  <p className="mt-1.5 text-[0.8125rem] leading-[1.85] text-muted-foreground">
                    {customsInspection.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.6875rem]">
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
              className="group block py-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-[0.9375rem] font-bold text-foreground">
                    {wasteManagement.title}
                  </h3>
                  <p className="mt-1.5 text-[0.8125rem] leading-[1.85] text-muted-foreground">
                    {wasteManagement.summary}
                  </p>
                  <div className="mt-3 text-[0.6875rem]">
                    <span className="font-bold text-foreground">{wasteManagement.keyMetrics[0]?.value}</span>{" "}
                    <span className="text-muted-foreground">{wasteManagement.keyMetrics[0]?.label}</span>
                  </div>
                </div>
                <ChevronLeft className="mt-0.5 h-4 w-4 shrink-0 text-border transition-colors group-hover:text-primary" />
              </div>
            </Link>
          )}
        </div>
        <div className="mt-6 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-1 text-[0.8125rem] font-medium text-primary"
          >
            جميع الخدمات والتطبيقات
            <ChevronLeft className="h-3.5 w-3.5" />
          </Link>
        </div>
      </SectionWrapper>

      {/* Flagship Facilities — Editorial blocks with real photography */}
      <SectionWrapper>
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-xl font-bold text-primary sm:text-2xl">المنشآت الرئيسية</h2>
            <div className="gold-line mt-2.5" />
          </div>
          <Link
            href="/facilities"
            className="hidden items-center gap-1 text-[0.8125rem] font-medium text-primary sm:flex"
          >
            جميع المنشآت
            <ChevronLeft className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="mx-auto max-w-4xl space-y-8">
          {etrr2 && (
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-8">
              <div className="lg:w-[48%]">
                <InstitutionalImage
                  alt={etrr2Image?.altAr || etrr2.nameAr}
                  aspectRatio="16:9"
                  src={etrr2Image?.src}
                  fallback="geometric"
                  fallbackContent="ETRR"
                />
              </div>
              <div className="lg:w-[52%]">
                <span className="text-[0.6875rem] font-semibold tracking-wide text-gold" dir="ltr">
                  {etrr2.nameEn}
                </span>
                <h3 className="mt-0.5 text-[1rem] font-bold text-foreground">{etrr2.nameAr}</h3>
                <p className="mt-0.5 text-[0.75rem] text-muted-foreground">{etrr2.location}</p>
                <p className="mt-2 text-[0.8125rem] leading-[1.85] text-foreground/85">
                  {etrr2.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.6875rem] text-muted-foreground">
                  {etrr2.specs.slice(0, 3).map((s) => (
                    <span key={s.label}>
                      <span className="font-medium text-foreground">{s.value}</span>{" "}
                      <span>{s.label}</span>
                    </span>
                  ))}
                </div>
                <Link
                  href={`/facilities/${etrr2.slug}`}
                  className="mt-3 inline-flex items-center gap-1 text-[0.8125rem] font-medium text-primary"
                >
                  التفاصيل
                  <ChevronLeft className="h-3 w-3" />
                </Link>
              </div>
            </div>
          )}
          {rpf && (
            <div className="border-t border-border pt-8">
              <div className="flex flex-col gap-5 lg:flex-row-reverse lg:items-center lg:gap-8">
                <div className="lg:w-[48%]">
                  <InstitutionalImage
                    alt={rpfImage?.altAr || rpf.nameAr}
                    aspectRatio="3:2"
                    src={rpfImage?.src}
                    fallback="geometric"
                    fallbackContent="RPF"
                  />
                </div>
                <div className="lg:w-[52%]">
                  <span className="text-[0.6875rem] font-semibold tracking-wide text-gold" dir="ltr">
                    {rpf.nameEn}
                  </span>
                  <h3 className="mt-0.5 text-[1rem] font-bold text-foreground">{rpf.nameAr}</h3>
                  <p className="mt-0.5 text-[0.75rem] text-muted-foreground">{rpf.location}</p>
                  <p className="mt-2 text-[0.8125rem] leading-[1.85] text-foreground/85">
                    {rpf.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.6875rem] text-muted-foreground">
                    {rpf.specs.slice(0, 3).map((s) => (
                      <span key={s.label}>
                        <span className="font-medium text-foreground">{s.value}</span>{" "}
                        <span>{s.label}</span>
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/facilities/${rpf.slug}`}
                    className="mt-3 inline-flex items-center gap-1 text-[0.8125rem] font-medium text-primary"
                  >
                    التفاصيل
                    <ChevronLeft className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="mt-6 text-center sm:hidden">
          <Link
            href="/facilities"
            className="inline-flex items-center gap-1 text-[0.8125rem] font-medium text-primary"
          >
            جميع المنشآت
            <ChevronLeft className="h-3.5 w-3.5" />
          </Link>
        </div>
      </SectionWrapper>

      {/* Research + AJNSA Preview — with lab photography */}
      <SectionWrapper alt>
        <div className="mx-auto max-w-3xl">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-primary sm:text-2xl">البحث العلمي</h2>
            <div className="gold-line mt-2.5" />
          </div>
          {/* Editorial image + text composition */}
          {labImage && (
            <div className="mb-8">
              <InstitutionalImage
                src={labImage.src}
                alt={labImage.altAr}
                aspectRatio="16:9"
              />
              <p className="mt-2 text-[0.6875rem] text-muted-foreground">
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
          <div className="mt-6 border border-border p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-primary/[0.06]">
                <span className="text-[0.6875rem] font-bold text-primary" dir="ltr">AJNSA</span>
              </div>
              <div>
                <h3 className="text-[0.9375rem] font-bold text-foreground">{ajnsa.nameAr}</h3>
                <p className="text-[0.6875rem] text-muted-foreground" dir="ltr">{ajnsa.nameEn}</p>
                <p className="mt-2 text-[0.8125rem] leading-[1.8] text-foreground/80">{ajnsa.description}</p>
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

      {/* Quality Accreditations — Compact strip */}
      <SectionWrapper>
        <div className="mb-6">
          <h2 className="text-xl font-bold text-primary sm:text-2xl">الجودة والاعتمادات</h2>
          <div className="gold-line mt-2.5" />
        </div>
        <div className="mx-auto max-w-4xl">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="border border-border p-4">
              <h3 className="text-[0.8125rem] font-bold text-foreground">ISO/IEC 17025:2017</h3>
              <p className="mt-1.5 text-[0.75rem] leading-[1.7] text-muted-foreground">
                المعمل المركزي للقياسات الإشعاعية — مارس ٢٠٢٤
              </p>
              <p className="mt-1.5 text-[0.6875rem] font-medium text-gold-dark">
                أول معمل معتمد في هذا المجال في مصر والشرق الأوسط وأفريقيا
              </p>
            </div>
            <div className="border border-border p-4">
              <h3 className="text-[0.8125rem] font-bold text-foreground">ISO 9001:2015</h3>
              <p className="mt-1.5 text-[0.75rem] leading-[1.7] text-muted-foreground">
                مصنع إنتاج النظائر المشعة (RPF) مع تراخيص وزارة الصحة
              </p>
            </div>
            <div className="border border-border p-4">
              <h3 className="text-[0.8125rem] font-bold text-foreground">شبكة IAEA/WHO</h3>
              <p className="mt-1.5 text-[0.75rem] leading-[1.7] text-muted-foreground">
                المعمل المرجعي الوطني للمعايرة الدوزيمترية — عضو شبكة المعايير الدولية
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
