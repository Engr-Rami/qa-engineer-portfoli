"use client";

import { Award, GraduationCap } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Section } from "@/components/ui/Section";

export function Education() {
  const { content } = useLanguage();

  return (
    <Section title={content.education.title} subtitle={content.education.subtitle}>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          {content.education.degrees.map((degree) => (
            <article key={degree.degree} className="premium-card flex gap-4 p-6">
              <div className="icon-box h-12 w-12 shrink-0">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-slate-900">
                  {degree.degree}
                </h3>
                <p className="text-sm text-slate-600">{degree.institution}</p>
                <p className="mt-1 text-sm text-slate-500">{degree.period}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="premium-card-static p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="icon-box h-12 w-12">
              <Award className="h-6 w-6" />
            </div>
            <h3 className="font-display text-lg font-semibold text-slate-900">
              {content.education.certificationsTitle}
            </h3>
          </div>
          <ul className="space-y-3">
            {content.education.certifications.map((cert) => (
              <li
                key={cert}
                className="flex items-center gap-3 text-sm text-slate-600"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-violet-500 text-[10px] text-white">
                  ✔
                </span>
                {cert}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
