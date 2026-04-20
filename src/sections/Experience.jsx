import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { MapPin, Calendar, Building2 } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { experience } from "@/data/experience";
import { cn } from "@/utils/cn";

function ExperienceCard({ exp, index, inView }) {
  const isFirst = index === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      className="relative"
    >
      <div className={cn(
        "grid md:grid-cols-[240px_1fr] gap-6 md:gap-10 p-6 md:p-8 rounded-2xl",
        "border transition-all duration-500",
        isFirst
          ? "border-gold/20 bg-bg-card hover:border-gold/30 hover:shadow-lg hover:shadow-gold/5"
          : "border-border bg-bg-card hover:border-border-hover hover:bg-bg-elevated"
      )}>
        {/* Left — Meta */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-text-muted text-sm">
            <Calendar size={14} />
            <span>{exp.period}</span>
          </div>
          <div className="flex items-center gap-2 text-text-muted text-sm">
            <Building2 size={14} />
            <span>{exp.company}</span>
          </div>
          <div className="flex items-center gap-2 text-text-muted text-sm">
            <MapPin size={14} />
            <span>{exp.location}</span>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {exp.domain.map((d) => (
              <Badge key={d} color={isFirst ? "gold" : "indigo"}>
                {d}
              </Badge>
            ))}
          </div>
        </div>

        {/* Right — Role & Highlights */}
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h3 className="font-heading font-bold text-lg md:text-xl text-text-primary">
              {exp.role}
            </h3>
            <span className={cn(
              "text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider",
              exp.type === "Full-time"
                ? "bg-gold/10 text-gold border border-gold/20"
                : "bg-teal/10 text-teal border border-teal/20"
            )}>
              {exp.type}
            </span>
          </div>
          <p className="text-sm text-gold mb-5 font-medium">{exp.company}</p>

          <ul className="space-y-4">
            {exp.highlights.map((h) => (
              <li key={h.bold} className="flex gap-3 text-sm text-text-muted leading-relaxed">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold/40 flex-shrink-0" />
                <span>
                  <strong className="text-text-primary font-semibold">{h.bold}:</strong>{" "}
                  {h.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

export function Experience() {
  const { ref, inView } = useInView({ threshold: 0.1, once: true });

  return (
    <section id="experience" ref={ref} className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionLabel number="03" label="Experience" />
        <h2 className="font-heading font-bold text-display-sm md:text-display-md text-text-primary mb-4">
          Professional Journey
        </h2>
        <p className="text-text-muted max-w-2xl mb-12">
          From IoT research to enterprise AI — building production systems that 
          democratize data access and automate intelligence.
        </p>

        <div className="space-y-6">
          {experience.map((exp, i) => (
            <ExperienceCard key={exp.id} exp={exp} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
