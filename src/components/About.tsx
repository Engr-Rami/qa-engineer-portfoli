"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Section } from "@/components/ui/Section";

export function About() {
  const { content } = useLanguage();

  return (
    <Section
      id="about"
      title={content.about.title}
      subtitle={content.about.subtitle}
      alt
    >
      <div className="premium-card-static mx-auto max-w-3xl space-y-6 p-8">
        {content.about.summary.map((paragraph) => (
          <p key={paragraph.slice(0, 48)} className="text-lg leading-relaxed text-slate-700">
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mt-14">
        <h3 className="font-display mb-10 text-center text-2xl font-bold text-slate-900">
          {content.about.experienceTitle}
        </h3>
        <div className="relative mx-auto max-w-3xl">
          <div className="timeline-line absolute start-4 top-0 hidden h-full w-0.5 md:block" />
          <div className="space-y-8">
            {content.about.experience.map((item) => (
              <article
                key={`${item.company}-${item.period}`}
                className="premium-card relative p-6 md:ms-12"
              >
                <span className="absolute -start-12 top-8 hidden h-4 w-4 rounded-full border-4 border-white bg-gradient-to-br from-cyan-500 to-violet-500 shadow-md shadow-cyan-500/30 dark:border-slate-900 md:block" />
                <div className="flex flex-col gap-2">
                  <div>
                    <h4 className="font-display text-lg font-semibold text-slate-900">
                      {item.role} — {item.period}
                    </h4>
                    <p className="mt-1 font-medium text-cyan-700 dark:text-cyan-400">
                      {item.company}
                    </p>
                    <p className="text-sm text-slate-500">{item.location}</p>
                  </div>
                </div>
                <ul className="mt-4 space-y-2">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-sm text-slate-600"
                    >
                      <span className="text-cyan-500">✔</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
