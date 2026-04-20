import { cn } from "@/utils/cn";

const variants = {
  primary:
    "bg-gradient-gold text-bg font-semibold shadow-lg shadow-gold/20 hover:shadow-gold/40 hover:scale-[1.02]",
  ghost:
    "bg-transparent border border-gold/30 text-gold hover:bg-gold/10 hover:border-gold/50",
  secondary:
    "bg-bg-elevated border border-border text-text-primary hover:bg-bg-hover hover:border-border-hover",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

/**
 * Reusable button component with primary, ghost, and secondary variants.
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  href,
  ...props
}) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-xl font-body",
    "transition-all duration-300 ease-out cursor-pointer",
    "focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2",
    "disabled:opacity-50 disabled:cursor-not-allowed",
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
