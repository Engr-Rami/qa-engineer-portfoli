import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  alt?: boolean;
}

export function Section({
  id,
  title,
  subtitle,
  children,
  className,
  alt = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-20 py-16 md:py-24",
        alt ? "bg-slate-50/80 mesh-bg" : "bg-white mesh-bg",
        className,
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="section-accent mx-auto mb-5" aria-hidden="true" />
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            {title}
          </h2>
          {subtitle ? (
            <p className="mt-4 text-lg leading-relaxed text-slate-600">{subtitle}</p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}
