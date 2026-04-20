import { cn } from "@/utils/cn";
import { THEME_COLORS } from "@/utils/constants";

/**
 * Small tag/chip component for skills and tech labels.
 */
export function Badge({ children, color = "gold", className, ...props }) {
  const colorClasses = THEME_COLORS[color] || THEME_COLORS.gold;

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-xs font-medium",
        "border transition-all duration-300",
        colorClasses.bg,
        colorClasses.text,
        colorClasses.border,
        "hover:scale-105",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
