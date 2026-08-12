/**
 * EAEA Image Registry
 *
 * Central registry for all photography used on the website.
 * Every image must have: source, subject, attribution, intended usage.
 * Replace an image by changing data here — not by editing page components.
 *
 * Photography Hierarchy:
 *   Tier 1 — Signature: Large, high-impact. Homepage hero, major institutional statements.
 *   Tier 2 — Documentary: Real facilities, labs, operations. Center/facility/service pages.
 *   Tier 3 — Supporting: Details, architecture, signage, equipment. Used sparingly.
 *   Tier 4 — Fallback: Geometric/typographic treatment when no authentic photo exists.
 *
 * Fallback hierarchy (per Visual & Art Direction Brief):
 * 1. Real EAEA photography (this registry)
 * 2. Authoritative partner/institutional photography
 * 3. Subtle scientific/geometric visual treatment
 * 4. Strong typographic/editorial treatment
 * 5. Solid institutional surface
 */

export type ImageTier = 1 | 2 | 3;

export interface EaeaImage {
  /** Unique key used to reference this image */
  key: string;
  /** Local path relative to /public */
  src: string;
  /** Alt text in Arabic (for accessibility) */
  altAr: string;
  /** Alt text in English */
  altEn: string;
  /** Width in pixels */
  width: number;
  /** Height in pixels */
  height: number;
  /** Where the image was sourced from */
  source: string;
  /** Optional attribution text if required */
  attribution?: string;
  /** What the image actually depicts */
  depiction: string;
  /** Which center/facility slug this image relates to, if any */
  relatedEntity?: string;
  /** Additional entity slugs this image can represent */
  alsoRepresents?: string[];
  /** Suggested aspect ratio for layout */
  aspectRatio: '21:9' | '16:9' | '4:3' | '3:2' | '1:1';
  /** Photography tier: 1=Signature, 2=Documentary, 3=Supporting */
  tier: ImageTier;
  /** Usage context hint for editorial decisions */
  usageNote?: string;
  /** Priority within tier — lower number = higher priority for entity lookup */
  priority?: number;
}

export const eaeaImages: EaeaImage[] = [
  /* ═══════════════════════════════════════════════════════════════
   * TIER 1 — SIGNATURE PHOTOGRAPHY
   * Homepage hero, major institutional statements
   * ═══════════════════════════════════════════════════════════════ */

  // --- TIER 1: ETRR-2 ENTRANCE WITH FULL EAEA SIGNAGE ---
  // The strongest single institutional photograph: real building,
  // real EAEA/ETRR-2 bilingual signage with atom+pyramid logo,
  // delegates, security infrastructure. Proves EAEA exists.
  {
    key: 'etrr2-entrance-signage',
    src: '/images/etrr2-entrance-signage.jpg',
    altAr: 'مدخل مفاعل البحث الثاني ETRR-2 في أنشاص مع لافتة الهيئة المصرية للطاقة الذرية',
    altEn: 'ETRR-2 entrance at Inshas with full EAEA bilingual signage and official logo',
    width: 1280,
    height: 720,
    source: 'JINR (Joint Institute for Nuclear Research, Dubna) — official visit documentation',
    depiction: 'Official delegation visit to the ETRR-2 facility entrance at Inshas. The entrance features clear bilingual signage reading "Egyptian Atomic Energy Authority / Egyptian Testing Research Reactor-2" in both English and Arabic, with the official EAEA atom-and-pyramid logo. Security infrastructure, ID badges, and ~16 delegates visible.',
    relatedEntity: 'etrr-2',
    alsoRepresents: ['nrc'],
    aspectRatio: '16:9',
    tier: 1,
    usageNote: 'Primary homepage hero. Strongest institutional presence photograph.',
    priority: 1,
  },

  // --- TIER 1: ETRR-2 REACTOR POOL INTERIOR ---
  // Shows the actual scientific infrastructure: open pool reactor,
  // IAEA inspectors, yellow shielding blocks, beam ports.
  // Highest resolution authentic photograph (3978×2780).
  {
    key: 'etrr2-reactor-pool',
    src: '/images/etrr2-reactor-pool-interior.jpg',
    altAr: 'حوض مفاعل البحث ETRR-2 من الداخل أثناء زيارة مفتشي الوكالة الدولية للطاقة الذرية',
    altEn: 'ETRR-2 reactor pool interior during IAEA inspection visit',
    width: 3000,
    height: 2097,
    source: 'ROSATOM — official visit documentation',
    depiction: 'Interior of the ETRR-2 open-pool research reactor at Inshas, viewed from above. Shows the reactor pool with railings, beam ports, yellow shielding blocks, a periodic table on the wall, and IAEA inspection personnel in lab coats. A "CAUTION MAINTENANCE DO NOT OPERATE" sign is visible.',
    relatedEntity: 'etrr-2',
    alsoRepresents: ['nrc'],
    aspectRatio: '16:9',
    tier: 1,
    usageNote: 'Flagship facility statement. Shows actual nuclear research infrastructure under international safeguards.',
    priority: 2,
  },

  /* ═══════════════════════════════════════════════════════════════
   * TIER 2 — DOCUMENTARY PHOTOGRAPHY
   * Center pages, facility pages, service pages, research
   * ═══════════════════════════════════════════════════════════════ */

  // --- TIER 2: ETRR-2 EXTERIOR AERIAL ---
  // Full facility layout: reactor building, cooling towers, vent stack,
  // security fencing, auxiliary buildings. Semi-arid Inshas terrain.
  {
    key: 'etrr2-exterior-aerial',
    src: '/images/etrr2-exterior-aerial.jpg',
    altAr: 'منظر جوي لمبنى مفاعل البحث ETRR-2 ومبانٍ مساندة في مجمع أنشاص النووي',
    altEn: 'Aerial view of ETRR-2 reactor building and auxiliary facilities at Inshas Nuclear Complex',
    width: 1200,
    height: 680,
    source: 'Diario UNO — Argentine media coverage of INVAP-built facility',
    depiction: 'Aerial photograph of the ETRR-2 facility at the Inshas Nuclear Complex. Shows the main reactor building, cooling towers/heat exchangers, vent stack, security fencing, and auxiliary buildings. Semi-arid terrain consistent with Inshas location.',
    relatedEntity: 'etrr-2',
    alsoRepresents: ['nrc'],
    aspectRatio: '16:9',
    tier: 2,
    usageNote: 'Facility detail page and ETRR-2 sections. Shows physical scale of the complex.',
    priority: 3,
  },

  // --- TIER 2: ETRR-2 REACTOR HALL WITH BEAM PORTS ---
  // Reactor hall interior: beam ports with yellow/orange lights,
  // control panels, shielding doors. From Egyptian media.
  {
    key: 'etrr2-reactor-hall-ports',
    src: '/images/etrr2-reactor-hall-ports.jpg',
    altAr: 'قاعة مفاعل البحث ETRR-2 مع منافذ الحزمة الإشعاعية',
    altEn: 'ETRR-2 reactor hall showing beam ports and shielding systems',
    width: 1280,
    height: 720,
    source: 'صدى البلد (El-Balad) — Egyptian media outlet',
    attribution: 'صدى البلد',
    depiction: 'Interior of the ETRR-2 reactor hall at Inshas. Shows the reactor face with beam ports illuminated in yellow/orange, control panels, and shielding doors. CAUTION signage visible. Published by Egyptian news outlet during facility coverage.',
    relatedEntity: 'etrr-2',
    alsoRepresents: ['nrc'],
    aspectRatio: '16:9',
    tier: 2,
    usageNote: 'ETRR-2 facility page. Shows operational reactor infrastructure.',
    priority: 4,
  },

  // --- TIER 2: ETRR-2 EXTERIOR WITH DESERT SETTING ---
  // Beige reactor building, cooling towers, vent stack, security fence.
  // From Egyptian energy media. Different angle from aerial view.
  {
    key: 'etrr2-exterior-desert',
    src: '/images/etrr2-exterior-desert.jpg',
    altAr: 'المبنى الخارجي لمفاعل البحث ETRR-2 في بيئة أنشاص الصحراوية',
    altEn: 'ETRR-2 reactor building exterior in the desert environment of Inshas',
    width: 1500,
    height: 838,
    source: 'الطاقة (Energy) — Egyptian energy sector media',
    depiction: 'Exterior view of the ETRR-2 research reactor building at Inshas. Shows the beige INVAP-designed reactor building with cooling towers, vent stack, and security fence. Desert terrain consistent with the Sharqia Governorate location.',
    relatedEntity: 'etrr-2',
    alsoRepresents: ['nrc'],
    aspectRatio: '16:9',
    tier: 2,
    usageNote: 'Alternative ETRR-2 view for variety. Use when avoiding repetition with entrance/aerial photos.',
    priority: 5,
  },

  // --- TIER 2: EAEA FACILITY WITH ARABIC SIGNAGE ---
  // Building facade with Arabic sign "الهيئة المصرية للطاقة الذرية",
  // staff group photos. Proves institutional presence.
  {
    key: 'eaea-facility-signage',
    src: '/images/eaea-facility-signage.jpg',
    altAr: 'مبنى الهيئة المصرية للطاقة الذرية مع اللافتة الرسمية',
    altEn: 'EAEA facility building with official Arabic signage',
    width: 1024,
    height: 866,
    source: 'أسواق للمعلومات — Egyptian business/institutional media',
    depiction: 'EAEA facility building exterior showing the official Arabic sign "الهيئة المصرية للطاقة الذرية" (Egyptian Atomic Energy Authority). Building dated to 2019/1440AH. Group photographs of ~60-80 staff and students in both outdoor and indoor institutional settings.',
    aspectRatio: '4:3',
    tier: 2,
    usageNote: 'About page, NRC page, or institutional identity contexts. Shows EAEA personnel and building.',
    priority: 6,
  },

  // --- TIER 2: EAEA LABORATORY (existing — Al Ahram) ---
  // Technical personnel in protective gear operating equipment.
  // Published by Al Ahram during a reporting visit.
  {
    key: 'eaea-laboratory-inshas',
    src: '/images/ahram-inshas-1.jpg',
    altAr: 'فريق عمل داخل أحد معامل هيئة الطاقة الذرية في أنشاص',
    altEn: 'EAEA research team working inside a laboratory at the Inshas Nuclear Complex',
    width: 590,
    height: 315,
    source: 'Al Ahram (الأهرام) — Egyptian national newspaper',
    attribution: 'الأهرام',
    depiction: 'EAEA technical personnel in protective gear operating industrial equipment inside a laboratory at the Inshas Nuclear Complex. Published by Al Ahram newspaper during a reporting visit to the facility.',
    aspectRatio: '16:9',
    tier: 2,
    usageNote: 'Research section, About page, general Inshas laboratory context.',
    priority: 7,
  },

  // --- TIER 2: FMPP BUILDING ENTRANCE (existing — Al Ahram) ---
  // FMPP exterior with facility signage. INVAP partnership evidence.
  {
    key: 'fmpp-building-exterior',
    src: '/images/ahram-inshas-2.jpg',
    altAr: 'مبنى مصنع إنتاج الوقود النووي التجريبي (FMPP) في أنشاص',
    altEn: 'Fuel Manufacturing Pilot Plant (FMPP) building entrance at Inshas',
    width: 600,
    height: 400,
    source: 'Al Ahram (الأهرام) — Egyptian national newspaper',
    attribution: 'الأهرام',
    depiction: 'The exterior entrance of the Fuel Manufacturing Pilot Plant (FMPP) at the Inshas Nuclear Complex, showing the facility signage. The FMPP manufactures fuel plate elements for the ETRR-2 research reactor.',
    relatedEntity: 'fmpp',
    alsoRepresents: ['nrc', 'hlwmc'],
    aspectRatio: '3:2',
    tier: 2,
    usageNote: 'FMPP facility page and RPF section on homepage.',
    priority: 8,
  },

  /* ═══════════════════════════════════════════════════════════════
   * TIER 3 — SUPPORTING IMAGERY
   * Details, architecture, additional angles. Used sparingly.
   * ═══════════════════════════════════════════════════════════════ */

  // --- TIER 3: ETRR-2 BUILDING EXTERIOR (existing — Nawa/INVAP) ---
  // Building exterior from INVAP documentation. Kept as supporting asset.
  {
    key: 'etrr2-building-exterior',
    src: '/images/etrr2-building-exterior.jpg',
    altAr: 'مبنى مفاعل البحث الثاني ETRR-2 في أنشاص',
    altEn: 'ETRR-2 research reactor building exterior at Inshas',
    width: 1024,
    height: 649,
    source: 'Nawa Energy / INVAP',
    depiction: 'The exterior of the ETRR-2 research reactor building at the Inshas Nuclear Complex, Sharqia Governorate. The building houses Egypt\'s primary operational research reactor, a 22 MW open-pool MTR type designed and constructed by INVAP (Argentina).',
    relatedEntity: 'etrr-2',
    alsoRepresents: ['nrc'],
    aspectRatio: '16:9',
    tier: 3,
    usageNote: 'Supporting exterior view. Use only when other ETRR-2 photos would repeat on the same page.',
    priority: 9,
  },
];

/**
 * Get an image from the registry by key.
 * Returns undefined if not found — components should fall back to geometric treatment.
 */
export function getEaeaImage(key: string): EaeaImage | undefined {
  return eaeaImages.find((img) => img.key === key);
}

/**
 * Get the best image for a given entity slug (center or facility).
 * Checks both `relatedEntity` and `alsoRepresents` for matches.
 * Returns the highest-priority (lowest number) image if multiple match.
 * Returns undefined if no specific image exists for that entity.
 */
export function getImageForEntity(entitySlug: string): EaeaImage | undefined {
  const matches = eaeaImages.filter(
    (img) =>
      img.relatedEntity === entitySlug ||
      img.alsoRepresents?.includes(entitySlug)
  );
  // Return highest-priority match (lowest priority number)
  return matches.sort((a, b) => (a.priority ?? 99) - (b.priority ?? 99))[0];
}

/**
 * Get images for an entity, excluding a specific key to avoid repetition.
 * Useful when a page already uses one image and needs a different view.
 */
export function getImageForEntityExcluding(entitySlug: string, excludeKey: string): EaeaImage | undefined {
  const matches = eaeaImages.filter(
    (img) =>
      (img.relatedEntity === entitySlug || img.alsoRepresents?.includes(entitySlug)) &&
      img.key !== excludeKey
  );
  return matches.sort((a, b) => (a.priority ?? 99) - (b.priority ?? 99))[0];
}

/**
 * Get all images for a given tier.
 */
export function getImagesByTier(tier: ImageTier): EaeaImage[] {
  return eaeaImages.filter((img) => img.tier === tier);
}
