"use client";

import { MessageSquare, MousePointerClick, PackageCheck } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Section } from "@/components/ui/Section";

const stepIcons = [MousePointerClick, MessageSquare, PackageCheck];

export function HowItWorks() {
  const { content } = useLanguage();

  return (
    <Section
      id="how-it-works"
      title={content.howItWorks.title}
      subtitle={content.howItWorks.subtitle}
    >
      <div className="relative grid gap-8 md:grid-cols-3">
        <div
          className="pointer-events-none absolute left-[16.67%] right-[16.67%] top-14 hidden h-0.5 bg-gradient-to-r from-cyan-500/20 via-violet-500/40 to-cyan-500/20 md:block"
          aria-hidden="true"
        />
        {content.howItWorks.steps.map((step, index) => {
          const Icon = stepIcons[index] ?? PackageCheck;
          return (
            <div
              key={step.title}
              className="premium-card relative p-8 text-center"
            >
              <div className="relative mx-auto mb-5 flex h-14 w-14 items-center justify-center">
                <span className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/20 to-violet-500/20 blur-md" />
                <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-cyan-600 to-violet-600 text-sm font-bold text-white shadow-lg shadow-cyan-500/25">
                  {index + 1}
                </span>
              </div>
              <div className="icon-box mx-auto mb-4 h-12 w-12">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-semibold text-slate-900">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {step.description}
              </p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
