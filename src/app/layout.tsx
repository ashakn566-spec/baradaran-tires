import type { Metadata } from "next";
import { Cormorant_Garamond, Vazirmatn } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { InquiryProvider } from "@/components/inquiry";
import "./globals.css";

const vazir = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-vazir",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "لاستیک برادران",
    template: "%s · لاستیک برادران",
  },
  description:
    "فروشگاه لاستیک برادران؛ کاتالوگ لاستیک سواری، اسپرت و شاسی‌بلند با مشخصات، قیمت هر حلقه و درخواست استعلام.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={`${vazir.variable} ${cormorant.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-paper text-ink antialiased">
        <InquiryProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </InquiryProvider>
      </body>
    </html>
  );
}
