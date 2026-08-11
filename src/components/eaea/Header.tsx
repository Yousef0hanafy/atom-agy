"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";

const navItems = [
  { label: "نبذة", href: "#about" },
  { label: "المراكز", href: "#centers" },
  { label: "الخدمات", href: "#services" },
  { label: "المنشآت", href: "#facilities" },
  { label: "البحث", href: "#research" },
  { label: "الجودة", href: "#quality" },
  { label: "التعاون", href: "#partnerships" },
  { label: "التاريخ", href: "#history" },
  { label: "التواصل", href: "#contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 right-0 left-0 z-50 bg-primary text-white">
      <div className="section-container flex h-16 items-center justify-between sm:h-18">
        <a href="#" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded bg-white/10">
            <span className="text-lg font-bold text-white" dir="ltr">E</span>
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-bold leading-tight">هيئة الطاقة الذرية</p>
            <p className="text-xs text-white/60" dir="ltr">Egyptian Atomic Energy Authority</p>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="التنقل الرئيسي">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link rounded-md px-3 py-2"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <Sheet open={open} onOpenChange={setOpen} dir="rtl">
          <SheetTrigger asChild className="lg:hidden">
            <button
              className="flex h-10 w-10 items-center justify-center rounded-md text-white hover:bg-white/10"
              aria-label="فتح القائمة"
            >
              <Menu className="h-5 w-5" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72 bg-white p-0">
            <SheetTitle className="sr-only">القائمة الرئيسية</SheetTitle>
            <div className="flex items-center justify-between border-b border-border px-4 py-4">
              <p className="text-sm font-bold text-primary">هيئة الطاقة الذرية</p>
              <button
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-muted"
                aria-label="إغلاق القائمة"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="p-4" aria-label="القائمة الجانبية">
              <ul className="space-y-1">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
