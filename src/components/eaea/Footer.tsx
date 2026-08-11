import Link from "next/link";
import { footerLinks } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0a2a1f] pt-12 pb-8">
      <div className="section-container">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Identity */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded bg-white/10">
                <span className="text-lg font-bold text-white" dir="ltr">E</span>
              </div>
              <div>
                <p className="text-sm font-bold leading-tight text-white">هيئة الطاقة الذرية المصرية</p>
                <p className="text-xs text-white/40" dir="ltr">Egyptian Atomic Energy Authority</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/50">
              الريادة في مجالات البحث والتطوير الوطني في التطبيقات السلمية للطاقة الذرية منذ 1955.
            </p>
          </div>

          {/* About Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">عن الهيئة</h4>
            <ul className="space-y-2.5 text-sm">
              {footerLinks.about.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/50 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Units Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">الوحدات والخدمات</h4>
            <ul className="space-y-2.5 text-sm">
              {footerLinks.units.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/50 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/partnerships"
                  className="text-white/50 transition-colors hover:text-gold-light"
                >
                  التعاون الدولي
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">التواصل</h4>
            <ul className="space-y-2.5 text-sm text-white/50">
              <li>٣ شارع أحمد الزمر</li>
              <li>مدينة نصر، القاهرة</li>
              <li dir="ltr" className="text-right">info@eaea.org.eg</li>
              <li dir="ltr" className="text-right">www.eaea.org.eg</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="text-center text-xs text-white/30">
            © {new Date().getFullYear()} هيئة الطاقة الذرية المصرية — جميع الحقوق محفوظة
          </p>
        </div>
      </div>
    </footer>
  );
}
