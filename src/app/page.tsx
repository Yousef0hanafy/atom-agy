import Link from "next/link";
import { SectionWrapper } from "@/components/eaea/SectionWrapper";
import { InstitutionalImage } from "@/components/eaea/InstitutionalImage";
import { centers } from "@/data/centers";
import { getService } from "@/data/services";
import { getFacility } from "@/data/facilities";
import { ajnsa } from "@/data/research";
import { ChevronLeft } from "lucide-react";

export default function HomePage() {
  const medicalIsotopes = getService("medical-isotopes");
  const customsInspection = getService("customs-inspection");
  const wasteManagement = getService("waste-management");
  const etrr2 = getFacility("etrr-2");
  const rpf = getFacility("rpf");

  return (
    <div>
      {/* Hero — Institutional Declaration */}
      <section className="relative bg-primary pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-32">
        <div className="section-container relative">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              هيئة الطاقة الذرية المصرية
            </h1>
            <p className="mt-2 text-sm font-medium tracking-wide text-gold-light" dir="ltr">
              Egyptian Atomic Energy Authority
            </p>
            <div className="gold-line mt-6" />
            <p className="mt-6 text-lg leading-relaxed text-white/80 sm:text-xl">
              الريادة في مجالات البحث والتطوير الوطني في التطبيقات السلمية
              للطاقة الذرية، ونقل التكنولوجيا لخدمة الصحة والزراعة والصناعة
              والبيئة.
            </p>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <span className="border-b border-gold/30 pb-0.5 text-white/70 transition-colors hover:border-gold hover:text-white/90">
                أول كيان نووي في العالم العربي
              </span>
              <span className="hidden sm:inline text-white/30" aria-hidden="true">·</span>
              <span className="border-b border-gold/30 pb-0.5 text-white/70 transition-colors hover:border-gold hover:text-white/90">
                أكثر من سبعين عامًا من البحث العلمي
              </span>
              <span className="hidden sm:inline text-white/30" aria-hidden="true">·</span>
              <span className="border-b border-gold/30 pb-0.5 text-white/70 transition-colors hover:border-gold hover:text-white/90">
                أربعة مراكز بحثية متخصصة
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Overview */}
      <SectionWrapper>
        <div className="mx-auto max-w-3xl">
          <p className="text-base leading-relaxed text-foreground sm:text-lg">
            هيئة الطاقة الذرية المصرية هي هيئة حكومية ذات شخصية اعتبارية تتبع
            وزارة الكهرباء والطاقة المتجددة. تأسست عام ١٩٥٥ لتكون أول كيان نووي
            في العالم العربي وثاني كيان نووي في قارة أفريقيا. تضم الهيئة أربعة
            مراكز بحثية متخصصة في أنشاص ومدينة نصر، وتُقدّم تسعة مجالات خدمية
            تُغطّي قطاعات الصحة والزراعة والصناعة والبيئة.
          </p>
        </div>
      </SectionWrapper>

      {/* Key Facts Strip */}
      <section className="border-y border-gold/20 bg-primary py-8">
        <div className="section-container">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { value: "1955", label: "سنة التأسيس" },
              { value: "4", label: "مراكز بحثية" },
              { value: "10+", label: "منشآت نشطة" },
              { value: "9", label: "مجالات خدمية" },
            ].map((fact) => (
              <div key={fact.label} className="text-center">
                <p className="text-2xl font-extrabold text-white sm:text-3xl">{fact.value}</p>
                <p className="mt-1 text-xs font-medium text-white/50">{fact.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Centers Preview */}
      <SectionWrapper alt>
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-primary sm:text-3xl">المراكز البحثية</h2>
            <div className="gold-line mt-3" />
          </div>
          <Link
            href="/centers"
            className="hidden items-center gap-1 text-sm font-medium text-primary sm:flex"
          >
            جميع المراكز
            <ChevronLeft className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {centers.map((center) => (
            <Link
              key={center.slug}
              href={`/centers/${center.slug}`}
              className="group block border border-border transition-colors hover:bg-section-alt"
            >
              <InstitutionalImage
                aspectRatio="16:9"
                fallback="geometric"
                fallbackContent={center.abbr}
              />
              <div className="p-5">
                <div className="mb-2 flex items-start justify-between">
                  <div>
                    <span className="text-xs font-medium tracking-wide text-gold">
                      {center.abbr}
                    </span>
                    <h3 className="mt-0.5 text-lg font-bold text-foreground">
                      {center.nameAr}
                    </h3>
                    <p className="text-xs text-muted-foreground" dir="ltr">
                      {center.nameEn}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
                    {center.year}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{center.location}</p>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {center.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-6 text-center sm:hidden">
          <Link
            href="/centers"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary"
          >
            جميع المراكز
            <ChevronLeft className="h-4 w-4" />
          </Link>
        </div>
      </SectionWrapper>

      {/* Featured Capabilities — 3 Editorial Blocks */}
      <SectionWrapper>
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-primary sm:text-3xl">خدمات استراتيجية</h2>
          <div className="gold-line mt-3" />
          <p className="mt-4 text-base text-muted-foreground">
            ثلاث خدمات تمثّل أبرز إسهامات الهيئة في خدمة المجتمع المصري
          </p>
        </div>
        <div className="mx-auto max-w-4xl space-y-8">
          {medicalIsotopes && (
            <Link
              href={`/services/${medicalIsotopes.slug}`}
              className="group block border-b border-border pb-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground">
                    {medicalIsotopes.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {medicalIsotopes.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-4 text-xs">
                    {medicalIsotopes.keyMetrics.map((m) => (
                      <span key={m.label}>
                        <span className="font-bold text-foreground">{m.value}</span>{" "}
                        <span className="text-muted-foreground">{m.label}</span>
                      </span>
                    ))}
                  </div>
                </div>
                <ChevronLeft className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
              </div>
            </Link>
          )}
          {customsInspection && (
            <Link
              href={`/services/${customsInspection.slug}`}
              className="group block border-b border-border pb-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground">
                    {customsInspection.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {customsInspection.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-4 text-xs">
                    {customsInspection.keyMetrics.map((m) => (
                      <span key={m.label}>
                        <span className="font-bold text-foreground">{m.value}</span>{" "}
                        <span className="text-muted-foreground">{m.label}</span>
                      </span>
                    ))}
                  </div>
                </div>
                <ChevronLeft className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
              </div>
            </Link>
          )}
          {wasteManagement && (
            <Link
              href={`/services/${wasteManagement.slug}`}
              className="group block pb-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground">
                    {wasteManagement.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {wasteManagement.summary}
                  </p>
                  <div className="mt-4 text-xs">
                    <span className="font-bold text-foreground">{wasteManagement.keyMetrics[0]?.value}</span>{" "}
                    <span className="text-muted-foreground">{wasteManagement.keyMetrics[0]?.label}</span>
                  </div>
                </div>
                <ChevronLeft className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
              </div>
            </Link>
          )}
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary"
          >
            جميع الخدمات والتطبيقات
            <ChevronLeft className="h-4 w-4" />
          </Link>
        </div>
      </SectionWrapper>

      {/* Flagship Facilities */}
      <SectionWrapper alt>
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-primary sm:text-3xl">المنشآت الرئيسية</h2>
            <div className="gold-line mt-3" />
          </div>
          <Link
            href="/facilities"
            className="hidden items-center gap-1 text-sm font-medium text-primary sm:flex"
          >
            جميع المنشآت
            <ChevronLeft className="h-4 w-4" />
          </Link>
        </div>
        <div className="mx-auto max-w-4xl space-y-10">
          {etrr2 && (
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
              <div className="lg:w-[50%]">
                <InstitutionalImage
                  aspectRatio="16:9"
                  fallback="geometric"
                  fallbackContent="ETRR"
                />
              </div>
              <div className="lg:w-[50%]">
                <span className="text-xs font-medium tracking-wide text-gold" dir="ltr">
                  {etrr2.nameEn}
                </span>
                <h3 className="mt-1 text-xl font-bold text-foreground">{etrr2.nameAr}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{etrr2.location}</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground">
                  {etrr2.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  {etrr2.specs.slice(0, 3).map((s) => (
                    <span key={s.label}>
                      <span className="font-medium text-foreground">{s.value}</span>{" "}
                      <span>{s.label}</span>
                    </span>
                  ))}
                </div>
                <Link
                  href={`/facilities/${etrr2.slug}`}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary"
                >
                  التفاصيل
                  <ChevronLeft className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}
          {rpf && (
            <div className="border-t border-border pt-10">
              <div className="flex flex-col gap-6 lg:flex-row-reverse lg:items-center lg:gap-10">
                <div className="lg:w-[50%]">
                  <InstitutionalImage
                    aspectRatio="16:9"
                    fallback="geometric"
                    fallbackContent="RPF"
                  />
                </div>
                <div className="lg:w-[50%]">
                  <span className="text-xs font-medium tracking-wide text-gold" dir="ltr">
                    {rpf.nameEn}
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-foreground">{rpf.nameAr}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{rpf.location}</p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground">
                    {rpf.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    {rpf.specs.slice(0, 3).map((s) => (
                      <span key={s.label}>
                        <span className="font-medium text-foreground">{s.value}</span>{" "}
                        <span>{s.label}</span>
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/facilities/${rpf.slug}`}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary"
                  >
                    التفاصيل
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="mt-10 text-center sm:hidden">
          <Link
            href="/facilities"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary"
          >
            جميع المنشآت
            <ChevronLeft className="h-4 w-4" />
          </Link>
        </div>
      </SectionWrapper>

      {/* AJNSA — Research Preview */}
      <SectionWrapper>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-primary sm:text-3xl">البحث العلمي</h2>
          <div className="gold-line mt-3" />
          <p className="mt-6 text-base leading-relaxed text-foreground">
            تُوجّه الهيئة أبحاثها نحو التطبيقات العملية التي تُعالج تحديات وطنية
            في معالجة المياه وتحسين الأدوية وتطوير المواد الزراعية وحفظ التراث
            الثقافي. تصدر الهيئة المجلة العربية للعلوم النووية وتطبيقاتها (AJNSA)
            عبر بنك المعرفة المصري.
          </p>
          <div className="mt-8 rounded-sm border border-border p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-primary/5">
                <span className="text-xs font-bold text-primary" dir="ltr">AJNSA</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">{ajnsa.nameAr}</h3>
                <p className="mt-0.5 text-sm text-muted-foreground" dir="ltr">{ajnsa.nameEn}</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground">{ajnsa.description}</p>
                <p className="mt-2 text-xs text-muted-foreground" dir="ltr">
                  ISSN: {ajnsa.issnPrint} (طباعة) — {ajnsa.issnOnline} (إلكتروني)
                </p>
              </div>
            </div>
          </div>
          <div className="mt-6">
            <Link
              href="/research"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary"
            >
              البحث والنشر
              <ChevronLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </SectionWrapper>

      {/* Quality Accreditations */}
      <SectionWrapper alt>
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-primary sm:text-3xl">الجودة والاعتمادات</h2>
          <div className="gold-line mt-3" />
        </div>
        <div className="mx-auto max-w-4xl">
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="border border-border p-6">
              <h3 className="text-sm font-bold text-foreground">ISO/IEC 17025:2017</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                المعمل المركزي للقياسات الإشعاعية — مارس ٢٠٢٤
              </p>
              <p className="mt-2 text-xs font-medium text-gold-dark">
                أول معمل معتمد في هذا المجال في مصر والشرق الأوسط وأفريقيا
              </p>
            </div>
            <div className="border border-border p-6">
              <h3 className="text-sm font-bold text-foreground">ISO 9001:2015</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                مصنع إنتاج النظائر المشعة (RPF) مع تراخيص وزارة الصحة المصرية
              </p>
            </div>
            <div className="border border-border p-6">
              <h3 className="text-sm font-bold text-foreground">شبكة IAEA/WHO</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                المعمل المرجعي الوطني للمعايرة الدوزيمترية — عضو شبكة المعايير الدولية
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
