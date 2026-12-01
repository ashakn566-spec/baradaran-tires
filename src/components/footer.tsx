import Link from "next/link";
import { Mark } from "@/components/mark";

export function Footer() {
  return (
    <footer className="border-t border-line bg-night text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <div className="flex items-center gap-3">
            <Mark className="h-9 w-9" />
            <p className="font-medium">لاستیک برادران</p>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-7 text-cream/75">
            تأمین لاستیک سواری، اسپرت و شاسی‌بلند، با نصب در شعبه و فاکتور رسمی. انتخاب بر اساس سایز فابریک، شاخص بار و مسیر حرکت انجام می‌شود.
          </p>
        </div>
        <div>
          <p className="font-display text-xs tracking-[0.2em] text-brass">شعب</p>
          <p className="mt-4 text-sm leading-7 text-cream/80">
            تهران، خیابان ولیعصر، نرسیده به پارک ساعی
            <br />
            کرج، مهرویلا
            <br />
            شنبه تا پنجشنبه، ۹ تا ۱۹
            <br />
            جمعه، ۹ تا ۱۴
          </p>
        </div>
        <div>
          <p className="font-display text-xs tracking-[0.2em] text-brass">دسترسی</p>
          <ul className="mt-4 grid gap-2 text-sm text-cream/80">
            <li>
              <Link href="/products">کاتالوگ</Link>
            </li>
            <li>
              <Link href="/services">نصب و خدمات</Link>
            </li>
            <li>
              <Link href="/about">درباره فروشگاه</Link>
            </li>
            <li>
              <Link href="/contact">تماس و نوبت</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-4 text-[11px] leading-6 text-cream/55 md:flex-row md:items-center md:justify-between md:px-8">
          <p>نمونه کار طراحی. نام، نشانی و شماره تماس داستانی است و قیمت‌ها پیش از خرید تأیید می‌شوند.</p>
          <p>عکس‌ها از Unsplash.</p>
        </div>
      </div>
    </footer>
  );
}
