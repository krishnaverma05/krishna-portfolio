import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { ExternalLink, Github } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { projects } from "@/data/projects";
import { cn } from "@/utils/cn";

const colorBorder = {
  gold: "border-t-gold",
  teal: "border-t-teal",
  rose: "border-t-rose",
};

function ProjectCard({ project, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      className={cn(
        "group rounded-2xl border border-border bg-bg-card overflow-hidden",
        "hover:border-border-hover hover:bg-bg-elevated transition-all duration-500",
        "hover:shadow-xl",
        project.featured && "border-t-2",
        project.featured && colorBorder[project.color]
      )}
    >
      <div className="p-6 md:p-8">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            {project.featured && (
              <span className="inline-block text-[10px] px-2 py-0.5 rounded-full bg-gold/10 text-gold border border-gold/20 font-semibold uppercase tracking-wider mb-3">
                Featured
              </span>
            )}
            <h3 className="font-heading font-bold text-lg md:text-xl text-text-primary group-hover:text-gold transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-text-muted mt-1">{project.tagline}</p>
          </div>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-text-dim hover:text-gold hover:bg-gold/10 transition-all flex-shrink-0"
              aria-label={`View ${project.title} on GitHub`}
            >
              <Github size={18} />
            </a>
          )}
        </div>

        {/* Description */}
        <p className="text-sm text-text-muted leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Bullets */}
        {project.bullets && (
          <ul className="space-y-2 mb-6">
            {project.bullets.slice(0, 3).map((bullet, i) => (
              <li key={i} className="flex gap-2 text-xs text-text-dim leading-relaxed">
                <span className="mt-1 w-1 h-1 rounded-full bg-gold/30 flex-shrink-0" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Metrics */}
        {project.metrics && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 p-4 rounded-xl bg-bg/50 border border-border">
            {project.metrics.map((m) => (
              <div key={m.label} className="text-center">
                <p className="font-heading font-bold text-lg text-gold">{m.value}</p>
                <p className="text-[10px] text-text-dim uppercase tracking-wider">{m.label}</p>
              </div>
            ))}
          </div>
        )}

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <Badge key={t} color={project.color}>
              {t}
            </Badge>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const { ref, inView } = useInView({ threshold: 0.1, once: true });

  return (
    <section id="projects" ref={ref} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionLabel number="04" label="Projects" />
        <h2 className="font-heading font-bold text-display-sm md:text-display-md text-text-primary mb-4">
          What I've Built
        </h2>
        <p className="text-text-muted max-w-2xl mb-12">
          End-to-end AI systems — from model training and MLOps pipelines to 
          production-deployed chatbots and inference APIs.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
