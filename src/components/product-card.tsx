import Link from "next/link";
import { categoryLabel, fromPrice, type Product } from "@/data/catalog";
import { toman } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  const lead = product.sizes[0];

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex h-full flex-col border border-line bg-cream p-5 transition hover:border-brass"
    >
      <div className="flex items-start justify-between gap-4">
        <p className="font-display text-xs tracking-[0.18em] text-brass-deep">{product.brandEn}</p>
        <p className="text-[11px] text-muted">{categoryLabel[product.category]}</p>
      </div>
      <h3 className="mt-6 font-display text-4xl leading-none italic text-ink">{product.nameEn}</h3>
      <p className="mt-3 text-sm text-ink">{product.name}</p>
      <p className="mt-3 min-h-12 text-sm leading-6 text-muted">{product.summary}</p>
      <p dir="ltr" className="mt-8 text-start font-display text-2xl tracking-wide text-ink">
        {lead.label}
      </p>
      <div className="mt-6 flex items-end justify-between gap-3 border-t border-line pt-4">
        <div>
          <p className="text-[11px] text-muted">از، هر حلقه</p>
          <p className="mt-1 text-sm">{toman(fromPrice(product))}</p>
        </div>
        <span className="text-xs text-brass-deep transition group-hover:text-ink">مشخصات</span>
      </div>
    </Link>
  );
}
