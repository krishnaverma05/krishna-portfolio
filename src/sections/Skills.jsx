import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { skillCategories } from "@/data/skills";
import { cn } from "@/utils/cn";

const colorMap = {
  gold: {
    border: "border-gold/20",
    iconBg: "bg-gold/10",
    label: "text-gold",
    glow: "hover:shadow-gold/5",
  },
  teal: {
    border: "border-teal/20",
    iconBg: "bg-teal/10",
    label: "text-teal",
    glow: "hover:shadow-teal/5",
  },
  rose: {
    border: "border-rose/20",
    iconBg: "bg-rose/10",
    label: "text-rose",
    glow: "hover:shadow-rose/5",
  },
  indigo: {
    border: "border-indigo/20",
    iconBg: "bg-indigo/10",
    label: "text-indigo",
    glow: "hover:shadow-indigo/5",
  },
};

export function Skills() {
  const { ref, inView } = useInView({ threshold: 0.1, once: true });

  return (
    <section id="skills" ref={ref} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionLabel number="02" label="Skills" />
        <h2 className="font-heading font-bold text-display-sm md:text-display-md text-text-primary mb-4">
          Technical Arsenal
        </h2>
        <p className="text-text-muted max-w-2xl mb-12">
          Specialized in the intersection of AI engineering and cloud infrastructure, 
          with production experience across the full ML lifecycle.
        </p>

        {/* Four-quadrant mosaic grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-border rounded-2xl overflow-hidden">
          {skillCategories.map((cat, i) => {
            const colors = colorMap[cat.color] || colorMap.gold;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={cn(
                  "p-6 md:p-8 bg-bg-card hover:bg-bg-elevated transition-all duration-500",
                  "border-border",
                  colors.glow,
                  "hover:shadow-xl",
                  // Internal borders only
                  i % 2 === 0 && "md:border-r",
                  i < 2 && "border-b"
                )}
              >
                {/* Category header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-xl", colors.iconBg)}>
                    {cat.icon}
                  </div>
                  <h3 className={cn("font-heading font-bold text-sm uppercase tracking-widest", colors.label)}>
                    {cat.label}
                  </h3>
                </div>

                {/* Skill tags */}
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <Badge key={skill} color={cat.color}>
                      {skill}
                    </Badge>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
