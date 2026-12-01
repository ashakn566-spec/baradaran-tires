import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/catalog-browser";

export const metadata: Metadata = {
  title: "کاتالوگ",
  description: "کاتالوگ لاستیک برادران با گل‌های میشلن، کانتیننتال، پیرلی، بریجستون، گودیر، هانکوک، بارز و یزد تایر.",
};

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
      <p className="font-display text-xs tracking-[0.18em] text-brass-deep">CATALOG</p>
      <h1 className="mt-2 text-3xl font-medium">کاتالوگ</h1>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
        ده گل واقعی از برندهای اروپایی، کره‌ای و داخلی. قیمت‌ها برای هر حلقه است و پیش از نصب تأیید می‌شود.
      </p>
      <div className="mt-8">
        <CatalogBrowser />
      </div>
    </div>
  );
}
