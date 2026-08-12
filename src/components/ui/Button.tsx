import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  href?: string;
  external?: boolean;
  download?: string;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 text-white shadow-lg shadow-cyan-500/20 hover:from-cyan-500 hover:via-blue-500 hover:to-violet-500 hover:shadow-cyan-500/30 hover:-translate-y-0.5 active:translate-y-0",
  secondary:
    "bg-slate-100 text-slate-900 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700",
  outline:
    "border border-slate-300 bg-transparent text-slate-700 hover:border-cyan-500/50 hover:text-cyan-700 hover:bg-cyan-50/50 dark:border-slate-600 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:bg-cyan-950/30 dark:hover:text-cyan-300",
  ghost:
    "border border-white/80 bg-white/10 text-white hover:bg-white/20 hover:border-white",
};

export function Button({
  className,
  variant = "primary",
  href,
  external,
  download,
  children,
  onClick,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    className,
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
          download={download}
          onClick={
            onClick as React.MouseEventHandler<HTMLAnchorElement> | undefined
          }
        >
          {children}
        </a>
      );
    }

    return (
      <Link
        href={href}
        className={classes}
        onClick={
          onClick as React.MouseEventHandler<HTMLAnchorElement> | undefined
        }
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      type={props.type ?? "button"}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}
