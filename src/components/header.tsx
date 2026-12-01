"use client";

import Link from "next/link";
import { useState } from "react";
import { Mark } from "@/components/mark";
import { useInquiry } from "@/components/inquiry";
import { digits } from "@/lib/format";

const links = [
  { href: "/products", label: "کاتالوگ" },
  { href: "/services", label: "خدمات" },
  { href: "/about", label: "فروشگاه" },
  { href: "/contact", label: "تماس" },
];

export function Header() {
  const { count } = useInquiry();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur-md">
      <div className="bg-night text-cream">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2 text-[11px] tracking-wide md:px-8">
          <p>نصب در شعبه تهران و کرج · فاکتور رسمی · کنترل تاریخ تولید</p>
          <p dir="ltr" className="font-display text-[13px] tracking-[0.14em]">
            021 9100 1368
          </p>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Mark className="h-10 w-10 text-ink" />
          <span>
            <span className="block text-[15px] font-medium leading-none">لاستیک برادران</span>
            <span className="mt-1 block font-display text-[11px] tracking-[0.22em] text-brass-deep">
              TEHRAN · 1368
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-ink md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-brass-deep">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/inquiry"
            className="hidden border border-ink px-4 py-2 text-sm transition hover:bg-ink hover:text-cream sm:inline-flex"
          >
            استعلام
            <span className="ms-2 text-brass">{digits(count)}</span>
          </Link>
          <button
            type="button"
            className="border border-line px-3 py-2 text-sm md:hidden"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "بستن" : "فهرست"}
          </button>
        </div>
      </div>
      {open ? (
        <nav className="border-t border-line px-5 py-4 md:hidden">
          <ul className="grid gap-3 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/inquiry" onClick={() => setOpen(false)}>
                برگه استعلام ({digits(count)})
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
