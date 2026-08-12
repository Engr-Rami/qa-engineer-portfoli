"use client";

import {
  Bug,
  ClipboardList,
  Database,
  FileSearch,
  MonitorCheck,
  ScrollText,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Button } from "@/components/ui/Button";
import { FeatureList } from "@/components/ui/FeatureList";
import { Section } from "@/components/ui/Section";
import { SITE } from "@/lib/constants";

const icons = [
  MonitorCheck,
  ClipboardList,
  FileSearch,
  Bug,
  Database,
  ScrollText,
];

export function Hero() {
  const { content } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-white pb-12 pt-16 mesh-bg dark:bg-slate-900 md:pb-16 md:pt-24">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_rgb(6_182_212_/_0.12)_0,_transparent_50%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 top-20 -z-10 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] gradient-text">
            {content.hero.subheadline}
          </p>
          <h1 className="font-display text-4xl font-bold leading-[1.15] tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
            {content.hero.headline}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
            {content.hero.summary}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/book">{content.hero.bookConsultation}</Button>
            <Button
              href={SITE.cvPath}
              variant="outline"
              external
              download="Rami_Al-Dhaifani_CV.pdf"
            >
              {content.hero.downloadCv}
            </Button>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          {content.hero.stats.map((stat) => (
            <div key={stat.label} className="stat-card">
              <p className="font-display text-xl font-semibold tracking-tight gradient-text md:text-2xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-slate-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  const { content } = useLanguage();

  return (
    <Section
      id="services"
      title={content.services.title}
      subtitle={content.services.subtitle}
      alt
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {content.services.packages.map((pkg, index) => {
          const Icon = icons[index] ?? MonitorCheck;
          return (
            <article key={pkg.id} className="premium-card flex flex-col p-6">
              <div className="icon-box mb-4 h-12 w-12">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-semibold text-slate-900">
                {pkg.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {pkg.description}
              </p>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-2xl font-bold text-slate-900">
                  {pkg.price}
                </span>
                <span className="text-sm text-slate-500">{pkg.timeframe}</span>
              </div>
              <FeatureList items={pkg.features} />
              <div className="mt-auto pt-6">
                <Button href={`/book?package=${pkg.id}`} className="w-full">
                  {content.services.bookNow}
                </Button>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
