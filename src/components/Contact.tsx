"use client";

import { CheckCircle2, ExternalLink, Mail, MessageCircle } from "lucide-react";
import { FormEvent, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { Button } from "@/components/ui/Button";
import {
  formatPhoneForReview,
  PhoneFields,
} from "@/components/ui/PhoneFields";
import { Section } from "@/components/ui/Section";
import { DEFAULT_COUNTRY_CODE, getCountryLabel } from "@/lib/countries";
import { SITE } from "@/lib/constants";
import {
  buildContactEmailBody,
  buildContactEmailSubject,
  openGmailCompose,
} from "@/lib/mailto";

type Step = "form" | "review" | "success";

type ContactFormData = {
  name: string;
  country: string;
  phone: string;
  company: string;
  requestType: string;
  message: string;
};

const emptyForm = (defaultRequestType: string): ContactFormData => ({
  name: "",
  country: DEFAULT_COUNTRY_CODE,
  phone: "",
  company: "",
  requestType: defaultRequestType,
  message: "",
});

export function Contact() {
  const { content } = useLanguage();
  const defaultRequestType = content.contact.requestTypes[0]?.value ?? "service";
  const [step, setStep] = useState<Step>("form");
  const [form, setForm] = useState<ContactFormData>(() =>
    emptyForm(defaultRequestType),
  );
  const [gmailUrl, setGmailUrl] = useState("");
  const [popupBlocked, setPopupBlocked] = useState(false);

  const requestLabel =
    content.contact.requestTypes.find((item) => item.value === form.requestType)
      ?.label ?? form.requestType;

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPopupBlocked(false);
    setStep("review");
  }

  function handleConfirmSend() {
    const result = openGmailCompose(
      buildContactEmailSubject(form.name, requestLabel),
      buildContactEmailBody({
        name: form.name,
        country: form.country,
        phone: form.phone,
        company: form.company,
        requestLabel,
        message: form.message,
      }),
    );
    setGmailUrl(result.url);
    setPopupBlocked(!result.opened);
    setStep("success");
  }

  function handleEdit() {
    setPopupBlocked(false);
    setStep("form");
  }

  const whatsappUrl = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hello Rami, I'd like to discuss QA services.")}`;

  return (
    <Section
      id="contact"
      title={content.contact.title}
      subtitle={content.contact.subtitle}
      alt
    >
      <div className="grid gap-8 lg:grid-cols-5">
        <div className="premium-card-static p-6 sm:p-8 lg:col-span-3">
          {step === "form" ? (
            <form onSubmit={handleFormSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  {content.contact.name}
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="form-input"
                />
              </div>
              <PhoneFields
                countryLabel={content.contact.country}
                phoneLabel={content.contact.phone}
                countryCode={form.country}
                phone={form.phone}
                onCountryChange={(country) =>
                  setForm((prev) => ({ ...prev, country }))
                }
                onPhoneChange={(phone) =>
                  setForm((prev) => ({ ...prev, phone }))
                }
              />
              <div>
                <label
                  htmlFor="company"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  {content.contact.company}
                </label>
                <input
                  id="company"
                  name="company"
                  value={form.company}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, company: e.target.value }))
                  }
                  className="form-input"
                />
              </div>
              <div>
                <label
                  htmlFor="requestType"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  {content.contact.requestType}
                </label>
                <select
                  id="requestType"
                  name="requestType"
                  required
                  value={form.requestType}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      requestType: e.target.value,
                    }))
                  }
                  className="form-input"
                >
                  {content.contact.requestTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  {content.contact.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  className="form-input"
                />
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button type="submit">{content.contact.submit}</Button>
                <Button href={whatsappUrl} variant="outline" external>
                  {content.contact.whatsapp}
                </Button>
              </div>
            </form>
          ) : null}

          {step === "review" ? (
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  {content.contact.reviewTitle}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  {content.contact.reviewSubtitle}
                </p>
              </div>

              <dl className="divide-y divide-slate-100 rounded-xl border border-slate-200/80">
                <div className="px-4 py-3">
                  <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    {content.contact.name}
                  </dt>
                  <dd className="mt-1 text-sm text-slate-900">{form.name}</dd>
                </div>
                <div className="px-4 py-3">
                  <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    {content.contact.country}
                  </dt>
                  <dd className="mt-1 text-sm text-slate-900">
                    {getCountryLabel(form.country)}
                  </dd>
                </div>
                <div className="px-4 py-3">
                  <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    {content.contact.phone}
                  </dt>
                  <dd className="mt-1 text-sm text-slate-900">
                    {form.phone.trim()
                      ? formatPhoneForReview(form.country, form.phone)
                      : "—"}
                  </dd>
                </div>
                <div className="px-4 py-3">
                  <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    {content.contact.company}
                  </dt>
                  <dd className="mt-1 text-sm text-slate-900">
                    {form.company || "—"}
                  </dd>
                </div>
                <div className="px-4 py-3">
                  <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    {content.contact.requestType}
                  </dt>
                  <dd className="mt-1 text-sm text-slate-900">{requestLabel}</dd>
                </div>
                <div className="px-4 py-3">
                  <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    {content.contact.message}
                  </dt>
                  <dd className="mt-1 whitespace-pre-wrap text-sm text-slate-900">
                    {form.message}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button type="button" onClick={handleConfirmSend}>
                  {content.contact.confirmSend}
                </Button>
                <Button type="button" variant="outline" onClick={handleEdit}>
                  {content.contact.edit}
                </Button>
              </div>
            </div>
          ) : null}

          {step === "success" ? (
            <div className="py-4 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-cyan-500" />
              <h3 className="font-display mt-4 text-xl font-bold text-slate-900">
                {content.contact.sendSuccessTitle}
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                {popupBlocked
                  ? content.contact.gmailBlocked
                  : content.contact.sendSuccess}
              </p>
              {popupBlocked && gmailUrl ? (
                <div className="mt-6">
                  <Button href={gmailUrl} external>
                    {content.contact.openGmail}
                  </Button>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="space-y-4 lg:col-span-2">
          <div className="premium-card-static p-6">
            <h3 className="font-display font-semibold text-slate-900">
              {content.contact.directContact}
            </h3>
            <div className="mt-4 space-y-3">
              <a href={`mailto:${SITE.email}`} className="link-item">
                <Mail className="h-4 w-4 shrink-0 text-cyan-500" />
                {SITE.email}
              </a>
              <a
                href={whatsappUrl}
                className="link-item"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-cyan-500" />
                {SITE.phone}
              </a>
              <a
                href={SITE.linkedin}
                className="link-item"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="h-4 w-4 shrink-0 text-cyan-500" />
                {content.contact.linkedin}
              </a>
              <a
                href={SITE.github}
                className="link-item"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="h-4 w-4 shrink-0 text-cyan-500" />
                {content.contact.github}
              </a>
            </div>
          </div>
          <div className="contact-glow-card p-6 text-white">
            <p className="text-sm font-medium uppercase tracking-wide text-blue-100">
              {content.contact.location}
            </p>
            <p className="mt-2 font-display text-lg font-semibold">{SITE.location}</p>
            <p className="mt-2 text-sm text-blue-100">
              {content.contact.locationNote}
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
