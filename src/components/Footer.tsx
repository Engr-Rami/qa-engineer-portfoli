"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { SITE } from "@/lib/constants";

export function Footer() {
  const { content } = useLanguage();

  return (
    <footer className="relative border-t border-slate-200/80 bg-white py-12 dark:border-slate-700/80 dark:bg-slate-900">
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"
        aria-hidden="true"
      />
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-start lg:px-8">
        <div>
          <Link
            href="/"
            className="font-display text-lg font-bold text-slate-900 dark:text-white"
          >
            {SITE.name}
          </Link>
          <p className="mt-1.5 text-sm text-slate-600">{content.footer.tagline}</p>
        </div>
        <p className="text-sm text-slate-500">{content.footer.copyright}</p>
      </div>
    </footer>
  );
}
