"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { CheckCircle2, Package } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/Button";
import {
  formatPhoneForReview,
  PhoneFields,
} from "@/components/ui/PhoneFields";
import { DEFAULT_COUNTRY_CODE, getCountryLabel } from "@/lib/countries";
import {
  buildBookingEmailBody,
  buildBookingEmailSubject,
  openGmailCompose,
} from "@/lib/mailto";
import { resolvePackage } from "@/lib/packages";

type Step = "form" | "review" | "success";

type BookingFormData = {
  fullName: string;
  country: string;
  phone: string;
  email: string;
  requirements: string;
  workMethodology: string;
};

const emptyForm = (): BookingFormData => ({
  fullName: "",
  country: DEFAULT_COUNTRY_CODE,
  phone: "",
  email: "",
  requirements: "",
  workMethodology: "",
});

export function BookingForm() {
  const { content } = useLanguage();
  const searchParams = useSearchParams();
  const packageId = searchParams.get("package") ?? undefined;

  const selectedPackage = useMemo(
    () => resolvePackage(content, packageId),
    [content, packageId],
  );

  const displayPackageName =
    selectedPackage?.title ?? content.booking.generalInquiry;

  const [step, setStep] = useState<Step>("form");
  const [form, setForm] = useState<BookingFormData>(emptyForm);
  const [gmailUrl, setGmailUrl] = useState("");
  const [popupBlocked, setPopupBlocked] = useState(false);
  const [confirmedPackageName, setConfirmedPackageName] = useState("");

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPopupBlocked(false);
    setStep("review");
  }

  function handleConfirmSend() {
    const result = openGmailCompose(
      buildBookingEmailSubject(form.fullName, displayPackageName),
      buildBookingEmailBody({
        packageName: displayPackageName,
        fullName: form.fullName,
        country: form.country,
        phone: form.phone,
        email: form.email,
        requirements: form.requirements,
        workMethodology: form.workMethodology,
      }),
    );
    setGmailUrl(result.url);
    setPopupBlocked(!result.opened);
    setConfirmedPackageName(displayPackageName);
    setStep("success");
  }

  function handleEdit() {
    setPopupBlocked(false);
    setStep("form");
  }

  if (step === "success") {
    return (
      <div className="premium-card-static mx-auto max-w-lg p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-cyan-500" />
        <h2 className="font-display mt-4 text-xl font-bold text-slate-900">
          {content.booking.successTitle}
        </h2>
        <p className="mt-2 text-slate-600">
          {popupBlocked
            ? content.booking.gmailBlocked
            : content.booking.successMessage}
        </p>
        {confirmedPackageName ? (
          <p className="mt-3 text-sm font-medium text-slate-700">
            {content.booking.selectedPackage}: {confirmedPackageName}
          </p>
        ) : null}
        {popupBlocked && gmailUrl ? (
          <div className="mt-6">
            <Button href={gmailUrl} external>
              {content.booking.openGmail}
            </Button>
          </div>
        ) : null}
        <div className="mt-6">
          <Button href="/">{content.booking.backHome}</Button>
        </div>
      </div>
    );
  }

  if (step === "review") {
    return (
      <div className="premium-card-static mx-auto max-w-2xl space-y-6 p-6 sm:p-8">
        <div>
          <h2 className="font-display text-lg font-semibold text-slate-900">
            {content.booking.reviewTitle}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {content.booking.reviewSubtitle}
          </p>
        </div>

        <dl className="divide-y divide-slate-100 rounded-xl border border-slate-200">
          <div className="px-4 py-3">
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              {content.booking.selectedPackage}
            </dt>
            <dd className="mt-1 text-sm text-slate-900">{displayPackageName}</dd>
          </div>
          <div className="px-4 py-3">
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              {content.booking.fullName}
            </dt>
            <dd className="mt-1 text-sm text-slate-900">{form.fullName}</dd>
          </div>
          <div className="px-4 py-3">
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              {content.booking.country}
            </dt>
            <dd className="mt-1 text-sm text-slate-900">
              {getCountryLabel(form.country)}
            </dd>
          </div>
          <div className="px-4 py-3">
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              {content.booking.phone}
            </dt>
            <dd className="mt-1 text-sm text-slate-900">
              {formatPhoneForReview(form.country, form.phone)}
            </dd>
          </div>
          <div className="px-4 py-3">
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              {content.booking.email}
            </dt>
            <dd className="mt-1 text-sm text-slate-900">{form.email}</dd>
          </div>
          <div className="px-4 py-3">
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              {content.booking.requirements}
            </dt>
            <dd className="mt-1 whitespace-pre-wrap text-sm text-slate-900">
              {form.requirements}
            </dd>
          </div>
          <div className="px-4 py-3">
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              {content.booking.workMethodology}
            </dt>
            <dd className="mt-1 whitespace-pre-wrap text-sm text-slate-900">
              {form.workMethodology}
            </dd>
          </div>
        </dl>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/"
            className="text-sm font-medium text-slate-500 transition-colors hover:text-cyan-600"
          >
            ← {content.booking.backHome}
          </Link>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="button" variant="outline" onClick={handleEdit}>
              {content.booking.edit}
            </Button>
            <Button type="button" onClick={handleConfirmSend}>
              {content.booking.confirmSend}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleFormSubmit}
      className="premium-card-static mx-auto max-w-2xl space-y-6 p-6 sm:p-8"
    >
      <input type="hidden" name="packageId" value={packageId ?? ""} aria-hidden="true" />

      <div className="rounded-xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 to-violet-500/10 p-4">
        <label className="block">
          <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-cyan-800 dark:text-cyan-300">
            <Package className="h-4 w-4" />
            {content.booking.selectedPackage}
          </span>
          <input
            type="text"
            readOnly
            tabIndex={-1}
            value={displayPackageName}
            className="form-input cursor-default font-medium"
            aria-readonly="true"
          />
        </label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-sm font-medium text-slate-700">
            {content.booking.fullName}
          </span>
          <input
            type="text"
            required
            value={form.fullName}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, fullName: e.target.value }))
            }
            className="form-input"
          />
        </label>

        <div className="sm:col-span-2">
          <PhoneFields
            countryLabel={content.booking.country}
            phoneLabel={content.booking.phone}
            countryCode={form.country}
            phone={form.phone}
            onCountryChange={(country) =>
              setForm((prev) => ({ ...prev, country }))
            }
            onPhoneChange={(phone) =>
              setForm((prev) => ({ ...prev, phone }))
            }
            phoneRequired
          />
        </div>

        <label className="block sm:col-span-2">
          <span className="mb-2 block text-sm font-medium text-slate-700">
            {content.booking.email}
          </span>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, email: e.target.value }))
            }
            className="form-input"
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="mb-2 block text-sm font-medium text-slate-700">
            {content.booking.requirements}
          </span>
          <textarea
            required
            rows={4}
            value={form.requirements}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, requirements: e.target.value }))
            }
            placeholder={content.booking.requirementsHint}
            className="form-input resize-y"
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="mb-2 block text-sm font-medium text-slate-700">
            {content.booking.workMethodology}
          </span>
          <textarea
            required
            rows={4}
            value={form.workMethodology}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, workMethodology: e.target.value }))
            }
            placeholder={content.booking.workMethodologyHint}
            className="form-input resize-y"
          />
        </label>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/"
          className="text-sm font-medium text-slate-500 hover:text-blue-600"
        >
          ← {content.booking.backHome}
        </Link>
        <Button type="submit">{content.booking.submit}</Button>
      </div>
    </form>
  );
}

export function BookingPageContent() {
  const { content } = useLanguage();
  const searchParams = useSearchParams();
  const packageId = searchParams.get("package") ?? undefined;
  const selectedPackage = useMemo(
    () => resolvePackage(content, packageId),
    [content, packageId],
  );

  return (
    <>
      <Header />
      <main className="mesh-bg min-h-[70vh] bg-slate-50/80 py-12 dark:bg-slate-900/80 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <div className="section-accent mx-auto mb-5" aria-hidden="true" />
            <h1 className="font-display text-3xl font-bold text-slate-900 md:text-4xl">
              {content.booking.title}
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-slate-600">
              {selectedPackage
                ? `${content.booking.subtitle} (${selectedPackage.title})`
                : content.booking.subtitle}
            </p>
          </div>
          <BookingForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
