import { cn } from "@/utils/cn";

/**
 * Section eyebrow label component.
 * Renders like "01 — Skills" with a decorative number.
 */
export function SectionLabel({ number, label, className }) {
  return (
    <div className={cn("flex items-center gap-3 mb-4", className)}>
      <span className="text-gold/40 font-heading text-sm font-semibold tracking-widest">
        {number}
      </span>
      <span className="w-8 h-px bg-gold/30" />
      <span className="text-gold font-heading text-sm font-semibold tracking-widest uppercase">
        {label}
      </span>
    </div>
  );
}
