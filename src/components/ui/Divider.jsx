import { cn } from "@/utils/cn";

/**
 * Decorative horizontal divider with optional gradient.
 */
export function Divider({ className, gradient = false }) {
  return (
    <div
      className={cn(
        "w-full h-px",
        gradient
          ? "bg-gradient-to-r from-transparent via-gold/20 to-transparent"
          : "bg-border",
        className
      )}
    />
  );
}
