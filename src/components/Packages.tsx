"use client";

import { Briefcase, CalendarDays } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export function RetainerPackages() {
  const { content } = useLanguage();

  return (
    <Section title={content.retainer.title} subtitle={content.retainer.subtitle}>
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        {content.retainer.packages.map((pkg) => (
          <article
            key={pkg.id}
            className={
              pkg.highlighted
                ? "card-highlight relative flex flex-col p-8 text-white"
                : "premium-card flex flex-col p-8"
            }
          >
            {pkg.highlighted ? (
              <span className="absolute -top-3 start-6 rounded-full bg-white px-3 py-1 text-xs font-semibold text-blue-600 shadow-sm">
                {content.retainer.bestValue}
              </span>
            ) : null}
            <div
              className={`icon-box mb-4 h-12 w-12 ${pkg.highlighted ? "!bg-white/15 !text-white" : ""}`}
            >
              <CalendarDays className="h-6 w-6" />
            </div>
            <h3
              className={`font-display text-xl font-semibold ${pkg.highlighted ? "text-white" : "text-slate-900"}`}
            >
              {pkg.title}
            </h3>
            <p
              className={`mt-2 text-sm leading-relaxed ${pkg.highlighted ? "text-blue-100" : "text-slate-600"}`}
            >
              {pkg.description}
            </p>
            <div className="mt-6 flex items-end gap-1">
              <span className="font-display text-4xl font-bold">{pkg.price}</span>
              <span
                className={`pb-1 text-sm ${pkg.highlighted ? "text-blue-100" : "text-slate-500"}`}
              >
                {pkg.period}
              </span>
            </div>
            <ul className="mt-6 space-y-3">
              {pkg.features.map((feature) => (
                <li
                  key={feature}
                  className={`flex items-start gap-3 text-sm ${pkg.highlighted ? "text-blue-50" : "text-slate-600"}`}
                >
                  <span className={pkg.highlighted ? "text-cyan-200" : "text-cyan-500"}>
                    ✔
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button
                href={`/book?package=${pkg.id}`}
                variant={pkg.highlighted ? "ghost" : "primary"}
                className="w-full"
              >
                {content.retainer.getStarted}
              </Button>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function HireMe() {
  const { content } = useLanguage();

  return (
    <Section
      id="hire-me"
      title={content.hireMe.title}
      subtitle={content.hireMe.subtitle}
      alt
    >
      <div className="grid gap-6 md:grid-cols-2">
        {content.hireMe.options.map((option) => (
          <article key={option.id} className="premium-card p-6">
            <div className="icon-box mb-4 h-12 w-12">
              <Briefcase className="h-6 w-6" />
            </div>
            <h3 className="font-display text-xl font-semibold text-slate-900">
              {option.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {option.description}
            </p>
            <p className="mt-4 font-display text-lg font-semibold gradient-text">
              {option.price}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {option.locations.map((location) => (
                <span key={location} className="badge">
                  {location}
                </span>
              ))}
            </div>
            <div className="mt-6">
              <Button href={`/book?package=${option.id}`} className="w-full sm:w-auto">
                {content.hireMe.contactForHiring}
              </Button>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
