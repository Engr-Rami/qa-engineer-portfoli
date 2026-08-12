"use client";

import Link from "next/link";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/constants";

export function Header() {
  const { content, toggleTheme } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-violet-600 text-sm font-bold text-white shadow-lg shadow-cyan-500/25 transition-transform duration-300 group-hover:scale-105">
            {SITE.initials}
          </span>
          <span className="hidden text-sm font-semibold text-slate-900 dark:text-white sm:block">
            {content.header.logo}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {content.nav.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-xl border border-slate-200/80 p-2.5 text-slate-600 transition-all duration-200 hover:border-cyan-500/40 hover:text-cyan-600 hover:shadow-sm dark:border-slate-600 dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-cyan-400"
            aria-label={content.header.darkMode}
          >
            <Sun className="hidden h-4 w-4 dark:block" aria-hidden="true" />
            <Moon className="h-4 w-4 dark:hidden" aria-hidden="true" />
          </button>
          <Button href="/book">{content.header.bookCall}</Button>
        </div>

        <button
          type="button"
          className="rounded-xl p-2 text-slate-700 dark:text-slate-300 md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-slate-200/80 bg-white/95 px-4 py-4 backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/95 md:hidden">
          <nav className="flex flex-col gap-4">
            {content.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-700 transition-colors hover:text-cyan-600 dark:text-slate-300 dark:hover:text-cyan-400"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={toggleTheme}
              className="flex items-center gap-2 text-start text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              <Sun className="hidden h-4 w-4 dark:inline" aria-hidden="true" />
              <Moon className="h-4 w-4 dark:hidden" aria-hidden="true" />
              <span className="dark:hidden">{content.header.darkMode}</span>
              <span className="hidden dark:inline">{content.header.lightMode}</span>
            </button>
            <Button href="/book" className="w-full" onClick={() => setOpen(false)}>
              {content.header.bookCall}
            </Button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
