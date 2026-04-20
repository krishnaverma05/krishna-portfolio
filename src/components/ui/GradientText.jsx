import { cn } from "@/utils/cn";

/**
 * Text component with a gold→rose gradient fill.
 */
export function GradientText({ children, className, as: Tag = "span" }) {
  return (
    <Tag
      className={cn(
        "bg-clip-text text-transparent",
        "bg-gradient-to-r from-gold via-gold-light to-rose",
        className
      )}
    >
      {children}
    </Tag>
  );
}
