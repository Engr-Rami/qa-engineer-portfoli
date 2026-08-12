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
      alt
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {content.projects.items.map((project) => (
          <article key={project.title} className="premium-card p-6">
            <span className="badge">{project.industry}</span>
            <h3 className="font-display mt-4 text-lg font-semibold text-slate-900">
              {project.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {project.description}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
