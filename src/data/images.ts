/**
 * EAEA Image Registry
 *
 * Central registry for all photography used on the website.
 * Every image must have: source, subject, attribution, intended usage.
 * Replace an image by changing data here — not by editing page components.
 *
 * Fallback hierarchy (per Visual & Art Direction Brief):
 * 1. Real EAEA photography (this registry)
 * 2. Authoritative partner/institutional photography
 * 3. Subtle scientific/geometric visual treatment
 * 4. Strong typographic/editorial treatment
 * 5. Solid institutional surface
 */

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
  /** Additional entity slugs this image can represent (e.g., a center housing a facility) */
  alsoRepresents?: string[];
  /** Suggested aspect ratio for layout */
  aspectRatio: '21:9' | '16:9' | '4:3' | '3:2' | '1:1';
}

export const eaeaImages: EaeaImage[] = [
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
  },
  {
    key: 'etrr2-reactor-hall',
    src: '/images/etrr2-reactor-hall.jpg',
    altAr: 'قاعة مفاعل البحث ETRR-2 من الداخل',
    altEn: 'Interior of the ETRR-2 reactor hall showing the pool and operational floor',
    width: 389,
    height: 257,
    source: 'Wikimedia Commons / IAEA',
    depiction: 'Interior of the ETRR-2 reactor hall at Inshas, showing the open-pool type reactor configuration with the reactor pool, operational floor, and overhead crane system.',
    relatedEntity: 'etrr-2',
    alsoRepresents: ['nrc'],
    aspectRatio: '3:2',
  },
  {
    key: 'eaea-laboratory-inshas',
    src: '/images/ahram-inshas-1.jpg',
    altAr: 'فريق عمل داخل أحد معامل هيئة الطاقة الذرية في أنشاص',
    altEn: 'EAEA research team working inside a laboratory at the Inshas Nuclear Complex',
    width: 590,
    height: 315,
    source: 'Al Ahram (الأهرام)',
    attribution: 'الأهرام',
    depiction: 'EAEA technical personnel in protective gear operating industrial equipment inside a laboratory at the Inshas Nuclear Complex. Published by Al Ahram newspaper during a reporting visit to the facility.',
    aspectRatio: '16:9',
  },
  {
    key: 'fmpp-building-exterior',
    src: '/images/ahram-inshas-2.jpg',
    altAr: 'مبنى مصنع إنتاج الوقود النووي التجريبي (FMPP) في أنشاص',
    altEn: 'Fuel Manufacturing Pilot Plant (FMPP) building entrance at Inshas',
    width: 600,
    height: 400,
    source: 'Al Ahram (الأهرام)',
    attribution: 'الأهرام',
    depiction: 'The exterior entrance of the Fuel Manufacturing Pilot Plant (FMPP) at the Inshas Nuclear Complex, showing the facility signage. The FMPP manufactures fuel plate elements for the ETRR-2 research reactor.',
    relatedEntity: 'fmpp',
    alsoRepresents: ['nrc', 'hlwmc'],
    aspectRatio: '3:2',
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
 * Get the image for a given entity slug (center or facility).
 * Checks both `relatedEntity` and `alsoRepresents` for matches.
 * Returns undefined if no specific image exists for that entity.
 */
export function getImageForEntity(entitySlug: string): EaeaImage | undefined {
  return eaeaImages.find(
    (img) =>
      img.relatedEntity === entitySlug ||
      img.alsoRepresents?.includes(entitySlug)
  );
}
