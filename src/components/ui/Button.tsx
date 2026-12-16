import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "ghostDark";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-violet-600 text-white hover:bg-brand-violet-700 shadow-md shadow-brand-violet-600/25",
  secondary: "bg-brand-ink-900 text-white hover:bg-brand-ink-700",
  ghost:
    "bg-transparent text-brand-ink-900 border border-brand-border hover:border-brand-violet-400 hover:bg-white",
  // For use on dark (ink) backgrounds.
  ghostDark:
    "bg-transparent text-white border border-brand-violet-400/40 hover:border-brand-violet-400 hover:bg-white/5",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-violet-600 disabled:opacity-50 disabled:pointer-events-none";

type CommonProps = {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
};

type AnchorProps = CommonProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type NativeButtonProps = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

export function Button(props: AnchorProps | NativeButtonProps) {
  const { variant = "primary", className, children, ...rest } = props;
  const classes = cn(baseClasses, variantClasses[variant], className);

  if ("href" in rest && rest.href) {
    return (
      <a className={classes} {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
