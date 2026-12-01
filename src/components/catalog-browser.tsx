"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { categories, products, type Category } from "@/data/catalog";

export function CatalogBrowser({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<Category | "all">("all");
  const [sort, setSort] = useState<"catalog" | "price" | "name">("catalog");

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const inCategory = category === "all" || product.category === category;
      if (!inCategory) return false;
      if (!needle) return true;
      const haystack = [
        product.brand,
        product.brandEn,
        product.name,
        product.nameEn,
        product.summary,
        ...product.fitment,
        ...product.sizes.map((size) => size.label),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });

    const ranked = [...filtered];
    if (sort === "price") {
      ranked.sort(
        (a, b) =>
          Math.min(...a.sizes.map((size) => size.price)) -
          Math.min(...b.sizes.map((size) => size.price)),
      );
    }
    if (sort === "name") {
      ranked.sort((a, b) => a.brandEn.localeCompare(b.brandEn));
    }
    return ranked;
  }, [category, query, sort]);

  return (
    <div>
      <div className="flex flex-col gap-4 border border-line bg-cream p-4 md:flex-row md:items-center md:justify-between">
        <label className="block flex-1">
          <span className="sr-only">جستجو</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="برند، گل یا سایز؛ مثل 225/45"
            className="w-full border border-line bg-paper px-3 py-2 text-sm outline-none"
          />
        </label>
        <label className="text-sm text-muted">
          ترتیب
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as typeof sort)}
            className="ms-2 border border-line bg-paper px-2 py-2 text-ink"
          >
            <option value="catalog">پیشنهاد فروشگاه</option>
            <option value="price">قیمت</option>
            <option value="name">برند</option>
          </select>
        </label>
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        {categories.map((item) => {
          const active = item.id === category;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setCategory(item.id)}
              className={`shrink-0 border px-3 py-1.5 text-sm ${
                active ? "border-ink bg-ink text-cream" : "border-line bg-cream text-ink"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-sm text-muted">{visible.length} کالا</p>

      {visible.length === 0 ? (
        <p className="mt-8 border border-line bg-cream px-5 py-10 text-sm leading-7">
          موردی با این عبارت پیدا نشد. سایز را با عدد لاتین بنویسید، یا برای مشاوره تماس بگیرید.
        </p>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {visible.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
