import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
      <p className="text-[0.75rem] font-semibold text-gold" dir="ltr">404</p>
      <h1 className="mt-2 text-xl font-bold text-primary">الصفحة غير موجودة</h1>
      <p className="mt-2 text-[0.875rem] text-muted-foreground text-center max-w-md">
        عذرًا، الصفحة التي تبحث عنها غير متوفرة أو تم نقلها.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center text-[0.8125rem] font-medium text-primary"
      >
        العودة إلى الرئيسية
      </Link>
    </div>
  );
}
