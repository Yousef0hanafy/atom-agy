# Architecture Decision Brief — EAEA Website

## Context

The current implementation is a single-page prototype with all content in one route (`/`). It served its purpose as a visual and content proof-of-concept, but the architecture is wrong for the product. EAEA is a major national scientific institution with 4 research centers, 9 service categories, 5+ significant facilities, and multiple audience types. This requires a real multi-page site with meaningful navigation and content relationships.

This brief establishes the architecture before the next implementation pass. No code changes yet.

---

## 1. Final Site Map

```
الرئيسية (Home)
├── عن الهيئة (About)
│   ├── الهوية والمهمة (Identity & Mandate)
│   ├── القيادة (Leadership)
│   ├── الهيكل التنظيمي (Organizational Structure)
│   └── المسيرة التاريخية (Historical Timeline)
│
├── المراكز البحثية (Research Centers)
│   ├── مركز البحوث النووية (NRC)
│   ├── المركز القومي لبحوث وتكنولوجيا الإشعاع (NCRRT)
│   ├── مركز المعامل الحارة وإدارة النفايات (HLWMC)
│   └── المركز القومي للأمان النووي (NCNSRC)
│
├── الخدمات (Services)
│   ├── إنتاج النظائر الطبية
│   ├── الفحص الإشعاعي الجمركي
│   ├── التشعيع الصناعي والتعقيم
│   ├── إدارة النفايات المشعة
│   ├── المعايرة الدوزيمترية
│   ├── هيدرولوجيا النظائر
│   ├── حفظ التراث الثقافي
│   ├── الاختبارات اللاإتلافية الصناعية
│   └── التدريب وبناء القدرات
│
├── المنشآت (Facilities)
│   ├── مفاعل البحث ETRR-2
│   ├── مصنع النظائر المشعة (RPF)
│   ├── مجمع السيكلوترون
│   ├── وحدة التشعيع — مدينة نصر
│   └── وحدة التشعيع — الإسكندرية
│
├── البحث العلمي (Research & Publications)
│   ├── مجالات البحث
│   └── المجلة العربية AJNSA
│
└── التواصل (Contact)
    
--- Secondary (footer + accessible from interior pages)
    الجودة والاعتمادات (Quality)
    الشراكات (Partnerships)
```

### Decisions on the suggested structure

**Included but modified:**
- About retains Leadership and History as *sections within the page*, not separate pages. We have only 3 confirmed leadership names and ~10 timeline items — neither justifies a standalone page. They are substantive sections but not separate routes.
- Research & AJNSA merged into a single page. One journal and 7 research areas do not need separate pages.

**Explicitly excluded:**
- **News & Events:** The KB contains zero news content. An empty news page would damage institutional credibility more than its absence. Defer until EAEA provides actual content. The architecture should accommodate it (clear place in the footer), but no page is built.
- **Separate Leadership page:** Only 3 names verified (chairman, vice chairman, NCRRT head). A section within About is honest; a dedicated page would be a near-empty shell.
- **Separate Organizational Structure page:** The org chart is partial (KB explicitly notes this). Better as a section within About that links to the 4 center detail pages, where the real structure lives.
- **Quality as a primary nav item:** Despite the strength of the ISO 17025 claim ("first in ME&Africa"), quality is an institutional credential, not a primary destination. It belongs in the secondary nav (footer) and is accessible from About. This keeps the primary nav focused on what external audiences actually seek.

---

## 2. Route Structure

```
/                                    Homepage
/about                               About page
/centers                             Centers listing
/centers/[slug]                      Center detail (4 static pages)
/services                            Services listing
/services/[slug]                     Service detail (9 static pages)
/facilities                          Facilities listing
/facilities/[slug]                   Facility detail (5 static pages)
/research                            Research & Publications
/quality                             Quality & Accreditations
/partnerships                        Partnerships
/contact                             Contact
```

**Total: ~23 routes** (1 home + 1 about + 1 centers listing + 4 center details + 1 services listing + 9 service details + 1 facilities listing + 5 facility details + 1 research + 1 quality + 1 partnerships + 1 contact).

### Routing approach

All routes are **statically generated** at build time using `generateStaticParams()` with typed data files. No database, no API, no dynamic fetching. The data lives in TypeScript files under `src/data/`.

Slug conventions (English, lowercase, hyphenated):
- Centers: `nrc`, `ncrrt`, `hlwmc`, `ncnsrc`
- Services: `medical-isotopes`, `customs-clearance`, `industrial-irradiation`, `waste-management`, `calibration`, `isotope-hydrology`, `heritage-testing`, `industrial-ndt`, `training`
- Facilities: `etrr-2`, `rpf`, `cyclotron`, `mega-gamma-nasr`, `alexandria-irradiator`

---

## 3. Page Types / Templates

### Type A: Homepage (unique)
- **Purpose:** Establish identity, signal authority, route audiences. A front door, not an encyclopedia.
- **Layout:** Full-width hero, followed by 3-4 curated highlight blocks (not all sections), each linking to its full page.
- **Content:** Mandate statement, 2-3 authority markers, brief center previews (cards linking to detail pages), a services overview (not all 9), a quality/accreditation highlight. History timeline and full partnerships do NOT belong here.

### Type B: Content Page (standard interior)
- **Used by:** About, Research, Quality, Partnerships, Contact
- **Layout:** Page header with title + breadcrumb, single-column body content, optional sub-sections.
- **Character:** Editorial — headings, paragraphs, lists. Not cards, not grids.

### Type C: Listing Page
- **Used by:** Centers, Services, Facilities
- **Layout:** Page header with title + breadcrumb, grid of cards (2-3 columns), each card linking to a detail page.
- **Cards:** Title, abbreviation/label, brief description, 1-2 key metadata points (year, location).

### Type D: Detail Page
- **Used by:** Each center, service, and facility
- **Layout:** Page header with title + breadcrumb, main content area, related entities section at bottom.
- **Cross-linking:** A center detail page links to its facilities and services. A service detail page links to its parent center and related facilities. A facility detail page links to its parent center and related services.
- **Content depth varies honestly:** Medical isotopes gets a rich page. Heritage testing gets a shorter but complete page. Both are valid.

---

## 4. Homepage Responsibility

The homepage has **one job:** convince the visitor they're in the right place and direct them to what they need.

**It should do:**
- State the institution's name, mandate, and authority (hero section)
- Signal credibility (ISO 17025 "first in ME&Africa", 70+ years, 4 centers)
- Preview the 4 research centers as cards linking to their pages
- Provide a services overview (grouped, not all 9 listed individually) linking to the services listing
- Link to key interior pages (About, Research, Contact)

**It should NOT do:**
- Contain the full about section
- List all 9 services in detail
- Show all 5 facilities
- Display the full history timeline
- Show all partnerships
- Reproduce content that lives on interior pages

**Rationale:** A national institution's homepage is a gateway. When a hospital procurement officer visits, they should immediately see "Medical Isotopes" in the services overview and click through. They should NOT have to scroll past the full history timeline, all 4 centers in detail, all 9 services, and all 5 facilities to find what they need.

---

## 5. Navigation Hierarchy

### Primary Navigation (header)

| Arabic Label | Route | Audience Need |
|---|---|---|
| الرئيسية | `/` | Return to front door |
| عن الهيئة | `/about` | "Who is EAEA?" — identity, leadership, structure, history |
| المراكز البحثية | `/centers` | "What are the research centers?" — browse and explore |
| الخدمات | `/services` | "What services does EAEA provide?" — the practical question |
| المنشآت | `/facilities` | "What infrastructure does EAEA have?" — reactors, irradiators, labs |
| البحث العلمي | `/research` | "What research is being done?" — research areas, AJNSA |
| التواصل | `/contact` | "How do I reach EAEA?" — address, domain, placeholder contact |

7 items. Manageable on desktop (horizontal nav) and mobile (hamburger). No dropdowns — flat hierarchy.

### Secondary Navigation (footer)

| Label | Route | Rationale |
|---|---|---|
| الجودة والاعتمادات | `/quality` | Important credential, but not a primary audience destination |
| الشراكات | `/partnerships` | Supports credibility, not a primary task |
| المجلة العلمية AJNSA | External link (EKB) | The journal lives on EKB, not on this site |

### Breadcrumbs (interior pages)

Every interior page shows its path: `الرئيسية > المراكز البحثية > مركز البحوث النووية (NRC)`. Essential for a multi-page institutional site.

### Why no dropdowns

Dropdown navigation requires hover/focus management, adds JavaScript complexity, and is hostile to mobile. With only 7 primary items, a flat nav bar is cleaner and more accessible. Sub-navigation happens through the listing → detail page pattern, not through dropdown menus.

---

## 6. Content Relationships

The core relational model:

```
Center (4) ──has──> Facility (5)
Center (4) ──provides──> Service (9)
Service (9) ──uses──> Facility (5)
Facility (5) ──belongs to──> Center (4)
```

These relationships are implemented through **slug references** in the typed data files, not through a database. Example:

```typescript
// In centers.ts
const nrc: Center = {
  slug: 'nrc',
  facilities: ['etrr-2', 'cyclotron'],  // references facility slugs
  services: ['medical-isotopes', 'industrial-ndt', 'calibration'],
};

// In facilities.ts
const etrr2: Facility = {
  slug: 'etrr-2',
  center: 'nrc',  // reference back to parent center
  services: ['medical-isotopes', 'heritage-testing'],
};
```

This enables:
- **Center detail page** → "المنشآت التابعة" section (links to facility details)
- **Center detail page** → "الخدمات المقدمة" section (links to service details)
- **Service detail page** → "المرفق المعني" section (links to facility) + "المركز المسؤول" (links to center)
- **Facility detail page** → "المركز التابع" (links to center) + "الخدمات المرتبطة" (links to services)

### Why this matters

A researcher exploring NRC should discover ETRR-2, the Cyclotron, medical isotope production, and NDT — all from the NRC page, through cross-links. A hospital procurement officer looking at the medical isotope service should discover RPF (the facility) and NRC (the parent center). This is how a real institutional site works — content is networked, not siloed.

---

## 7. What from the Current Implementation Can Be Reused

### Fully reusable (no changes needed)
- **`globals.css`** — Design system (colors, typography, RTL, spacing). The palette, font configuration, and base styles are correct.
- **`layout.tsx`** — Root layout with Cairo + Noto Sans Arabic, RTL html, metadata. Solid foundation.
- **`SectionWrapper.tsx`** — Generic section container with alternating backgrounds.
- **`SectionHeading.tsx`** — Section title + subtitle + gold divider.
- **`TimelineItem.tsx`** — Timeline point (used on About page).

### Reusable with modifications
- **`Footer.tsx`** — Structure is good. Needs: secondary nav links (Quality, Partnerships, AJNSA), active link highlighting.
- **`CenterCard.tsx`** — Needs to become a link (`<a>` or Next.js `<Link>`) wrapping the card, pointing to `/centers/[slug]`.
- **`ServiceCard.tsx`** — Same: needs to become a link to `/services/[slug]`.
- **`Header.tsx`** — The mobile Sheet nav works. Needs: multi-page active state logic, breadcrumb support, current route detection.

### Content to extract and reuse
- All Arabic content currently hardcoded in `page.tsx` must be extracted to typed data files under `src/data/`. The text itself is good and factually sound — it just needs to live in data files, not in a monolithic page component.

### Not reusable
- **`page.tsx` (homepage)** — The current homepage dumps all content. It must be completely rethought as a gateway page (see Section 4).
- **`FacilityBlock.tsx`** — Designed for the single-page alternating layout. The detail page template will need its own layout.
- **`index.ts` (barrel export)** — Caused module resolution issues. Direct imports are more reliable.

---

## 8. What Must Be Rebuilt

### Data layer (new)
- `src/data/centers.ts` — 4 centers with typed fields and slug cross-references
- `src/data/services.ts` — 9 services with typed fields
- `src/data/facilities.ts` — 5 facilities with typed fields
- `src/data/research.ts` — 7 research areas
- `src/data/partnerships.ts` — International and domestic partnerships
- `src/data/timeline.ts` — Historical milestones
- `src/data/navigation.ts` — Nav items (single source of truth for header and footer)

### Routing structure (new)
- `src/app/about/page.tsx`
- `src/app/centers/page.tsx` + `src/app/centers/[slug]/page.tsx`
- `src/app/services/page.tsx` + `src/app/services/[slug]/page.tsx`
- `src/app/facilities/page.tsx` + `src/app/facilities/[slug]/page.tsx`
- `src/app/research/page.tsx`
- `src/app/quality/page.tsx`
- `src/app/partnerships/page.tsx`
- `src/app/contact/page.tsx`

### New components
- **`PageHeader.tsx`** — Interior page banner with title, optional subtitle, and breadcrumb trail
- **`BreadcrumbNav.tsx`** — Breadcrumb component (الرئيسية > المراكز > NRC)
- **`FacilityCard.tsx`** — Card for facilities listing page (name, type, location, status)
- **`RelatedCenters.tsx`** — Shows related center(s) on service/facility detail pages
- **`RelatedServices.tsx`** — Shows related services on center/facility detail pages
- **`RelatedFacilities.tsx`** — Shows related facilities on center/service detail pages

### Rebuilt components
- **`Header.tsx`** — Add `usePathname()` for active state, update nav items from data file
- **`page.tsx` (homepage)** — Redesign as gateway page (hero + highlights + routing, not all content)

---

## 9. Recommended Implementation Order

### Phase 1: Data Foundation & Routing
1. Create all typed data files (`src/data/*.ts`)
2. Create `PageHeader.tsx` and `BreadcrumbNav.tsx`
3. Update `Header.tsx` for multi-page active states
4. Create all route files with placeholder content
5. Verify all routes compile and render

### Phase 2: Listing & Detail Templates
6. Build Centers listing page + center detail page template
7. Populate all 4 center detail pages
8. Build Services listing page + service detail page template
9. Populate all 9 service detail pages
10. Build Facilities listing page + facility detail page template
11. Populate all 5 facility detail pages

### Phase 3: Content Pages
12. Rebuild Homepage as gateway page
13. Build About page (identity, leadership, history, structure)
14. Build Research & Publications page

### Phase 4: Secondary Pages & Polish
15. Build Quality page
16. Build Partnerships page
17. Build Contact page
18. Cross-linking: verify all center ↔ facility ↔ service relationships work
19. Responsive verification (mobile, tablet, desktop)
20. Browser verification of all routes

### Rationale for this order
- Data files first: everything depends on them. Getting the content model right prevents rework.
- Routing next: ensures the architecture is real before investing in visual design.
- Centers before services: centers are the organizational backbone. Getting center detail pages right establishes the pattern for all detail pages.
- Homepage last among content pages: the homepage is the most design-sensitive piece, and it depends on knowing what the interior pages look like. Building it after the interior pages ensures it complements rather than duplicates them.

---

## Platform Note

The development sandbox previews only the `/` route. All other routes will be verified through browser automation (agent-browser). The architecture is designed for production deployment where all routes are accessible.
