# Task 12: Partnerships Page

Agent: standalone-pages-builder

## What was done
- Created `src/data/partners.ts` as a re-export from `src/data/partnerships.ts`
- Built `src/app/partnerships/page.tsx` with:
  - SEO metadata: title='التعاون الدولي والمحلي'
  - PageBanner with Arabic/English titles and breadcrumb
  - Section 1 (bg-background): International partners editorial list (max-w-4xl mx-auto), 4 partners, each as labeled block with nameAr, nameEn, country badge, description, gold-dot project list, separated by border-b
  - Section 2 (bg-section-alt): Local partners in 2-col grid (sm:grid-cols-2), same editorial style, 6 partners

## Files created/modified
- `src/data/partners.ts` (new)
- `src/app/partnerships/page.tsx` (new)
- `worklog.md` (appended task 12)

## Verification
- `bun run lint` — zero errors
