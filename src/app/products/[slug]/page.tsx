import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { ProductView } from "@/components/product-view";
import { getProduct, products, relatedProducts } from "@/data/catalog";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "کالا" };
  return {
    title: `${product.brand} ${product.name}`,
    description: product.summary,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const related = relatedProducts(product);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
      <p className="text-sm text-muted">
        <Link href="/products">کاتالوگ</Link>
        <span className="px-2">/</span>
        {product.brand}
      </p>
      <div className="mt-6">
        <ProductView product={product} />
      </div>
      {related.length > 0 ? (
        <section className="mt-16">
          <h2 className="text-xl font-medium">گل‌های نزدیک</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
