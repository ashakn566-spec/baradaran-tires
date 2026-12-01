"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useInquiry } from "@/components/inquiry";
import { loadLimit, speedLimit, type Product } from "@/data/catalog";
import { digits, toman } from "@/lib/format";

export function ProductView({ product }: { product: Product }) {
  const { add, lines } = useInquiry();
  const [sizeId, setSizeId] = useState(product.sizes[0].id);
  const [qty, setQty] = useState(4);
  const [added, setAdded] = useState(false);
  const size = useMemo(
    () => product.sizes.find((item) => item.id === sizeId) ?? product.sizes[0],
    [product.sizes, sizeId],
  );
  const saved = lines.some((line) => line.slug === product.slug && line.sizeId === size.id);

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <p className="font-display text-xs tracking-[0.2em] text-brass-deep">{product.brandEn}</p>
        <h1 className="mt-3 font-display text-5xl italic leading-none md:text-6xl">{product.nameEn}</h1>
        <p className="mt-3 text-lg">
          {product.brand} · {product.name}
        </p>
        <p className="mt-5 max-w-xl text-sm leading-8 text-muted">{product.description}</p>

        <dl className="mt-8 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
          {[
            ["فصل", product.season],
            ["آج", product.pattern],
            ["ساخت", product.origin],
            ["ساختار", "رادیال تیوبلس"],
          ].map(([label, value]) => (
            <div key={label} className="bg-cream px-4 py-3">
              <dt className="text-[11px] text-muted">{label}</dt>
              <dd className="mt-1 text-sm">{value}</dd>
            </div>
          ))}
        </dl>

        <h2 className="mt-10 text-sm font-medium">خودروهای رایج این گل</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {product.fitment.map((car) => (
            <li key={car} className="border border-line px-3 py-1 text-sm">
              {car}
            </li>
          ))}
        </ul>

        <h2 className="mt-10 text-sm font-medium">نکته نصب</h2>
        <ul className="mt-3 grid gap-2 text-sm leading-7 text-muted">
          {product.notes.map((note) => (
            <li key={note} className="border-s border-brass ps-3">
              {note}
            </li>
          ))}
        </ul>
      </div>

      <aside className="h-fit border border-line bg-cream p-5 lg:sticky lg:top-28">
        <p className="text-sm">انتخاب سایز</p>
        <div className="mt-3 grid gap-2">
          {product.sizes.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => {
                setSizeId(option.id);
                setAdded(false);
              }}
              className={`flex items-center justify-between border px-3 py-3 text-sm ${
                option.id === size.id ? "border-ink bg-paper" : "border-line"
              }`}
            >
              <span dir="ltr">{option.label}</span>
              <span className="text-muted">
                {option.load}
                {option.speed}
                {option.xl ? " XL" : ""} · {option.availability}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2 text-center">
          {[
            [size.fuel, "مصرف سوخت"],
            [size.wet, "چسبندگی خیس"],
            [digits(size.noise), "دسی‌بل"],
          ].map(([value, label]) => (
            <div key={label} className="border border-line px-2 py-3">
              <p className="font-display text-3xl italic">{value}</p>
              <p className="mt-1 text-[11px] text-muted">{label}</p>
            </div>
          ))}
        </div>

        <dl className="mt-5 grid gap-2 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">شاخص بار</dt>
            <dd>
              {digits(size.load)} · حدود {digits(loadLimit(size.load))} کیلوگرم
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">شاخص سرعت</dt>
            <dd>
              {size.speed} · تا {speedLimit(size.speed)} کیلومتر
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">قیمت هر حلقه</dt>
            <dd>{toman(size.price)}</dd>
          </div>
        </dl>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-sm">تعداد حلقه</span>
          <div className="flex items-center border border-line">
            <button type="button" className="px-3 py-2" onClick={() => setQty((value) => Math.max(1, value - 1))} aria-label="کم کردن">
              −
            </button>
            <span className="min-w-8 text-center text-sm">{digits(qty)}</span>
            <button type="button" className="px-3 py-2" onClick={() => setQty((value) => Math.min(8, value + 1))} aria-label="زیاد کردن">
              +
            </button>
          </div>
        </div>

        <p className="mt-4 text-sm">
          جمع این ردیف: <span className="font-medium">{toman(size.price * qty)}</span>
        </p>

        <button
          type="button"
          className="mt-5 w-full bg-ink px-4 py-3 text-sm text-cream"
          onClick={() => {
            add({ slug: product.slug, sizeId: size.id, qty });
            setAdded(true);
          }}
        >
          افزودن به برگه استعلام
        </button>
        {added || saved ? (
          <Link href="/inquiry" className="mt-3 block text-center text-sm text-brass-deep">
            برگه استعلام را ببینید
          </Link>
        ) : null}
        <p className="mt-4 text-[12px] leading-6 text-muted">
          قیمت کاتالوگ آذر ۱۴۰۵ است و پیش از صدور فاکتور، موجودی و قیمت روز اعلام می‌شود.
        </p>
      </aside>
    </div>
  );
}
