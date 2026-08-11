import Link from 'next/link';
import Image from 'next/image';
import { footerLinks } from '@/data/navigation';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#0a2a1f]">
      {/* Top section — 3 columns on desktop, compact on mobile */}
      <div className="section-container py-8 lg:py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
          {/* Identity */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="relative h-8 w-8 shrink-0 overflow-hidden">
                <Image
                  src="/eaea-logo.png"
                  alt=""
                  width={32}
                  height={32}
                  className="h-full w-full object-contain brightness-0 invert"
                />
              </div>
              <div>
                <p className="text-[0.8125rem] font-bold leading-tight text-white">
                  هيئة الطاقة الذرية المصرية
                </p>
                <p className="text-[0.625rem] text-white/35 leading-tight" dir="ltr">
                  Egyptian Atomic Energy Authority
                </p>
              </div>
            </div>
            <p className="mt-3 text-[0.75rem] leading-relaxed text-white/40 max-w-xs">
              الهيئة المصرية الرائدة في البحث والتطوير في التطبيقات السلمية للطاقة الذرية منذ ١٩٥٥.
            </p>
          </div>

          {/* About Links */}
          <div>
            <h4 className="mb-3 text-[0.6875rem] font-semibold uppercase tracking-wider text-white/50">
              عن الهيئة
            </h4>
            <ul className="space-y-2">
              {footerLinks.about.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[0.75rem] text-white/40 transition-colors hover:text-white/70"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Units Links + Contact combined */}
          <div>
            <h4 className="mb-3 text-[0.6875rem] font-semibold uppercase tracking-wider text-white/50">
              الوحدات والخدمات
            </h4>
            <ul className="space-y-2">
              {footerLinks.units.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[0.75rem] text-white/40 transition-colors hover:text-white/70"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/partnerships"
                  className="text-[0.75rem] text-white/40 transition-colors hover:text-white/70"
                >
                  التعاون الدولي
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact — compact */}
          <div className="sm:col-span-2 lg:col-span-auto">
            <h4 className="mb-3 text-[0.6875rem] font-semibold uppercase tracking-wider text-white/50">
              التواصل
            </h4>
            <div className="space-y-1.5 text-[0.75rem] text-white/40">
              <p>٣ شارع أحمد الزمر، مدينة نصر، القاهرة</p>
              <p dir="ltr" className="text-right">info@eaea.org.eg</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.06]">
        <div className="section-container flex items-center justify-between py-4">
          <p className="text-[0.6875rem] text-white/25">
            © {new Date().getFullYear()} هيئة الطاقة الذرية المصرية — جميع الحقوق محفوظة
          </p>
          <p className="text-[0.625rem] text-white/20" dir="ltr">
            eaea.org.eg
          </p>
        </div>
      </div>
    </footer>
  );
}
