# Implementation Decision Brief — EAEA Website

## 1. What I Agree With

- Arabic-first RTL from the ground up — not a flipped LTR site
- Government/institutional character: authority, permanence, scientific credibility
- Static content, no CMS, no database — this is a curated institutional presence, not an application
- Single `/` route with section-based navigation (platform constraint, also appropriate for institutional sites)
- Restraint over flashiness — sophistication through typography, spacing, hierarchy, composition
- Factual integrity as the highest priority — no fabrication, no exposing internal research artifacts
- Simple architecture: static content, minimal JS, CSS-based interactions
- Must feel like a serious national scientific institution, not a startup, not a generic portal

## 2. What I Would Change

**Planning document was not provided** (placeholder only). I'm working from the knowledge base and the user's detailed requirements. Key decisions:

- **Single page, not multi-page**: Platform only exposes `/`. A well-composed single-page institutional site is appropriate. Sections with smooth-scroll navigation.
- **No dark mode**: Government institutional sites don't need theme toggling. One refined light theme.
- **No search**: With ~10 sections of curated content, search is unnecessary overhead.
- **No animation libraries**: Framer Motion is installed but I'll use CSS transitions only. No page transitions, no scroll-triggered animations. The content should command attention, not the effects.
- **Minimal shadcn/ui usage**: The default New York style is Western/startup-oriented. I'll use the primitive components (Button, Separator, Sheet for mobile nav) but override the entire visual system.
- **No cards for everything**: Not every section needs cards. Editorial layouts (text + heading + supporting detail) are more appropriate for institutional content.
- **No statistics as a design feature**: The user explicitly warned against "oversized statistics." Numbers appear within prose, not as giant hero stats.
- **No nuclear/atomic decorative elements**: No atom icons, no glowing effects, no radiation symbols.
- **ETRR-1 handled carefully**: It's in extended shutdown — I'll reference it briefly in history only, not as an active facility. No capacity dispute (Conflict #4) exposed publicly.
- **FMPP excluded from public site**: Fuel production is an internal capability, not a public service. Not appropriate for external communication.
- **NCNSRC described simply**: As a research center for nuclear safety — no mention of lost regulatory powers (internal knowledge).
- **ENRRA/NMA/NPPA excluded**: These are separate entities. Brief mention in partnerships or not at all — they have their own institutional presence.

## 3. Final Information Architecture

```
[Sticky Navigation]
    Logo | نبذة | المراكز | الخدمات | المنشآت | البحث | الجودة | التعاون | التاريخ | التواصل

[Hero]
    هيئة الطاقة الذرية المصرية
    Mandate statement + authority markers

[About — نبذة عن الهيئة]
    Identity, legal status, ministry affiliation

[Research Centers — المراكز البحثية]
    NRC, NCRRT, HLWMC, NCNSRC — 4 cards

[Services — الخدمات]
    9 curated categories with icons

[Facilities — المنشآت الرئيسية]
    ETRR-2, RPF, Cyclotron, Mega Gamma-1, Alexandria irradiator

[Research — البحث العلمي]
    Research areas + AJNSA journal

[Quality — الجودة والاعتمادات]
    ISO certifications, IAEA network

[Partnerships — التعاون الدولي]
    IAEA, INVAP, Russia, AAEA, universities

[History — المسيرة التاريخية]
    Key milestone dates

[Contact — التواصل]
    Address, domain, placeholder contact

[Footer]
```

## 4. Visual Direction

- **Primary**: Deep forest green (#0f3d2e) — Egyptian, institutional
- **Accent**: Warm gold (#b8860b) — Heritage, prestige
- **Background**: Warm white (#fafaf8)
- **Fonts**: Cairo (headings) + Noto Sans Arabic (body)
- **No gradients, no shadows, no glassmorphism, no atomic symbols**
- **Composition + typography + spacing = the design**

## 5. Technical Architecture

- Next.js 16, single `/` route, static content
- Tailwind CSS 4, custom design tokens
- 7 simple components, no abstraction layers
- No database, CMS, API, or state management
- Client JS only for mobile nav

## 6. Component System

SectionWrapper, SectionHeading, ServiceCard, CenterCard, TimelineItem, MobileNav, FacilityBlock

## 7. Implementation Order

Design system → Layout → Hero → About → Centers → Services → Facilities → Research → Quality → Partnerships → History → Contact → Footer → Verify

## 8. Blocking Decisions

**None.** All decisions resolved from the KB. Contact phone/email unavailable — will use clear placeholders. No images — CSS-based visual design.
