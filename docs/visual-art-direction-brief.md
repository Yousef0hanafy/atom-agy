# Visual & Art Direction Brief

## EAEA Official Website — هيئة الطاقة الذرية المصرية

---

## 1. The Core Visual Concept

### "Institutional Gravity"

The visual identity of this website must communicate what EAEA actually *is*: a 70-year-old national scientific institution that operates research reactors, produces medical isotopes for 90%+ of Egypt's thyroid cancer patients, inspects every major port's shipments for radiation, and trains the next generation of Arab nuclear scientists.

This is not an abstract concept. It is a place with two physical campuses (Inshas nuclear complex and Nasr City headquarters), real buildings, real laboratories, real equipment, real people doing real work that affects millions of Egyptians.

The design concept — **Institutional Gravity** — is built on a simple principle: **the institution's physical reality should be felt, not just read.** The website should create the impression of visiting a well-organized, serious, scientifically active national institution.

This means:

- **Photography is not decoration.** It is proof of institutional existence. Every image should make the visitor think "this place is real."
- **Information is presented with editorial clarity**, not marketing gloss. The language of the site is the language of an annual report or a scientific institution's prospectus, not a SaaS landing page.
- **Space and breathing room** signal institutional confidence. Cramped layouts signal commercial urgency. EAEA does not need to sell anything in 3 seconds.
- **Restraint is the hallmark of genuine authority.** Institutions that shout are compensating. Institutions that state quietly are the ones that matter.

The visual system avoids two extremes: the cold, outdated government template (which signals neglect), and the flashy, modern startup aesthetic (which signals inauthenticity). The target is the narrow band between: a modern, well-maintained institutional presence that respects both its heritage and its present.

---

## 2. The Visual Personality

### The feeling, in concrete terms

When the page loads, the visitor should feel they've entered a serious building — the kind with marble floors, brass plaques, and organized directories. Not a luxury hotel. Not a tech campus. A *national institution*.

**Adjectives that should come to mind:**
- Serious, not somber
- Authoritative, not authoritarian
- Scientific, not cold
- Permanent, not stale
- Clean, not sterile
- Egyptian, not ornamental
- Modern, not trendy

**Adjectives that must NEVER come to mind:**
- Startup, techy, innovative (in the visual sense)
- Futuristic, sci-fi, nuclear-glow
- Generic, templated, government-boring
- Commercial, salesy, marketing-driven
- Minimalist-to-the-point-of-emptiness
- AI-generated, concept-design

### Tone markers

The visual tone is set by these specific signals:

1. **Deep green** — the primary institutional color — carries associations of Egyptian government, permanence, and scientific seriousness (similar to how dark blue works for many European state institutions, green is the Egyptian institutional equivalent).
2. **Gold** — used with extreme scarcity — signals heritage, prestige, and ceremonial importance. It should appear as thin lines, small accents, and occasional highlights — never as a dominant color.
3. **Warm white** — the background — is slightly off-white (#fafaf8), avoiding the clinical coldness of pure white. This warmth reads as "paper" rather than "screen."
4. **Arabic typography** — Cairo for headings, Noto Sans Arabic for body — immediately establishes this as an Egyptian institution's own voice, not a translated foreign site.

---

## 3. Photography / Imagery Strategy

### The core problem with the current prototype

The current implementation is entirely text-based and icon-based. This creates two problems:

1. **It feels abstract.** A page full of icons and text about reactors and laboratories doesn't create the visceral sense that these things actually exist.
2. **It feels like a template.** The icon-grid pattern (Lucide icon + title + description, repeated) is the universal signal of "generated website."

### The imagery hierarchy

Photography and visual assets should be organized in three tiers:

#### Tier 1: Hero / Signature Images (3-4 images)
These are the wide, establishing shots that define the institution's physical presence. They appear in the homepage hero, key page banners, and major section openers.

**What they should show:**
- The EAEA headquarters building on Ahmad El-Zomor Street, Nasr City — the administrative face of the institution. A well-composed architectural photograph of the building exterior, shot in good light, showing it as a real, maintained, functioning government building.
- The Inshas nuclear complex — aerial or ground-level showing the scale and organization of the facility. This is Egypt's primary nuclear campus. It should look like what it is: a serious, secure, active scientific installation. Not dramatic. Not ominous. Real.
- The ETRR-2 reactor pool or reactor hall — *if* a legitimate, officially released photograph exists. This is the centerpiece of Egypt's nuclear capabilities. An actual photograph of the reactor (even if dated) would be more credible than any design treatment.
- A laboratory or research environment at one of the centers — showing scientific equipment, a researcher at work, or a well-maintained experimental setup.

**Critical rule:** These must be real EAEA photographs. If no official photography is available, we design intentional fallbacks (see below). We do NOT use stock photos of generic laboratories, generic scientists, or generic reactors.

#### Tier 2: Section Illustrative Images (6-10 images)
These support specific content sections and interior pages. They provide visual evidence for the text.

**What they should show:**
- The Mega Gamma-1 irradiation facility (or its exterior structure)
- The RPF hot cell area or production line (if available)
- The Cyclotron complex
- Training sessions or workshops
- IAEA delegation visits or official events
- Specific laboratory environments (polymer chemistry, dosimetry, isotope hydrology)

#### Tier 3: Detail / Texture Images (5-8 images)
Small, atmospheric images used as section backgrounds, sidebar accents, or page detail elements.

**What they should show:**
- Architectural details of EAEA buildings (entrances, signage, columns)
- Equipment close-ups (scientific instruments, control panels, measurement devices)
- Institutional details (official signage, document headers, badge designs, conference nameplates)
- Egyptian flag or state symbols present on the premises (used with extreme restraint)

### Image treatment

All photographs should be treated with a consistent, subtle processing:

- **Color treatment:** Slightly desaturated (10-15%), with warm undertones preserved. No heavy filters. No black-and-white. The goal is "documentary quality," not "editorial fashion."
- **Aspect ratios:** Multiple formats used intentionally. Hero images at 16:9 or 21:9 (ultra-wide cinematic). Section images at 4:3 or 3:2. Detail images at 1:1.
- **Overlays on dark backgrounds:** When images appear on the deep green hero or dark section backgrounds, use a dark green-tinted overlay (e.g., `rgba(15, 61, 46, 0.65)`) to integrate them into the institutional color system. Never use pure black overlays.
- **Borders and framing:** No rounded corners on photographs (rounded corners signal app UI, not institutional gravitas). Sharp edges. When a border is needed, use a thin line (1px, border color).
- **Captions:** All photographs should carry factual, minimal captions: location, subject, and year if available. No marketing language in captions.

### Fallback system (when authentic photography is unavailable)

This is critical. We cannot fabricate EAEA imagery, and we may not have access to authentic photographs for every area. The fallback system must be intentional, not random.

**Fallback A: Architectural / Geometric (primary fallback)**
Use precise, geometric patterns derived from scientific imagery — but rendered as clean, abstract graphics:
- Neutron cross-section data rendered as clean line graphs
- Molecular structure diagrams
- Topographic/survey line patterns (referencing the isotope hydrology work)
- Periodic table elements relevant to EAEA's work (U, Co, I, Ir, Mo, Tc)

These should be rendered in muted green/gold tones on section-alt backgrounds. They should feel like the kind of clean scientific diagram you'd find in an IAEA technical document, not a tech company's decorative background.

**Fallback B: Typographic (secondary fallback)**
For areas where no imagery exists and the content is purely informational:
- Use large-scale Arabic typography as the visual element
- The year of establishment (1955) or center acronyms (NRC, NCRRT, HLWMC, NCNSRC) rendered at large scale in very light green or gold on appropriate backgrounds
- Key data points (e.g., "22 MW" for ETRR-2, "750,000 Ci" for Mega Gamma-1) presented as typographic elements

**Fallback C: Solid Color Fields (tertiary fallback)**
When no visual is appropriate:
- Use the deep green or section-alt backgrounds with strong typographic hierarchy
- The absence of an image is better than a wrong image

**Anti-fallback (never do this):**
- No generic "scientist looking through microscope" stock photos
- No generic "nuclear power plant cooling tower" images
- No glowing atom animations
- No abstract "technology" backgrounds (circuit patterns, dot grids, wave patterns)
- No AI-generated imagery presented as institutional photography

---

## 4. How the Homepage Should Establish the Institution

### The homepage is the front gate.

When someone arrives at the EAEA homepage, they should have the same experience as approaching the actual headquarters building on Ahmad El-Zomor Street: they should immediately know they've arrived at a significant national institution.

### Homepage structure (revised from current)

The homepage should be restructured to create a stronger opening impression while remaining a page, not a long scroll of everything.

**1. Hero Section — The Institutional Declaration**
- Full-width, with a real EAEA photograph as background (headquarters building or Inshas complex) with dark green overlay
- Arabic name in large Cairo bold, English name beneath
- The mandate statement as a single, prominent line
- Authority markers: "1955" (founding year) and "أول كيان نووي في العالم العربي" (first nuclear entity in the Arab world) — presented as small, dignified labels, NOT large statistics
- A thin gold horizontal rule separating the name from the mandate
- **No CTA button.** This is not a landing page. The navigation serves as the action.

**2. Institutional Overview — A Single, Well-Written Paragraph**
- Replace the current 3-paragraph About section with a tighter, more authoritative institutional overview
- This should read like the first paragraph of a presidential decree or a formal institutional profile, not marketing copy
- Include: legal status, ministry affiliation, number of centers, number of active facilities, founding year
- Keep it to 60-80 words in Arabic

**3. Key Institutional Facts — A Horizontal Strip**
- Replace the current verbose sections with a compact, scannable strip of 4-6 key facts
- Examples: "4 مراكز بحثية", "10 منشآت نشطة", "9 مجالات خدمية", "أكثر من 70 عامًا"
- Presented as simple text pairs (number + label), not animated counters, not oversized digits
- Green background strip with white text and gold separators
- This replaces the current approach of listing everything in detail on the homepage

**4. Centers Preview — Cards with Visual Weight**
- Keep the 4 center cards but give them more presence
- Each card should have a small image placeholder area (even if empty/using fallback) to signal that these are real places
- The card should feel like a directory entry, not a product card

**5. Featured Capabilities — 3 Editorial Blocks (not 9 icon cards)**
- The current 9-icon ServiceCard grid is the weakest visual element. It looks like every template website.
- Replace with 3 larger editorial blocks highlighting the most strategically important services:
  1. **Medical isotope production** (RPF) — Egypt's crown jewel
  2. **Customs radiation inspection** (national security service)
  3. **Radiation waste management** (exclusive national mandate)
- Each block: 3-4 sentences of substantive text + a key metric ("90-98% of I-131 needs", "500+ shipments/month", "only authorized entity in Egypt")
- These 3 blocks communicate more institutional weight than 9 icon cards ever could
- The remaining 6 service areas are accessible from the full Services page

**6. Facilities Showcase — 2 Flagship Facilities**
- Feature only ETRR-2 and RPF with images (or image placeholders with strong fallbacks)
- Each with 3-4 key specifications
- "View all facilities" link to the Facilities page

**7. AJNSA / Research — A Single Block**
- The journal name, ISSN, and a one-line description
- Link to the Research & Publications page

**8. Footer — Keep Current, Update Links**
- The current footer structure (3 columns, dark green, gold hover) is good
- Update quick links for the multi-page architecture

---

## 5. How Interior Pages Should Visually Differ

Each page type should have its own visual character while clearly belonging to the same institution.

### Page Banner System

Every interior page opens with a **page banner** — a compact, full-width header area that establishes the page's identity:

- **Height:** 200-240px (not full-viewport like the homepage hero)
- **Background:** Deep green (#0f3d2e) with a relevant photograph (if available) and dark green overlay, or solid deep green with a subtle geometric fallback pattern
- **Content:** Page title in Cairo bold (white) + English subtitle + thin gold rule
- **Below the banner:** Breadcrumb navigation (small, text-only, on warm white background)

This banner system creates a clear hierarchy: Homepage = full statement, Interior pages = focused entry into specific content.

### Page-Specific Visual Characters

**About Pages (Identity & History, Leadership, Structure)**
- Editorial layout: long-form text with generous margins (max-width ~720px for body text)
- More white space. Fewer visual elements. The content itself carries the page.
- Timeline on the History page gets more visual presence than on the homepage — larger, with more detail per entry
- Leadership page: if photos unavailable, use strong typographic treatment with name, title, and a short bio. No placeholder avatar circles.
- Organizational Structure: clean hierarchical diagram, not a photo grid

**Research Centers Page (Listing)**
- 4 large cards (not the current small cards) — each card ~50% viewport height
- Each card: image area (top 40%) + content (bottom 60%)
- More visual weight than the homepage preview. These are the institution's core units.

**Research Center Detail Page**
- Page banner with the center name
- Two-column layout: main content (facilities, research areas, capabilities) + sidebar (key facts, location, affiliated facilities)
- The sidebar acts as a quick-reference "fact card" for the center

**Services Page (Listing)**
- NOT a 3x3 icon grid. This was the homepage mistake repeated.
- Instead: a **categorized list** or **editorial layout** where each service gets a horizontal strip: icon + title + 2-3 sentences + key beneficiary sectors
- Services grouped logically: Medical (A) | Industrial & Safety (B, C, D, H) | Scientific & Environmental (E, F, G) | Human Capital (I)
- Each group has a subtle group header

**Service Detail Page**
- Page banner
- Lead paragraph explaining the service in institutional language
- Key metrics in a highlighted block (e.g., production capacity, coverage percentage)
- Beneficiary sectors listed
- Related facilities listed (with links)

**Facilities Page (Listing)**
- Each facility as a horizontal editorial block (similar to the current FacilityBlock but with image integration)
- Alternating layout (image left/right) maintained
- Specifications in a side panel
- More spacious than the current implementation

**Facility Detail Page**
- Page banner with facility photograph
- Full specification table
- Associated center and services
- Historical milestones specific to this facility

**Research & Publications Page**
- Two distinct sections: Research Areas + AJNSA journal
- Research areas presented as an editorial list with descriptions, NOT as a card grid
- AJNSA section: clean bibliographic presentation with ISSN, platform link, and description
- This page should feel the most "academic" of all pages — closer to a university research page than a corporate services page

**Partnerships Page**
- International partnerships: larger blocks for the 3 major partners (IAEA, INVAP, Russia/NIIEFA), with brief descriptions of the relationship
- Local partnerships: simpler list layout
- No partner logos unless officially provided (we don't fabricate institutional logos)

**Contact Page**
- Clean, functional. Two locations (Nasr City headquarters + Inshas complex) with addresses
- Email domains listed
- No form (no backend exists). Contact information only.
- If a map is used, it should be a static, styled embed — not an interactive widget

---

## 6. Typography Direction

### What survives

The current font choices are correct and should be kept:
- **Cairo** (via `next/font/google`) for all headings (h1-h6)
- **Noto Sans Arabic** (via `next/font/google`) for body text

This pairing works because:
- Cairo has the geometric precision and slightly modern character appropriate for institutional headings without being decorative
- Noto Sans Arabic has the readability and neutrality needed for body text in a scientific institution
- Both support the full Arabic character set with proper RTL rendering
- Neither is decorative, trendy, or inappropriate for government use

### What needs refinement

**Heading hierarchy must be more assertive.** The current implementation uses `text-2xl` to `text-4xl` which is adequate but the visual weight doesn't differentiate enough between levels. The refinement:

- **H1 (Page title):** `text-3xl sm:text-4xl lg:text-[2.75rem]`, font-bold, Cairo, primary color. The institution's name and page titles should command attention through size alone — no decorative treatment needed.
- **H2 (Section title):** `text-2xl sm:text-3xl`, font-bold, Cairo, primary color. Always followed by the gold line.
- **H3 (Subsection/card title):** `text-xl sm:text-[1.35rem]`, font-semibold or font-bold, Cairo, foreground color.
- **H4 (Detail heading):** `text-base sm:text-lg`, font-semibold, Cairo, foreground color.
- **Body text:** `text-base` (16px), Noto Sans Arabic, foreground color, `leading-relaxed` (1.625). The current `line-height: 1.85` in globals.css is slightly loose for a modern institutional site — 1.625-1.75 is the sweet spot.

**English text treatment:**
- English names, acronyms, and technical terms should be rendered in a system sans-serif (the browser default, or we could add Inter for English passages)
- English should always be smaller and lighter than the Arabic text it accompanies
- `dir="ltr"` must be maintained for all English passages
- The current approach of showing the English name beneath the Arabic name is correct

**Number treatment:**
- Numbers in Arabic context should use Arabic-Indic numerals (٠١٢٣...) for years and institutional dates, Western numerals (0123...) for technical specifications and measurements
- This is a subtle but important signal: Arabic-Indic = institutional/national context, Western = scientific/technical context

---

## 7. Color Direction

### What survives (mostly)

The current palette is fundamentally correct:

| Token | Hex | Role | Assessment |
|-------|-----|------|------------|
| `--primary` | `#0f3d2e` | Main institutional color | **Keep.** This deep forest green is the single most important visual decision. It reads as Egyptian, governmental, scientific, and permanent. |
| `--gold` | `#c9a227` | Accent, heritage marker | **Keep.** The warm gold is the right partner. |
| `--gold-light` | `#d4b54a` | Lighter gold variant | **Keep.** |
| `--gold-dark` | `#a07d1a` | Darker gold variant | **Keep.** |
| `--background` | `#fafaf8` | Main page background | **Keep.** The warmth prevents clinical coldness. |
| `--foreground` | `#1a1a18` | Main text color | **Keep.** |
| `--section-alt` | `#f5f4f1` | Alternating section background | **Keep.** |
| `--muted-foreground` | `#6b7280` | Secondary text | **Keep.** |
| `--border` | `#e5e2dc` | Borders, dividers | **Keep.** The warm gray is appropriate. |

### What needs adjustment

**Footer dark green:** The current `#0a2a1f` is good — slightly darker than primary, which creates the right depth for the footer. Keep it.

**New tokens needed:**

| Token | Proposed Hex | Role |
|-------|-------------|------|
| `--primary-light` | `#1a5c45` | Lighter green for hover states, secondary green backgrounds |
| `--primary-subtle` | `rgba(15, 61, 46, 0.05)` | Already used as `bg-primary/5` — formalize |
| `--hero-overlay` | `rgba(15, 61, 46, 0.65)` | Standard overlay for photographs on dark backgrounds |
| `--page-banner-bg` | `#0f3d2e` | Same as primary, but formalized as a semantic token |

### Color usage rules

1. **Gold is a line, not a fill.** Gold should primarily appear as: horizontal rules, thin borders, small text accents, and bullet points. It should NEVER be used as a background color for large areas or as a button color.
2. **Primary green is for authority.** Navigation, footer, hero/banner backgrounds, headings, and key UI elements.
3. **White/warm-white is for content.** The reading experience should feel like reading a well-printed government document on quality paper.
4. **Section-alt is for rhythm.** Used to create visual separation between content blocks, NOT as a design motif.
5. **No other colors.** No blue, no red, no gradient. The palette is intentionally limited. This limitation IS the design.

---

## 8. Layout and Spacing Philosophy

### The principle: Institutional spaciousness

Government and scientific institution websites around the world share a common spatial quality: **they are not afraid of empty space.** The CERN website, the IAEA website, the Max Planck Institute pages — they all breathe.

This is not laziness. It is a signal that the institution has enough substance to fill a room without needing to decorate every wall.

### Specific spacing rules

**Section padding:**
- The current `py-16 sm:py-20 lg:py-24` is appropriate for the homepage.
- Interior pages can use slightly less: `py-12 sm:py-16 lg:py-20` — the content itself creates the structure.

**Content max-width:**
- Full sections: `max-w-7xl` (1280px) — appropriate for grids and multi-column layouts
- Prose/reading text: `max-w-3xl` (768px) or `max-w-4xl` (896px) — never wider than ~900px for readable Arabic text
- The current implementation correctly uses `max-w-4xl` for about sections and `max-w-3xl` for timelines

**Section heading bottom margin:**
- Currently `mb-12`. This is good. It creates clear separation between the heading and the content.

**Grid gaps:**
- Cards: `gap-6` (24px) — the current implementation is correct
- Between major content blocks (e.g., between facility entries): `gap-16` (64px) — currently used, correct

### Layout patterns by content type

**Editorial layout (About, Research, Service Details):**
- Single column, centered text, max-width 720-896px
- Generous top and bottom padding
- No sidebars on the homepage (save sidebars for detail pages)

**Directory layout (Centers listing, Facilities listing):**
- Cards or blocks in a 1-2 column grid
- Each item has enough vertical space to be individually readable
- No dense grids — 2 columns maximum on desktop for institutional content

**Reference layout (Quality, Partnerships):**
- Small blocks with clear labeling
- More compact than editorial, more spacious than directory

---

## 9. How Cards Should Be Used

### The current problem

The current prototype uses cards for 3 out of 10 sections (Centers, Services, Quality). The Services section in particular is a 3x3 grid of identical icon-cards that reads as generic.

### The refined card philosophy

**Cards are for directory entries, not for content presentation.**

A card is appropriate when:
- The item is one of several peers (4 centers, 10 facilities)
- The visitor needs to identify an item and navigate to it
- The card serves as a preview of a more detailed page

A card is NOT appropriate when:
- The content is an editorial section (About, Research overview)
- The items don't have individual detail pages (the 9 service categories on the homepage)
- The visual monotony of identical cards would weaken the content (the current service grid)

### Card design refinements

**Center Cards (listing page):**
- Larger than current — give them visual weight
- Include an image area (top 40% of card) even if using a fallback treatment
- The image area with a subtle geometric pattern or institutional photograph
- Content below: center name (Arabic), English name, acronym badge, year, location, 2-line description
- No icon. The image (or fallback) replaces the icon.
- Border: 1px solid border color. No shadow. No hover lift effect.
- Hover: subtle background color shift (to section-alt) — that's it.

**Facility Cards (listing page):**
- Horizontal editorial blocks (the current FacilityBlock approach is actually better than a card grid for facilities)
- Image on one side, content on the other, specifications panel on the side
- This is not really a card — it's an editorial layout. Keep this approach.

**No cards for:**
- Services on the homepage (use 3 editorial blocks as described above)
- Research areas (use an editorial list)
- Quality certifications (use a clean horizontal layout, not circular icon cards)
- Partnerships (use labeled blocks, not cards)

---

## 10. Motion Philosophy

### The principle: Motion should be invisible.

If a visitor notices the animations, the animations are wrong.

The current prototype uses zero animation (Framer Motion is installed but unused). This is actually closer to correct than most institutional website implementations.

### What motion is acceptable

1. **Navigation transitions:** Mobile menu slide-in (Sheet component — already implemented). This is functional, not decorative. Keep.
2. **Link hover states:** Color transitions on text links (`transition-colors duration-200`). Already implemented via Tailwind defaults. Keep.
3. **Gold underline hover:** The current `.border-b border-gold/30 → border-gold` on the hero authority markers. This is good — subtle, institutional, appropriate. Keep.
4. **Scroll behavior:** `scroll-behavior: smooth` in globals.css. Keep — this is a navigation aid, not decoration.

### What motion is NOT acceptable

1. **Scroll-triggered fade-ins/slide-ups:** These are the universal signal of "designed by a web agency." EAEA is not a web agency client.
2. **Counter animations:** "Counting up" statistics are a startup convention. Never.
3. **Parallax effects:** Distracting, performance-impacting, and inappropriate for institutional content.
4. **Page transitions:** No morphing, no fading between routes. Instant navigation is more authoritative.
5. **Hover effects on cards:** No lift, no shadow growth, no scale. A subtle background color change is the maximum.
6. **Loading animations:** The site is static. It loads fast. No spinners, no skeleton screens, no progress bars needed.

### The motion rule

> If removing the motion would make the site function equally well, the motion should be removed.

The only motion that passes this test is: smooth scrolling to sections (already in place) and link hover color transitions (already in place).

---

## 11. Asset Requirements and Image Slots

### Slot inventory

This is a complete list of every image/visual asset the website needs, with priority and fallback strategy.

#### Homepage

| Slot | Location | Priority | Fallback if unavailable |
|------|----------|----------|----------------------|
| Hero background | Hero section | **Critical** | Solid deep green with subtle geometric pattern (Fallback A) |
| Center preview images (×4) | Centers section | High | Geometric pattern with center acronym (Fallback A/B) |
| Service block accents (×3) | Featured services | Medium | Icon-based (current Lucide approach, but only 3 not 9) |
| Facility showcase (×2) | Facilities section | High | Geometric pattern with specs (Fallback A/B) |

#### Interior Pages

| Slot | Location | Priority | Fallback if unavailable |
|------|----------|----------|----------------------|
| Page banner images (×8-10) | Each page's banner | High | Solid deep green (Fallback C) |
| Center detail images (×4) | Center detail pages | Medium | Geometric pattern (Fallback A) |
| Facility detail images (×5-7) | Facility detail pages | High | Geometric pattern with facility name (Fallback A/B) |
| Leadership photos (×3-5) | Leadership page | Low | Typographic treatment with name (Fallback B) |
| Historical timeline images | History page | Low | No images — typographic timeline is sufficient |

#### Total asset count

- **Critical (must have or have strong fallback):** 1
- **High priority:** ~13
- **Medium priority:** ~6
- **Low priority:** ~8-10
- **Total:** ~28-30 image slots

### Asset sourcing strategy

Since this is a design brief, not an implementation plan, the key decision is:

1. **Build every slot with a designed fallback** so the site works immediately without any photography
2. **Design each slot to accept a real photograph** when one becomes available — the fallback is replaced by a simple image swap, no layout changes needed
3. **The slot dimensions and aspect ratios should be specified** in the component implementation so that when real photos arrive, the crop/fit is predetermined

### Image aspect ratio specifications

| Slot type | Aspect ratio | Notes |
|-----------|-------------|-------|
| Hero background | 21:9 (ultra-wide) | `object-cover`, full-bleed |
| Page banner | 16:9 | `object-cover`, full-bleed |
| Center card image | 4:3 | `object-cover`, contained in card |
| Facility detail hero | 16:9 | `object-cover`, full-width below banner |
| Leadership photo | 1:1 | `object-cover`, small size (~120px) |

---

## 12. What from the Current Prototype Should Survive

### Components

| Component | Verdict | Notes |
|-----------|---------|-------|
| `SectionWrapper` | **Keep as-is** | The alternating background pattern is correct. The padding values are correct. |
| `SectionHeading` | **Keep, minor refinement** | The gold line + title + subtitle pattern is the right section opener. Consider slightly reducing subtitle opacity for more hierarchy. |
| `CenterCard` | **Keep, evolve** | The data structure (nameAr, nameEn, abbr, year, location, description) is correct. Needs image area added for listing page. |
| `TimelineItem` | **Keep as-is** | The vertical timeline with gold dot is good. Correct restraint. |
| `FacilityBlock` | **Keep, evolve** | The alternating layout is good. Needs image integration. The specs panel is good. |
| `Footer` | **Keep, update links** | Structure, colors, and gold hover are all good. Links need updating for multi-page. |

### Design Tokens (globals.css)

| Token | Verdict | Notes |
|-------|---------|-------|
| Color palette | **Keep all** | Every color is correct. |
| Font assignments | **Keep** | Cairo headings + Noto Sans Arabic body is the right pairing. |
| `.section-container` | **Keep** | `max-w-7xl` with responsive padding is standard and correct. |
| `.gold-line` | **Keep** | This 16px/0.5rem gold rule is the single most important recurring visual motif. |
| `.nav-link` | **Keep, refine** | Needs to work with `next/link` for multi-page routing. |
| `body { line-height: 1.85 }` | **Adjust to 1.7** | Slightly tighter for a more modern feel while maintaining Arabic readability. |

### Layout (layout.tsx)

| Element | Verdict | Notes |
|---------|---------|-------|
| `lang="ar" dir="rtl"` | **Keep** | Non-negotiable. |
| Font loading (`next/font/google`) | **Keep** | Correct implementation. |
| Metadata (Arabic) | **Keep, expand** | Add page-specific metadata for multi-page. |

---

## 13. What Should Be Replaced

### Components

| Component | Verdict | Reason |
|-----------|---------|--------|
| `ServiceCard` | **Replace** | The icon-card pattern is the weakest visual element. Replace with editorial blocks on the homepage, horizontal strips on the services listing page. The icon approach is appropriate only as a small accent within a larger layout, not as the primary content unit. |
| `Header` | **Rebuild** | Must transition from anchor-based navigation (`#about`, `#services`) to route-based navigation (`/about`, `/services`). Needs dropdown menus for sub-pages (About → Identity, History, Leadership, Structure). The mobile Sheet implementation can be reused. The logo treatment ("E" in a box) is a placeholder — ideally replaced with the actual EAEA logo/emblem when available. |

### Pages/Sections

| Section | Verdict | Reason |
|---------|---------|--------|
| `HeroSection` | **Redesign** | Current hero is text-only with a gradient overlay. Needs photograph integration (or designed fallback) and more compositional presence. The authority markers (hover-underlined spans) are good and should be preserved within the new design. |
| `AboutSection` | **Relocate** | Move to the About page. On the homepage, replace with a tighter institutional overview (2-3 sentences). |
| `CentersSection` | **Redesign** | The 2×2 card grid is adequate as a preview but the cards need more visual weight and image integration. |
| `ServicesSection` | **Redesign** | The 3×3 icon-card grid must be replaced. See Section 4 for the 3-block editorial approach. |
| `FacilitiesSection` | **Reduce** | Show only 2 flagship facilities (ETRR-2, RPF) on the homepage. Move full listing to the Facilities page. |
| `ResearchSection` | **Simplify** | Too much content for a homepage section. Reduce to AJNSA mention + 1-2 sentence research summary. |
| `QualitySection` | **Redesign** | The 3 circular-icon blocks are visually weak. Replace with a cleaner horizontal strip or a single well-composed block. |
| `PartnershipsSection` | **Relocate** | This is an interior page, not homepage content. A brief mention or link is sufficient on the homepage. |
| `HistorySection` | **Relocate** | Full timeline belongs on the History page. A single "Since 1955" mention on the homepage is sufficient. |
| `ContactSection` | **Relocate** | Contact information belongs on the Contact page only. Remove from homepage. |

---

## 14. Implementation Implications

### What this brief means for the build

**1. Image system must be built first.**
Before writing page content, implement the image slot system:
- Create an `InstitutionalImage` component that accepts `src`, `alt`, `fallback`, `aspectRatio`, and `overlay` props
- The component renders the image if provided, or the designed fallback if not
- Fallbacks are rendered as styled `<div>` elements with geometric patterns or typographic content
- This component is used in every image slot across the site
- All image slots are pre-defined with aspect ratios and fallback types

**2. Page banner component.**
Create a `PageBanner` component used by every interior page:
- Full-width, 200-240px height
- Background: image with dark green overlay, or solid dark green with subtle pattern
- Title + English subtitle + gold rule
- Breadcrumb below

**3. Multi-page navigation.**
The Header must be rebuilt for route-based navigation:
- Top-level items: الرئيسية, عن الهيئة (dropdown), المراكز البحثية, الخدمات, المنشآت, البحث والنشر, الشراكات, التواصل
- Dropdown for "عن الهيئة": النبذة والتاريخ, القيادة, الهيكل التنظيمي
- The mobile Sheet menu should mirror this structure with accordion sub-menus

**4. Content restructuring.**
The homepage must be dramatically simplified. Content currently on the homepage must be redistributed:
- About → About page
- Full timeline → History page
- Full partnerships → Partnerships page
- Full services (9) → Services page
- Full facilities (5) → Facilities page
- Full research → Research & Publications page
- Contact → Contact page

**5. New page templates needed.**
- **PageBanner** — shared component for all interior pages
- **EditorialPage** — template for About, History, Research (single-column, reading-focused)
- **DirectoryPage** — template for Centers listing, Services listing, Facilities listing
- **DetailPage** — template for Center detail, Service detail, Facility detail

**6. Fallback visuals are not afterthoughts.**
They must be designed and implemented with the same care as the real-image layouts. The site should look complete and intentional even without a single photograph. When photographs are added later, they enhance the experience — they don't fix a broken one.

**7. No new dependencies.**
This visual direction requires no additional libraries:
- No image optimization library beyond Next.js built-in `<Image>`
- No animation library (Framer Motion stays uninstalled)
- No icon library beyond Lucide (used sparingly)
- No chart/visualization library
- The sophistication comes from CSS, composition, typography, and spacing

### Build order implications

1. **Design system update** — new tokens, spacing refinements, typography adjustments
2. **InstitutionalImage component** — the image/fallback system
3. **PageBanner component** — interior page header
4. **Header rebuild** — multi-page navigation with dropdowns
5. **Homepage redesign** — following the new structure in Section 4
6. **Interior page templates** — Editorial, Directory, Detail
7. **Interior pages** — populated with KB content
8. **Footer update** — multi-page links

---

*End of Visual & Art Direction Brief.*
