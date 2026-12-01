"use client";

import { useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="border border-line bg-cream px-5 py-8">
        <p className="text-sm font-medium">درخواست ثبت شد.</p>
        <p className="mt-2 text-sm leading-7 text-muted">
          در نسخه نمونه، پیامی ارسال نمی‌شود. برای ارائه رزومه، همین صفحه وضعیت موفق فرم را نشان می‌دهد.
        </p>
      </div>
    );
  }

  return (
    <form
      className="grid gap-4 border border-line bg-cream p-5"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <label className="grid gap-1 text-sm">
        نام
        <input required name="name" className="border border-line bg-paper px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        تلفن
        <input required name="phone" dir="ltr" className="border border-line bg-paper px-3 py-2 text-start" />
      </label>
      <label className="grid gap-1 text-sm">
        خودرو
        <input name="car" placeholder="مثلاً پژو ۲۰۷، مدل ۱۴۰۰" className="border border-line bg-paper px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        موضوع
        <textarea required name="message" rows={4} className="border border-line bg-paper px-3 py-2" />
      </label>
      <button type="submit" className="bg-ink px-4 py-3 text-sm text-cream">
        ثبت درخواست
      </button>
    </form>
  );
}
