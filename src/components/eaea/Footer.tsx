export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0a2a1f] py-12">
      <div className="section-container">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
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
          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">التواصل</h4>
            <ul className="space-y-2.5 text-sm text-white/50">
              <li>٣ شارع أحمد الزمر، مدينة نصر، القاهرة</li>
              <li dir="ltr" className="text-right">www.eaea.org.eg</li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">روابط سريعة</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#about" className="text-white/50 transition-colors hover:text-gold-light">
                  نبذة عن الهيئة
                </a>
              </li>
              <li>
                <a href="#services" className="text-white/50 transition-colors hover:text-gold-light">
                  الخدمات
                </a>
              </li>
              <li>
                <a href="#research" className="text-white/50 transition-colors hover:text-gold-light">
                  البحث العلمي
                </a>
              </li>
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
