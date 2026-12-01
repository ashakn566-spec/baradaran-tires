import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "تماس",
  description: "تماس با لاستیک برادران و ثبت درخواست مشاوره یا نوبت نصب.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:px-8 lg:grid-cols-2">
      <div>
        <p className="font-display text-xs tracking-[0.18em] text-brass-deep">VISIT</p>
        <h1 className="mt-2 text-3xl font-medium">تماس و نوبت</h1>
        <dl className="mt-8 grid gap-5 text-sm leading-7">
          <div>
            <dt className="text-muted">تلفن</dt>
            <dd dir="ltr" className="mt-1 text-start font-display text-3xl italic">
              021 9100 1368
            </dd>
          </div>
          <div>
            <dt className="text-muted">تهران</dt>
            <dd>خیابان ولیعصر، نرسیده به پارک ساعی</dd>
          </div>
          <div>
            <dt className="text-muted">کرج</dt>
            <dd>مهرویلا</dd>
          </div>
          <div>
            <dt className="text-muted">ساعت</dt>
            <dd>شنبه تا پنجشنبه ۹ تا ۱۹ · جمعه ۹ تا ۱۴</dd>
          </div>
        </dl>
      </div>
      <ContactForm />
    </div>
  );
}
