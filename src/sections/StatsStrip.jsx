import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { Briefcase, Rocket, Award, ShieldCheck } from "lucide-react";

const stats = [
  { icon: Briefcase, value: "1+", label: "Years AI Engineering" },
  { icon: Rocket, value: "3+", label: "Production Projects" },
  { icon: Award, value: "1×", label: "Published Patent" },
  { icon: ShieldCheck, value: "✓", label: "Microsoft Azure Certified" },
];

export function StatsStrip() {
  const { ref, inView } = useInView({ threshold: 0.3, once: true });

  return (
    <section id="stats" ref={ref} className="relative py-12 px-6">
      {/* Top & Bottom gradient borders */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex flex-col items-center text-center gap-2 py-4"
            >
              <stat.icon className="w-5 h-5 text-gold mb-1" />
              <span className="font-heading font-bold text-2xl md:text-3xl text-text-primary">
                {stat.value}
              </span>
              <span className="text-xs md:text-sm text-text-muted">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
