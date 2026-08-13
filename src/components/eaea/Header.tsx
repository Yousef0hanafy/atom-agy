"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { mainNavigation } from "@/data/navigation";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);

  return (
    <header className="fixed top-0 right-0 left-0 z-50 bg-primary text-white">
      {/* State affiliation strip — standard on Egyptian government portals */}
      <div className="border-b border-white/[0.08]">
        <div className="section-container flex items-center justify-end py-1">
          <p className="text-[0.625rem] font-medium text-white/35" dir="ltr">
            Arab Republic of Egypt — Ministry of Electricity and Renewable Energy
          </p>
        </div>
      </div>

      {/* Gold accent line */}
      <div className="h-0.5 bg-gold" aria-hidden="true" />

      {/* Main header bar */}
      <div className="section-container flex h-[3.25rem] items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-9 w-9 shrink-0 overflow-hidden">
            <Image
              src="/eaea-logo.png"
              alt="شعار هيئة الطاقة الذرية"
              width={36}
              height={36}
              className="h-full w-full object-contain"
            />
          </div>
          <div className="hidden sm:block">
            <p className="text-[0.8125rem] font-bold leading-tight">
              هيئة الطاقة الذرية
            </p>
            <p className="institutional-subtitle text-white/40 leading-tight" dir="ltr">
              Egyptian Atomic Energy Authority
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-0 lg:flex" aria-label="التنقل الرئيسي">
          {mainNavigation.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            const hasChildren = item.children && item.children.length > 0;

            if (hasChildren) {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(item.href)}
                  onMouseLeave={() => setDropdownOpen(null)}
                  onFocus={() => setDropdownOpen(item.href)}
                  onBlur={() => setDropdownOpen(null)}
                >
                  <button
                    className={`nav-link flex items-center gap-1 ${
                      isActive ? "text-white" : ""
                    }`}
                    aria-expanded={dropdownOpen === item.href}
                    aria-haspopup="true"
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-3 w-3 transition-transform ${
                        dropdownOpen === item.href ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {dropdownOpen === item.href && (
                    <div className="absolute top-full right-0 pt-0.5">
                      <div className="min-w-[200px] border border-white/10 bg-white py-0.5 shadow-lg">
                        {item.children!.map((child) => {
                          const childActive = pathname === child.href;
                          return (
                            <Link
                              key={child.href}
                              href={child.href}
                              className={`block px-4 py-2 text-[0.8125rem] transition-colors ${
                                childActive
                                  ? "font-semibold text-primary bg-primary/[0.04]"
                                  : "text-foreground/80 hover:bg-muted hover:text-foreground"
                              }`}
                            >
                              {child.label}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${isActive ? "text-white" : ""}`} aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Navigation */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <button
              className="flex h-10 w-10 items-center justify-center text-white/80 hover:text-white"
              aria-label="فتح القائمة"
            >
              <Menu className="h-5 w-5" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72 overflow-y-auto bg-white p-0">
            <SheetTitle className="sr-only">القائمة الرئيسية</SheetTitle>
            {/* Mobile: state affiliation */}
            <div className="border-b border-border px-4 py-2">
              <p className="text-[0.625rem] text-muted-foreground">
                تابعة لوزارة الكهرباء والطاقة المتجددة — جمهورية مصر العربية
              </p>
            </div>
            <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
              <div className="relative h-8 w-8 shrink-0 overflow-hidden">
                <Image
                  src="/eaea-logo.png"
                alt="شعار هيئة الطاقة الذرية"
                  width={32}
                  height={32}
                  className="h-full w-full object-contain"
                />
              </div>
              <p className="text-[0.8125rem] font-bold text-primary leading-tight">
                هيئة الطاقة الذرية
              </p>
              <button
                onClick={() => setOpen(false)}
                className="mr-auto flex h-8 w-8 items-center justify-center text-muted-foreground hover:text-foreground"
                aria-label="إغلاق القائمة"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="p-3" aria-label="القائمة الجانبية">
              <ul className="space-y-0">
                {mainNavigation.map((item) => {
                  const isActive =
                    item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                  const hasChildren = item.children && item.children.length > 0;

                  if (hasChildren) {
                    return (
                      <li key={item.href}>
                        <p className="px-3 py-2.5 text-[0.8125rem] font-bold text-primary">
                          {item.label}
                        </p>
                        <ul className="border-r border-border pr-3 mr-3">
                          {item.children!.map((child) => {
                            const childActive = pathname === child.href;
                            return (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  onClick={() => setOpen(false)}
                                  className={`block px-3 py-2 text-[0.8125rem] transition-colors ${
                                    childActive
                                      ? "font-semibold text-primary bg-primary/[0.04]"
                                      : "text-foreground/70 hover:text-foreground"
                                  }`}
                                >
                                  {child.label}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </li>
                    );
                  }

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={`block px-3 py-2.5 text-[0.8125rem] transition-colors ${
                          isActive
                            ? "font-semibold text-primary bg-primary/[0.04]"
                            : "text-foreground/70 hover:text-foreground"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
      {/* Bottom border to separate from content */}
      <div className="h-px bg-white/10" aria-hidden="true" />
    </header>
  );
}
