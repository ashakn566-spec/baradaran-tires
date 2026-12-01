import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { products } from "@/data/catalog";

const brands = ["میشلن", "کانتیننتال", "پیرلی", "بریجستون", "گودیر", "هانکوک", "بارز", "یزد تایر"];

export default function HomePage() {
  const featured = products.filter((product) => product.featured);

  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
        <div>
          <p className="font-display text-xs tracking-[0.22em] text-brass-deep">BARADARAN TIRES</p>
          <h1 className="mt-4 max-w-xl border-s border-brass ps-5 text-4xl font-medium leading-snug md:text-5xl">
            لاستیک مناسب همین خودرو،
            <span className="mt-1 block">با عدد و دلیل.</span>
          </h1>
          <p className="mt-6 max-w-lg text-sm leading-8 text-muted md:text-base">
            از ۱۳۶۸ لاستیک سواری، اسپرت و شاسی‌بلند را با مشخصات روشن عرضه می‌کنیم. سایز، شاخص بار، چسبندگی روی خیس و قیمت هر حلقه کنار هم است تا انتخاب آرام بماند.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/products" className="bg-ink px-5 py-3 text-sm text-cream">
              مشاهده کاتالوگ
            </Link>
            <Link href="/contact" className="border border-ink px-5 py-3 text-sm">
              درخواست مشاوره
            </Link>
          </div>
        </div>
        <figure className="relative">
          <div className="absolute -inset-3 border border-brass/50" />
          <div className="relative aspect-[4/5] overflow-hidden bg-night">
            <Image
              src="/photos/hero.jpg"
              alt="سدان تیره در حرکت، نمای چرخ عقب"
              fill
              priority
              className="object-cover object-[70%_center]"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
          <figcaption className="mt-4 flex items-center justify-between text-[12px] text-muted">
            <span>Pilot Sport 5 · 225/45 ZR17</span>
            <span dir="ltr" className="font-display tracking-wider">
              94Y XL
            </span>
          </figcaption>
        </figure>
      </section>

      <section className="border-y border-line">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4">
          {[
            ["۱۳۶۸", "آغاز کار در تهران"],
            ["۱۰", "گل فعال در کاتالوگ"],
            ["همان روز", "نصب سایزهای موجود"],
            ["رسمی", "فاکتور و کنترل اصالت"],
          ].map(([value, label]) => (
            <div key={label} className="border-line px-5 py-6 md:border-s md:px-8">
              <dt className="font-display text-3xl italic">{value}</dt>
              <dd className="mt-2 text-sm text-muted">{label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-display text-xs tracking-[0.18em] text-brass-deep">SELECTED</p>
            <h2 className="mt-2 text-2xl font-medium">منتخب کاتالوگ</h2>
          </div>
          <Link href="/products" className="text-sm text-brass-deep">
            همه کالاها
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="font-display text-xs tracking-[0.18em] text-brass-deep">METHOD</p>
            <h2 className="mt-2 text-2xl font-medium">روش انتخاب در شعبه</h2>
          </div>
          <ol className="grid gap-6">
            {[
              ["سایز فابریک", "پلاک ستون در یا سایز حک‌شده روی لاستیک فعلی ملاک است. پهنا و رینگ را برای ظاهر عوض نمی‌کنیم."],
              ["شاخص و مسیر", "بار، سرعت، فصل و نوع مسیر را با بودجه کنار هم می‌گذاریم و یک گزینه را روشن می‌کنیم."],
              ["نصب یکدست", "چهار حلقه هم‌گل بسته می‌شود. بالانس در شعبه انجام می‌شود و تاریخ تولید روی دیواره خوانده می‌شود."],
            ].map(([title, body], index) => (
              <li key={title} className="grid grid-cols-[auto_1fr] gap-4 border-t border-line pt-5">
                <span className="font-display text-2xl italic text-brass-deep">0{index + 1}</span>
                <div>
                  <h3 className="text-base font-medium">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-16 md:px-8 lg:grid-cols-2">
        <div className="relative aspect-[16/10] overflow-hidden bg-night">
          <Image
            src="/photos/audi.jpg"
            alt="نمای روبروی یک خودروی تیره"
            fill
            className="object-cover object-[center_35%]"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>
        <div>
          <p className="font-display text-xs tracking-[0.18em] text-brass-deep">ATELIER</p>
          <h2 className="mt-2 text-2xl font-medium">دو شعبه، یک معیار</h2>
          <p className="mt-4 text-sm leading-8 text-muted">
            شعبه ولیعصر برای مراجعه حضوری و شعبه کرج برای تحویل همان‌روز سایزهای پرتیراژ است. اگر سایز در انبار باشد، نصب در نوبت همان روز انجام می‌شود.
          </p>
          <Link href="/services" className="mt-6 inline-block text-sm text-brass-deep">
            خدمات نصب
          </Link>
        </div>
      </section>

      <section className="border-y border-line bg-night text-cream">
        <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
          <p className="font-display text-2xl italic leading-relaxed md:text-3xl">
            «لاستیک را وقتی عوض می‌کنیم که سایز، شاخص بار و مسیر با خودرو بخواند.»
          </p>
          <p className="mt-4 text-sm text-cream/60">دفتر انتخاب لاستیک برادران</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 md:px-8">
        <ul className="grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
          {brands.map((brand) => (
            <li key={brand} className="bg-paper px-4 py-6 text-center text-sm">
              {brand}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
