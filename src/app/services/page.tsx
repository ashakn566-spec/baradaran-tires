import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "خدمات",
  description: "مشاوره سایز، نصب، بالانس و کنترل اصالت در لاستیک برادران.",
};

const services = [
  {
    title: "مشاوره سایز",
    body: "سایز فابریک، شاخص بار و سرعت با خودرو تطبیق داده می‌شود. اگر چند گل در یک سایز موجود باشد، تفاوت دوام، صدا و قیمت را همان‌جا می‌گوییم.",
  },
  {
    title: "نصب و بالانس",
    body: "برای خرید از فروشگاه، نصب روی رینگ و بالانس در شعبه انجام می‌شود. چهار حلقه یک گل بسته می‌شود و نشان بیرون آج‌های نامتقارن رعایت می‌گردد.",
  },
  {
    title: "کنترل اصالت",
    body: "هفته تولید روی دیواره خوانده می‌شود. گارانتی هر برند طبق کارت همان شرکت است و فاکتور فروشگاه همراه کالا می‌ماند.",
  },
  {
    title: "شاسی‌بلند و محور جفت",
    body: "در خودروهای تمام‌چرخ، تعویض تکی انجام نمی‌شود. شاخص بار لاستیک شاسی‌بلند با لاستیک سواری یکی گرفته نمی‌شود.",
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
      <p className="font-display text-xs tracking-[0.18em] text-brass-deep">SERVICE</p>
      <h1 className="mt-2 text-3xl font-medium">خدمات شعبه</h1>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
        تعرفه نصب هنگام مراجعه، بر اساس سایز رینگ اعلام می‌شود. نوبت همان روز برای سایزهای موجود در انبار است.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {services.map((service, index) => (
          <article key={service.title} className="border border-line bg-cream p-6">
            <p className="font-display text-2xl italic text-brass-deep">0{index + 1}</p>
            <h2 className="mt-3 text-lg font-medium">{service.title}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{service.body}</p>
          </article>
        ))}
      </div>
      <Link href="/contact" className="mt-8 inline-block bg-ink px-5 py-3 text-sm text-cream">
        رزرو مراجعه
      </Link>
    </div>
  );
}
