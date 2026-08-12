"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Section } from "@/components/ui/Section";

export function Skills() {
  const { content } = useLanguage();

  return (
    <Section title={content.skills.title} subtitle={content.skills.subtitle}>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <div className="premium-card-static p-8">
          <h3 className="font-display mb-4 text-lg font-semibold text-slate-900">
            {content.skills.competenciesTitle}
          </h3>
          <div className="flex flex-wrap gap-2">
            {content.skills.competencies.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-cyan-500/15 bg-gradient-to-r from-cyan-500/10 to-violet-500/10 px-4 py-2 text-sm font-medium text-cyan-800 transition-colors hover:border-cyan-500/30 dark:text-cyan-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="premium-card-static p-8">
          <h3 className="font-display mb-4 text-lg font-semibold text-slate-900">
            {content.skills.toolsTitle}
          </h3>
          <div className="flex flex-wrap gap-2">
            {content.skills.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-slate-200/80 bg-slate-100/80 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-violet-500/25 hover:bg-violet-500/5 dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-300"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
        <div className="premium-card-static p-8 md:col-span-2 lg:col-span-1">
          <h3 className="font-display mb-4 text-lg font-semibold text-slate-900">
            {content.skills.languagesTitle}
          </h3>
          <ul className="space-y-3">
            {content.skills.languages.map((language) => (
              <li
                key={language}
                className="flex items-start gap-3 text-sm text-slate-600"
              >
                <span className="mt-0.5 shrink-0 text-cyan-500">✔</span>
                <span>{language}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
