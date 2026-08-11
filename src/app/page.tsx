import { Header } from "@/components/eaea/Header";
import { Footer } from "@/components/eaea/Footer";
import { SectionWrapper } from "@/components/eaea/SectionWrapper";
import { SectionHeading } from "@/components/eaea/SectionHeading";
import { ServiceCard } from "@/components/eaea/ServiceCard";
import { CenterCard } from "@/components/eaea/CenterCard";
import { TimelineItem } from "@/components/eaea/TimelineItem";
import { FacilityBlock } from "@/components/eaea/FacilityBlock";
import {
  HeartPulse,
  ShieldCheck,
  Factory,
  Trash2,
  Ruler,
  Droplets,
  Landmark,
  HardHat,
  GraduationCap,
  BookOpen,
  Globe,
  FlaskConical,
  ExternalLink,
  Mail,
  MapPin,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <CentersSection />
        <ServicesSection />
        <FacilitiesSection />
        <ResearchSection />
        <QualitySection />
        <PartnershipsSection />
        <HistorySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative bg-primary pt-32 pb-20 sm:pt-40 sm:pb-28 lg:pt-48 lg:pb-36">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.2)_0%,transparent_100%)]" />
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
            الريادة في مجالات البحث والتطوير الوطني في التطبيقات السلمية للطاقة
            الذرية، ونقل التكنولوجيا لخدمة الصحة والزراعة والصناعة والبيئة.
          </p>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <span className="border-b border-gold/30 pb-0.5 text-white/70 transition-colors hover:border-gold hover:text-white/90">أول كيان نووي في العالم العربي</span>
            <span className="hidden sm:inline text-white/30" aria-hidden="true">·</span>
            <span className="border-b border-gold/30 pb-0.5 text-white/70 transition-colors hover:border-gold hover:text-white/90">أكثر من سبعين عامًا من البحث والعطاء</span>
            <span className="hidden sm:inline text-white/30" aria-hidden="true">·</span>
            <span className="border-b border-gold/30 pb-0.5 text-white/70 transition-colors hover:border-gold hover:text-white/90">أربعة مراكز بحثية متخصصة</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <SectionWrapper id="about">
      <SectionHeading title="نبذة عن الهيئة" subtitle="مؤسسة بحثية وطنية رائدة في التطبيقات السلمية للطاقة الذرية" />
      <div className="mx-auto max-w-4xl">
        <div className="space-y-6 text-base text-foreground sm:text-lg">
          <p>
            هيئة الطاقة الذرية المصرية هي هيئة حكومية ذات شخصية اعتبارية تتبع
            وزارة الكهرباء والطاقة المتجددة. تأسست عام 1955 بقرار من الرئيس جمال عبد
            الناصر، لتكون أول كيان نووي في العالم العربي وثاني كيان نووي في قارة
            أفريقيا.
          </p>
          <p>
            تمثل الهيئة الذراع البحثي والتطبيقي لمصر في مجال التكنولوجيا النووية،
            حيث تضم أربعة مراكز بحثية متخصصة تُغطّي مجالات العلوم النووية
            الأساسية والتطبيقات الإشعاعية وإدارة النفايات المشعة والأمان النووي.
            وتعمل الهيئة على نقل التكنولوجيا النووية لخدمة قطاعات الصحة والزراعة
            والصناعة والبيئة.
          </p>
          <p>
            يقع المقر الإداري للهيئة في مدينة نصر بالقاهرة، في حين يُقام المجمع النووي
            الرئيسي في أنشاص بمحافظة الشرقية، الذي يضم المفاعلات البحثية ومصانع
            النظائر المشعة ومعامل التشعيع الصناعي.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}

const centers = [
  {
    nameAr: "مركز البحوث النووية",
    nameEn: "Nuclear Research Center",
    abbr: "NRC",
    year: 1957,
    location: "أنشاص، الشرقية",
    description:
      "الأقدم والأكبر ضمن مراكز الهيئة. يُعنى بالعلوم النووية الأساسية وهندسة وتشغيل المفاعلات البحثية وتطبيقات النظائر المشعة علوم المواد. يضم مفاعلَي البحث ETRR-1 وETRR-2 ومصنع إنتاج النظائر المشعة ومجمع السيكلوترون.",
  },
  {
    nameAr: "المركز القومي لبحوث وتكنولوجيا الإشعاع",
    nameEn: "National Center for Radiation Research and Technology",
    abbr: "NCRRT",
    year: 1973,
    location: "مدينة نصر، القاهرة",
    description:
      "يتخصص في البحث والتطوير باستخدام الإشعاع المؤين في مجالات الصحة والزراعة والغذاء والبيئة. يضم وحدة التشعيع الصناعي الرئيسية ومعمل البوليمرات وأقسام الفيزياء الإشعاعية والبيولوجيا الإشعاعية.",
  },
  {
    nameAr: "مركز المعامل الحارة وإدارة النفايات",
    nameEn: "Hot Laboratories and Waste Management Center",
    abbr: "HLWMC",
    year: 1980,
    location: "أنشاص، الشرقية",
    description:
      "المركز المسؤول عن معالجة وإدارة النفايات المشعة في مصر. يضم منظومة الخلايا الحارة المجهزة للتعامل مع المواد عالية النشاط الإشعاعي، ويُنفّذ برامج التطهير والتخزين الآمن للمصادر المشعة المستهلكة.",
  },
  {
    nameAr: "المركز القومي للأمان النووي",
    nameEn: "National Center for Nuclear Safety and Radiation Control",
    abbr: "NCNSRC",
    year: 1986,
    location: "مدينة نصر، القاهرة",
    description:
      "الذراع البحثي والأكاديمي في مجال الأمان النووي والرقابة على الإشعاع. يُقدّم دراسات فنية وتقييمات مخاطر ودعمًا علميًا. يضم المعمل المرجعي الوطني للمعايرة الدوزيمترية ومعمل هيدرولوجيا النظائر البيئية.",
  },
];

function CentersSection() {
  return (
    <SectionWrapper id="centers" alt>
      <SectionHeading
        title="المراكز البحثية"
        subtitle="أربعة مراكز متخصصة تُغطّي مجالات التكنولوجيا النووية المتقدمة"
      />
      <div className="grid gap-6 sm:grid-cols-2">
        {centers.map((center) => (
          <CenterCard key={center.abbr} {...center} />
        ))}
      </div>
    </SectionWrapper>
  );
}

const services = [
  {
    icon: HeartPulse,
    title: "إنتاج النظائر الطبية",
    description:
      "تصنيع وتوريد النظائر المشعة المستخدمة في التشخيص والعلاج الطبي، تشمل اليود-131 والتكنيشيوم-99م والإيريديوم-192.",
  },
  {
    icon: ShieldCheck,
    title: "الفحص الإشعاعي الجمركي",
    description:
    "فحص الشحنات الواردة عبر المنافذ المصرية لمنع دخول مواد مشعة أو ملوثة، بالتعاون مع مصلحة الجمارك عبر منصة نافذة.",
  },
  {
    icon: Factory,
    title: "التشعيع الصناعي والتعقيم",
    description:
      "تعقيم المستلزمات الطبية وحفظ المنتجات الزراعية بالتشعيع، وتعديل خواص البوليمرات الصناعية.",
  },
  {
    icon: Trash2,
    title: "إدارة النفايات المشعة",
    description:
      "استقبال ومعالجة وتخزين النفايات المشعة من المستشفيات والصناعة، خدمة حصرية وطنيًا.",
  },
  {
    icon: Ruler,
    title: "المعايرة الدوزيمترية",
    description:
      "معايرة أجهزة القياس الإشعاعي وقراءة كروت الجرعات الشخصية للعاملين المعرضين للإشعاع.",
  },
  {
    icon: Droplets,
    title: "هيدرولوجيا النظائر والتطبيقات البيئية",
    description:
      "تحليل المياه الجوفية وتقييم مصادر الشحن ومعدلات التجديد باستخدام التقنيات النووية.",
  },
  {
    icon: Landmark,
    title: "حفظ التراث الثقافي",
    description:
      "تحليل الآثار بالتنشيط النيوتروني وتأريخها بالكربون-14 ومعالجة المخطوطات من التلف الميكروبي.",
  },
  {
    icon: HardHat,
    title: "الاختبارات اللاإتلافية الصناعية",
    description:
      "الكشف عن عيوب اللحامات والهياكل المعدنية بالتصوير الإشعاعي لقطاعي البترول والطيران.",
  },
  {
    icon: GraduationCap,
    title: "التدريب وبناء القدرات",
    description:
      "برامج تدريبية للطلاب والمهنيين والمتخصصين العرب في مجالات التكنولوجيا النووية وتطبيقاتها.",
  },
];

function ServicesSection() {
  return (
    <SectionWrapper id="services">
      <SectionHeading
        title="الخدمات والتطبيقات"
        subtitle="تسعة مجالات خدمية تُلبّي احتياجات القطاعات الصحية والصناعية والزراعية والبيئية"
      />
      <div className="grid gap-0 divide-y divide-border sm:grid-cols-2 sm:divide-x-0 lg:grid-cols-3 lg:divide-y-0">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
    </SectionWrapper>
  );
}

const facilities = [
  {
    name: "مفاعل البحث ETRR-2",
    nameEn: "ETRR-2 Research Reactor",
    location: "أنشاص، الشرقية",
    description:
      "المفاعل البحثي الرئيسي للهيئة والنشط حاليًا. من تصميم شركة INVAP الأرجنتينية، يُستخدم في إنتاج النظائر المشعة والتحليل النيوتروني وتجارب المواد وتقنية BNCT. يخضع بالكامل لضمانات وفتيش الوكالة الدولية للطاقة الذرية.",
    specs: [
      "نوع: حوض مفتوح (MTR)",
      "القدرة: 22 ميجاوات حرارية",
      "المنفذ: INVAP (الأرجنتين)",
      "الحرجية الأولى: نوفمبر 1997",
      "5 قنوات تشعيع أفقية",
      "26 مرفق تشعيع في العاكس",
    ],
  },
  {
    name: "مصنع إنتاج النظائر المشعة",
    nameEn: "Radioisotope Production Facility (RPF)",
    location: "أنشاص، الشرقية",
    description:
      "المرفق الإنتاجي الأهم في الهيئة، يُوفّر احتياجات السوق المصري من النظائر الطبية المشعة. يغطي نسبة كبيرة من احتياجات المستشفيات المصرية من اليود-131 والتكنيشيوم-99م، ويُصدّر فائض الإنتاج إلى دول خارجية.",
    specs: [
      "مساحة: 1,200 م²",
      "الافتتاح: أغسطس 2015",
      "المنفذ: INVAP (الأرجنتين)",
      "حاصل على ISO 9001:2015",
      "تراخيص وزارة الصحة المصرية",
    ],
    reverse: true,
  },
  {
    name: "مجمع السيكلوترون",
    nameEn: "Cyclotron Complex (ICF)",
    location: "أنشاص، الشرقية",
    description:
      "معجل جسيمات من طراز MGC-20، يُستخدم في إنتاج نظائر البوزيترونية للتصوير الطبي (PET) وتحليل التنشيط والتعديل السطحي للمواد. تم تشغيله بالتعاون مع معهد NIIEFA الروسي والوكالة الدولية للطاقة الذرية.",
    specs: [
      "الطراز: MGC-20",
      "المنفذ: NIIEFA (روسيا)",
      "طاقة البروتونات: حتى 20 MeV",
      "أول شعاع: فبراير 2000",
    ],
  },
  {
    name: "وحدة التشعيع الصناعي — مدينة نصر",
    nameEn: "Mega Gamma-1 Irradiator",
    location: "مدينة نصر، القاهرة",
    description:
      "أكبر وحدة تشعيع بالكوبالت-60 في مصر، تُستخدم في تعقيم المستلزمات الطبية وحفظ المنتجات الزراعية وتعديل خواص البوليمرات. تخدم قطاعات طبية وزراعية وصناعية متعددة.",
    specs: [
      "قدرة الاستيعاب: 750,000 كوري",
      "المصدر: كوبالت-60",
      "التابع: NCRRT",
    ],
    reverse: true,
  },
  {
    name: "وحدة التشعيع — الإسكندرية",
    nameEn: "Alexandria Gamma Irradiator",
    location: "أم زغيو، الإسكندرية",
    description:
      "وحدة تشعيع ثانية تخدم الموانئ والمناطق القريبة في الإسكندرية والدلتا. تُساهم في تعقيم الصادرات الغذائية وتلبية اشتراطات الحجر الزراعي الدولي.",
    specs: [
      "قدرة الاستيعاب: 400,000 كوري",
      "المصدر: كوبالت-60",
      "التابع: NCRRT",
    ],
  },
];

function FacilitiesSection() {
  return (
    <SectionWrapper id="facilities">
      <SectionHeading
        title="المنشآت الرئيسية"
        subtitle="بنية تحتية متطورة تُخدم البحث العلمي والتطبيقات الصناعية والصحية"
      />
      <div className="space-y-16">
        {facilities.map((facility, i) => (
          <div key={facility.nameEn}>
            {i > 0 && <div className="mb-16 h-px bg-border" />}
            <FacilityBlock {...facility} />
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

function ResearchSection() {
  return (
    <SectionWrapper id="research" alt>
      <SectionHeading
        title="البحث العلمي والنشر"
        subtitle="أبحاث تطبيقية في خدمة القضايا الوطنية والإنتاج المعرفي المتميز"
      />
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-base leading-loose text-foreground sm:text-lg">
          <p>
            تُوجّه الهيئة أبحاثها نحو التطبيقات العملية التي تُعالج تحديات وطنية
            حقيقية. تشمل مجالات البحث الرئيسية الفيزياء النووية وهندسة المفاعلات،
            وكيمياء البوليمرات وتطبيقاتها البيئية والطبية، والتطبيقات النانوية في
            توصيل الأدوية الموجهة، والبيولوجيا الإشعاعية الزراعية، والاختبارات غير
            الإتلافية، وتحليل التنشيط النيوتروني.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "الفيزياء النووية وهندسة المفاعلات",
              desc: "حسابات الأمان والديناميكا الحرارية وسلوك الوقود في المفاعلات البحثية.",
            },
            {
              title: "كيمياء البوليمرات المتقدمة",
              desc: "تخليق بوليمرات إشعاعية لمعالجة المياه الملوثة وإنتاج مواد طبية متطورة.",
            },
            {
              title: "التطبيقات النانوية الطبية",
              desc: "توصيل الأدوية الموجهة مغناطيسيًا لعلاج الأورام بأقل آثار جانبية.",
            },
            {
              title: "البيولوجيا الإشعاعية الزراعية",
              desc: "تعقيم وحفظ المستخلصات النباتية الطبية وتعزيز خصائصها المضادة للبكتيريا.",
            },
            {
              title: "حفظ التراث الثقافي",
              desc: "تحليل الآثار بالتنشيط النيوتروني وتأريخها وحمايتها من التلف الميكروبي.",
            },
            {
              title: "هيدرولوجيا النظائر",
              desc: "تقييم استدامة الخزانات الجوفية وتتبع التلوث باستخدام التقنيات النووية.",
            },
          ].map((area) => (
            <div key={area.title} className="p-5">
              <h3 className="mb-2 text-base font-semibold text-foreground">
                {area.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {area.desc}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-16 rounded-lg border border-border bg-card p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/5">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground">
                المجلة العربية للعلوم النووية وتطبيقاتها
              </h3>
              <p className="mt-1 text-sm text-muted-foreground" dir="ltr">
                Arab Journal of Nuclear Sciences and Applications (AJNSA)
              </p>
              <p className="mt-3 text-sm leading-relaxed text-foreground">
                مجلة علمية محكمة تُصدرها الهيئة عبر مكتب المعلومات والتوثيق
                والنشر (SIDPO). تُنشر عبر بنك المعرفة المصري وتُسهم في الإنتاج
                المعرفي العربي في مجال العلوم النووية.
              </p>
              <p className="mt-2 text-xs text-muted-foreground" dir="ltr">
                ISSN: 1110-0451 (طباعة) — 2090-4258 (إلكتروني)
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

function QualitySection() {
  return (
    <SectionWrapper id="quality">
      <SectionHeading
        title="الجودة والاعتمادات"
        subtitle="معايير دولية تضمن دقة وموثوقية الخدمات والقياسات"
      />
      <div className="mx-auto max-w-4xl">
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="p-6 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold/10">
              <ShieldCheck className="h-8 w-8 text-gold-dark" />
            </div>
            <h3 className="text-sm font-bold text-foreground">ISO/IEC 17025:2017</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              المعمل المركزي للقياسات الإشعاعية — مارس 2024
            </p>
            <p className="mt-2 text-xs font-medium text-gold-dark">
              أول معمل معتمد في هذا المجال في مصر والشرق الأوسط وأفريقيا
            </p>
          </div>
          <div className="p-6 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold/10">
              <ShieldCheck className="h-8 w-8 text-gold-dark" />
            </div>
            <h3 className="text-sm font-bold text-foreground">ISO 9001:2015</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              مصنع إنتاج النظائر المشعة (RPF)
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              مع تراخيص وزارة الصحة المصرية
            </p>
          </div>
          <div className="p-6 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold/10">
              <Globe className="h-8 w-8 text-gold-dark" />
            </div>
            <h3 className="text-sm font-bold text-foreground">شبكة IAEA/WHO</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              المعمل المرجعي الوطني للمعايرة الدوزيمترية
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              عضو في شبكة المعايير الدولية
            </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

function PartnershipsSection() {
  return (
    <SectionWrapper id="partnerships" alt>
      <SectionHeading
        title="التعاون الدولي والمحلي"
        subtitle="شراكات استراتيجية مع مؤسسات دولية ومحلية لنقل التكنولوجيا وبناء القدرات"
      />
      <div className="mx-auto max-w-4xl">
        <div className="mb-10">
          <h3 className="mb-6 text-lg font-bold text-foreground">
            الشراكات الدولية
          </h3>
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="p-5">
              <h4 className="text-base font-semibold text-foreground">
                الوكالة الدولية للطاقة الذرية
              </h4>
              <p className="mt-1 text-xs text-muted-foreground" dir="ltr">IAEA</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                الشريك الاستراتيجي الأطول عمرًا. برامج التعاون التقني والمشاريع المشتركة
                والإشراف الفني المستمر.
              </p>
            </div>
            <div className="p-5">
              <h4 className="text-base font-semibold text-foreground">
                شركة INVAP
              </h4>
              <p className="mt-1 text-xs text-muted-foreground">الأرجنتين</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                الشريك الهندسي الرئيسي في إنشاء مفاعل ETRR-2 ومصنع النظائر المشعة.
              </p>
            </div>
            <div className="p-5">
              <h4 className="text-base font-semibold text-foreground">
                معهد NIIEFA
              </h4>
              <p className="mt-1 text-xs text-muted-foreground">روسيا</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                الشريك في إنشاء مجمع السيكلوترون وتوريد المعدات العلمية المتقدمة.
              </p>
            </div>
          </div>
        </div>
        <div>
          <h3 className="mb-6 text-lg font-bold text-foreground">
            الشراكات المحلية
          </h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="p-5">
              <h4 className="text-sm font-semibold text-foreground">
                الهيئة العربية للطاقة الذرية
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                تدريب خبراء عرب في مجالات إنتاج النظائر والتقييم البيئي والتحاليل الإشعاعية.
              </p>
            </div>
            <div className="p-5">
              <h4 className="text-sm font-semibold text-foreground">
                الجامعات المصرية
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                بروتوكولات تعاون مع جامعات الإسكندرية وعين شمس والجامعة الحديثة
                للتكنولوجيا لتأهيل الخريجين.
              </p>
            </div>
            <div className="p-5">
              <h4 className="text-sm font-semibold text-foreground">
                القطاعات الصحية والصناعية
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                شراكات مع المعهد القومي للأورام والمستشفيات الجامعية وشركات البترول
                والقطاع الصناعي.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

const timeline = [
  { year: "1955", event: "تأسيس لجنة الطاقة الذرية بموجب القانون رقم 509 لسنة 1955." },
  { year: "1957", event: "تحويل اللجنة إلى مؤسسة الطاقة الذرية بقرار رئاسي. تأسيس مركز البحوث النووية (NRC)." },
  { year: "1961", event: "وصول مفاعل البحث الأول (ETRR-1) إلى الحرجية في أنشاص." },
  { year: "1973", event: "تأسيس المركز القومي لبحوث وتكنولوجيا الإشعاع (NCRRT)." },
  { year: "1980", event: "تأسيس مركز المعامل الحارة وإدارة النفايات (HLWMC)." },
  { year: "1986", event: "تأسيس المركز القومي للأمان النووي (NCNSRC)." },
  { year: "1997", event: "وصول مفاعل البحث الثاني (ETRR-2) إلى الحرجية الأولى — من تصميم INVAP الأرجنتينية." },
  { year: "2000", event: "بدء تشغيل مجمع السيكلوترون بالتعاون مع معهد NIIEFA الروسي." },
  { year: "2015", event: "الافتتاح الرسمي لمصنع إنتاج النظائر المشعة (RPF)." },
  { year: "2024", event: "حصول المعمل المركزي للقياسات الإشعاعية على ISO/IEC 17025:2017 — أول معمل معتمد في الشرق الأوسط وأفريقيا." },
];

function HistorySection() {
  return (
    <SectionWrapper id="history">
      <SectionHeading
        title="المسيرة التاريخية"
        subtitle="أكثر من سبعين عامًا من الإسهام في التكنولوجيا النووية السلمية"
      />
      <div className="mx-auto max-w-2xl">
        {timeline.map((item, i) => (
          <TimelineItem
            key={item.year}
            year={item.year}
            event={item.event}
            isLast={i === timeline.length - 1}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}

function ContactSection() {
  return (
    <SectionWrapper id="contact" alt>
      <SectionHeading
        title="التواصل"
        subtitle="للاستفسارات والتعاون يمكنكم التواصل مع الهيئة"
      />
      <div className="mx-auto max-w-2xl">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="p-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/5">
              <MapPin className="h-5 w-5 text-primary" />
            </div>
            <h3 className="text-sm font-bold text-foreground">المقر الرئيسي</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              ٣ شارع أحمد الزمر
              <br />
              حي مدينة نصر، القاهرة
            </p>
          </div>
          <div className="p-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/5">
              <Mail className="h-5 w-5 text-primary" />
            </div>
            <h3 className="text-sm font-bold text-foreground">البريد الإلكتروني</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              <span dir="ltr">info@eaea.org.eg</span>
              <br />
              <span className="text-xs">(للمراسلات العامة)</span>
            </p>
          </div>
          <div className="p-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/5">
              <Globe className="h-5 w-5 text-primary" />
            </div>
            <h3 className="text-sm font-bold text-foreground">البوابة الإلكترونية</h3>
            <p className="mt-2 text-sm" dir="ltr">
              <a
                href="https://eaea.org.eg"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline-offset-4 hover:underline"
              >
                www.eaea.org.eg
                <ExternalLink className="mr-1 inline h-3 w-3" />
              </a>
            </p>
          </div>
          <div className="p-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/5">
              <FlaskConical className="h-5 w-5 text-primary" />
            </div>
            <h3 className="text-sm font-bold text-foreground">المجمع النووي</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              أنشاص، محافظة الشرقية
              <br />
              <span className="text-xs">(~60 كم شمال شرق القاهرة)</span>
            </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
