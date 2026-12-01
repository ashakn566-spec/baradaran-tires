import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "فروشگاه",
  description: "معرفی فروشگاه لاستیک برادران، معیار انتخاب و شعب تهران و کرج.",
};

const timeline = [
  ["۱۳۶۸", "شروع کار با لاستیک سواری در تهران."],
  ["۱۳۷۹", "شعبه کرج برای تحویل سایزهای پرتیراژ."],
  ["۱۳۹۴", "افزودن گل‌های اروپایی با کنترل تاریخ تولید."],
  ["اکنون", "کاتالوگ سواری، اسپرت و شاسی‌بلند، با نصب در شعبه."],
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
      <p className="font-display text-xs tracking-[0.18em] text-brass-deep">THE HOUSE</p>
      <h1 className="mt-2 max-w-2xl text-3xl font-medium leading-snug">
        فروشگاهی برای انتخاب آرام لاستیک، با مشخصات روی میز.
      </h1>
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="text-sm leading-8 text-muted">
          <p>
            لاستیک برادران از سال ۱۳۶۸ در تهران کار می‌کند. معیار فروش، هم‌خوانی سایز و شاخص با خودرو است. اگر گل گران‌تر برای مسیر مشتری مناسب نباشد، همان را نمی‌چینیم.
          </p>
          <p className="mt-4">
            موجودی از میشلن، کانتیننتال، پیرلی، بریجستون، گودیر و هانکوک تا بارز و یزد تایر را پوشش می‌دهد. تاریخ تولید روی دیواره، پیش از خروج از انبار خوانده می‌شود و فاکتور رسمی همراه کالاست.
          </p>
          <ol className="mt-8 grid gap-4">
            {timeline.map(([year, text]) => (
              <li key={year} className="grid grid-cols-[5rem_1fr] gap-3 border-t border-line pt-4 text-ink">
                <span className="font-display text-xl italic text-brass-deep">{year}</span>
                <span className="text-sm leading-7">{text}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden bg-night">
          <Image
            src="/photos/audi.jpg"
            alt="نمای روبروی خودرو در نور کم"
            fill
            className="object-cover object-[center_30%]"
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
        </div>
      </div>
    </div>
  );
}
