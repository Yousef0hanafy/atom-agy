"use client";

import { useState } from "react";
import Link from "next/link";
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
      <div className="section-container flex h-16 items-center justify-between sm:h-18">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded bg-white/10">
            <span className="text-lg font-bold text-white" dir="ltr">E</span>
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-bold leading-tight">هيئة الطاقة الذرية</p>
            <p className="text-xs text-white/60" dir="ltr">Egyptian Atomic Energy Authority</p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="التنقل الرئيسي">
          {mainNavigation.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);
            const hasChildren = item.children && item.children.length > 0;

            if (hasChildren) {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(item.href)}
                  onMouseLeave={() => setDropdownOpen(null)}
                >
                  <button
                    className={`nav-link flex items-center gap-1 rounded-md px-3 py-2 ${
                      isActive ? 'text-white' : ''
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        dropdownOpen === item.href ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {dropdownOpen === item.href && (
                    <div className="absolute top-full right-0 pt-2">
                      <div className="min-w-[200px] rounded-md border border-white/10 bg-white py-1 shadow-lg">
                        {item.children!.map((child) => {
                          const childActive = pathname === child.href;
                          return (
                            <Link
                              key={child.href}
                              href={child.href}
                              className={`block px-4 py-2.5 text-sm transition-colors ${
                                childActive
                                  ? 'bg-primary/5 font-semibold text-primary'
                                  : 'text-foreground hover:bg-muted'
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
                className={`nav-link rounded-md px-3 py-2 ${isActive ? 'text-white' : ''}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Navigation */}
        <Sheet open={open} onOpenChange={setOpen} dir="rtl">
          <SheetTrigger asChild className="lg:hidden">
            <button
              className="flex h-10 w-10 items-center justify-center rounded-md text-white hover:bg-white/10"
              aria-label="فتح القائمة"
            >
              <Menu className="h-5 w-5" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72 overflow-y-auto bg-white p-0">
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
              <ul className="space-y-0.5">
                {mainNavigation.map((item) => {
                  const isActive =
                    item.href === '/'
                      ? pathname === '/'
                      : pathname.startsWith(item.href);
                  const hasChildren = item.children && item.children.length > 0;

                  if (hasChildren) {
                    return (
                      <li key={item.href}>
                        <p className={`px-3 py-2.5 text-sm font-semibold text-primary`}>
                          {item.label}
                        </p>
                        <ul className="mr-4 space-y-0.5 border-r border-border pr-3">
                          {item.children!.map((child) => {
                            const childActive = pathname === child.href;
                            return (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  onClick={() => setOpen(false)}
                                  className={`block rounded-md px-3 py-2 text-sm transition-colors ${
                                    childActive
                                      ? 'bg-primary/5 font-semibold text-primary'
                                      : 'text-foreground hover:bg-muted'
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
                        className={`block rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-primary/5 font-semibold text-primary'
                            : 'text-foreground hover:bg-muted'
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
    </header>
  );
}
