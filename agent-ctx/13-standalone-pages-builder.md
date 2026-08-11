# Task 13: Contact Page

Agent: standalone-pages-builder

## What was done
- Built `src/app/contact/page.tsx` with:
  - SEO metadata: title='التواصل'
  - PageBanner with Arabic/English titles and breadcrumb
  - Section 1 (bg-background) 'المقر الرئيسي': 4 info blocks in sm:grid-cols-2 (max-w-3xl mx-auto), each with lucide-react icon in bg-primary/5 rounded-lg h-10 w-10 + h3 + address text
    1. MapPin — المقر الرئيسي
    2. Mail — البريد الإلكتروني (info@eaea.org.eg dir=ltr, general/scientific email notes)
    3. Globe — البوابة الإلكترونية (www.eaea.org.eg dir=ltr, plain text)
    4. FlaskConical — المجمع النووي (أنشاص)
  - Section 2 (bg-section-alt) 'منافذ الفحص الإشعاعي': clean text paragraph listing 6 outlets
  - NO form — information-only page

## Files created/modified
- `src/app/contact/page.tsx` (new)
- `worklog.md` (appended task 13)

## Verification
- `bun run lint` — zero errors
