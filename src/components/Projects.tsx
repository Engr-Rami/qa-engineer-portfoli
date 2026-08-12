"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Section } from "@/components/ui/Section";

export function Projects() {
  const { content } = useLanguage();

  return (
    <Section
      id="portfolio"
      title={content.projects.title}
      subtitle={content.projects.subtitle}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {content.projects.items.map((project) => (
          <article key={project.title} className="premium-card p-6">
            <h3 className="font-display text-lg font-semibold text-slate-900">
              {project.title}
            </h3>
            {project.description ? (
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {project.description}
              </p>
            ) : null}
          </article>
        ))}
      </div>
    </Section>
  );
}
