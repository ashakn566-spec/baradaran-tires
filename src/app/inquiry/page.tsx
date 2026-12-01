"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useInquiry } from "@/components/inquiry";
import { getProduct } from "@/data/catalog";
import { digits, toman } from "@/lib/format";

export default function InquiryPage() {
  const { lines, setQty, remove, clear } = useInquiry();
  const [sent, setSent] = useState(false);

  const rows = useMemo(
    () =>
      lines
        .map((line) => {
          const product = getProduct(line.slug);
          const size = product?.sizes.find((item) => item.id === line.sizeId);
          if (!product || !size) return null;
          return { line, product, size, total: size.price * line.qty };
        })
        .filter((row) => row !== null),
    [lines],
  );

  const grand = rows.reduce((sum, row) => sum + row.total, 0);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
      <p className="font-display text-xs tracking-[0.18em] text-brass-deep">QUOTATION</p>
      <div className="mt-2 flex items-end justify-between gap-4">
        <h1 className="text-3xl font-medium">برگه استعلام</h1>
        <button type="button" className="no-print border border-line px-3 py-2 text-sm" onClick={() => window.print()}>
          چاپ
        </button>
      </div>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
        این برگه پیش‌فاکتور نمونه است. جمع زیر بر اساس قیمت کاتالوگ محاسبه شده و با تأیید تلفنی قطعی می‌شود.
      </p>

      {rows.length === 0 ? (
        <div className="mt-10 border border-line bg-cream px-5 py-12 text-sm">
          هنوز حلقه‌ای انتخاب نشده.
          <Link href="/products" className="ms-2 text-brass-deep">
            بازگشت به کاتالوگ
          </Link>
        </div>
      ) : (
        <>
          <div className="mt-8 overflow-x-auto border border-line">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="bg-night text-cream">
                <tr>
                  <th className="px-4 py-3 text-start font-medium">کالا</th>
                  <th className="px-4 py-3 text-start font-medium">سایز</th>
                  <th className="px-4 py-3 text-start font-medium">تعداد</th>
                  <th className="px-4 py-3 text-start font-medium">فی</th>
                  <th className="px-4 py-3 text-start font-medium">جمع</th>
                  <th className="no-print px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={`${row.product.slug}-${row.size.id}`} className="border-t border-line bg-cream">
                    <td className="px-4 py-4">
                      <p>{row.product.brand}</p>
                      <p className="font-display text-xl italic">{row.product.nameEn}</p>
                    </td>
                    <td dir="ltr" className="px-4 py-4 text-start">
                      {row.size.label}
                    </td>
                    <td className="px-4 py-4">
                      <input
                        type="number"
                        min={1}
                        max={8}
                        value={row.line.qty}
                        onChange={(event) =>
                          setQty(row.product.slug, row.size.id, Number(event.target.value))
                        }
                        className="w-16 border border-line bg-paper px-2 py-1"
                      />
                    </td>
                    <td className="px-4 py-4">{toman(row.size.price)}</td>
                    <td className="px-4 py-4">{toman(row.total)}</td>
                    <td className="no-print px-4 py-4">
                      <button
                        type="button"
                        className="text-muted"
                        onClick={() => remove(row.product.slug, row.size.id)}
                      >
                        حذف
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 flex flex-col items-start justify-between gap-4 border border-line bg-paper px-5 py-4 sm:flex-row sm:items-center">
            <p className="text-sm">
              جمع کاتالوگ · {digits(rows.reduce((sum, row) => sum + row.line.qty, 0))} حلقه
            </p>
            <p className="text-lg">{toman(grand)}</p>
          </div>

          {sent ? (
            <p className="mt-6 border border-line bg-cream px-5 py-6 text-sm leading-7">
              درخواست نمونه ثبت شد. در این نسخه پیامی فرستاده نمی‌شود؛ برگه برای ارائه رزومه روی همین دستگاه می‌ماند.
            </p>
          ) : (
            <form
              className="no-print mt-6 grid gap-4 border border-line bg-cream p-5 md:grid-cols-2"
              onSubmit={(event) => {
                event.preventDefault();
                setSent(true);
                clear();
              }}
            >
              <label className="grid gap-1 text-sm">
                نام
                <input required className="border border-line bg-paper px-3 py-2" />
              </label>
              <label className="grid gap-1 text-sm">
                تلفن
                <input required dir="ltr" className="border border-line bg-paper px-3 py-2 text-start" />
              </label>
              <div className="md:col-span-2">
                <button type="submit" className="bg-ink px-5 py-3 text-sm text-cream">
                  ثبت درخواست استعلام
                </button>
              </div>
            </form>
          )}
        </>
      )}
    </div>
  );
}
