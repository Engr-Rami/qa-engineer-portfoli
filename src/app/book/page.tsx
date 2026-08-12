import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingPageContent } from "@/components/BookingForm";
import { SITE } from "@/lib/constants";
import { en } from "@/lib/i18n/en";

export const metadata: Metadata = {
  title: "Book a Service",
  description: en.booking.subtitle,
  alternates: {
    canonical: `${SITE.url}/book`,
  },
};

function BookingFallback() {
  return (
    <div className="mx-auto flex min-h-[40vh] max-w-2xl items-center justify-center">
      <p className="text-sm text-slate-500">Loading booking form…</p>
    </div>
  );
}

export default function BookPage() {
  return (
    <Suspense fallback={<BookingFallback />}>
      <BookingPageContent />
    </Suspense>
  );
}
