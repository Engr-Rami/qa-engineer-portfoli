"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Section } from "@/components/ui/Section";

export function Achievements() {
  const { content } = useLanguage();

  return (
    <Section
      title={content.achievements.title}
      subtitle={content.achievements.subtitle}
      alt
    >
      <ul className="mx-auto grid max-w-3xl gap-4">
        {content.achievements.items.map((item) => (
          <li
            key={item}
            className="premium-card flex items-start gap-3 p-5 text-sm leading-relaxed text-slate-600"
          >
            <span className="mt-0.5 shrink-0 text-cyan-500">✔</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
