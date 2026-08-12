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
  const { terminal } = content.hero;

  return (
    <section className="hero-section relative overflow-hidden pb-16 pt-20 md:pb-24 md:pt-28">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-cyan-500/25 bg-slate-900/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300 backdrop-blur-sm">
            <span className="hero-status-dot h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
            {SITE.roleLabel}
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.12] tracking-tight md:text-5xl lg:text-6xl">
            <span className="text-white">{content.hero.headlinePrimary}</span>
            <br />
            <span className="hero-headline-gradient">{content.hero.headlineAccent}</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 md:text-lg">
            {content.hero.summary}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/book">{content.hero.bookConsultation}</Button>
            <Button
              href={SITE.cvPath}
              variant="outline"
              external
              download="Rami_Al-Dhaifani_CV.pdf"
              className="border-slate-600 bg-transparent text-white hover:border-cyan-400/50 hover:bg-cyan-950/30 hover:text-cyan-200"
            >
              {content.hero.downloadCv}
            </Button>
          </div>

          <div className="hero-terminal mx-auto mt-14 max-w-lg text-start">
            <div className="flex items-center gap-2 border-b border-slate-700/80 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-500/90" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/90" />
              <span className="h-3 w-3 rounded-full bg-green-500/90" />
              <span className="ms-2 font-mono text-xs text-slate-500">
                {terminal.title}
              </span>
            </div>
            <div className="space-y-2 px-4 py-4 font-mono text-sm">
              {terminal.suites.map((suite) => (
                <div
                  key={suite.name}
                  className="flex items-center justify-between gap-4 text-slate-300"
                >
                  <span>
                    <span className="text-emerald-400">✓</span> {suite.name}
                  </span>
                  <span className="text-emerald-400">{suite.status}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-slate-700/80 px-4 py-3 font-mono text-xs text-slate-500">
              {terminal.footer.split("100% passed").map((part, index, arr) =>
                index < arr.length - 1 ? (
                  <span key={`footer-${index}`}>
                    {part}
                    <span className="text-emerald-400">100% passed</span>
                  </span>
                ) : (
                  <span key={`footer-${index}`}>{part}</span>
                ),
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {content.hero.stats.map((stat) => (
            <div key={stat.label} className="hero-stat-card">
              <p className="font-display text-xl font-semibold tracking-tight text-cyan-300 md:text-2xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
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
