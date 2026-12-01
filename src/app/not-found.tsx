import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-24 md:px-8">
      <p className="font-display text-5xl italic">404</p>
      <h1 className="mt-4 text-2xl font-medium">این صفحه در فروشگاه نیست.</h1>
      <Link href="/products" className="mt-6 inline-block text-sm text-brass-deep">
        بازگشت به کاتالوگ
      </Link>
    </div>
  );
}
