import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { ShieldCheck, Cloud } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { certifications, azureServices } from "@/data/certifications";
import { cn } from "@/utils/cn";

export function Certifications() {
  const { ref, inView } = useInView({ threshold: 0.1, once: true });

  return (
    <section id="certifications" ref={ref} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionLabel number="05" label="Certifications" />
        <h2 className="font-heading font-bold text-display-sm md:text-display-md text-text-primary mb-4">
          Cloud Credentials
        </h2>
        <p className="text-text-muted max-w-2xl mb-12">
          Validated expertise in Microsoft Azure cloud services and AI infrastructure.
        </p>

        {certifications.map((cert) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="p-8 rounded-2xl border-2 mb-10 bg-bg-card border-teal/20 hover:border-teal/30 hover:shadow-lg hover:shadow-teal/5 transition-all duration-500"
          >
            <div className="flex items-start gap-5">
              <div className="w-14 h-14 rounded-2xl bg-teal/10 flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-7 h-7 text-teal" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-xl text-text-primary mb-1">{cert.title}</h3>
                <p className="text-sm text-teal font-medium mb-3">{cert.issuer}</p>
                <p className="text-sm text-text-muted leading-relaxed">{cert.description}</p>
              </div>
            </div>
          </motion.div>
        ))}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {azureServices.map((service, i) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.08, duration: 0.5 }}
              className="p-5 rounded-xl border border-border bg-bg-card hover:border-teal/20 hover:bg-bg-elevated transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-2">
                <Cloud className="w-4 h-4 text-teal" />
                <h4 className="font-heading font-semibold text-sm text-text-primary">{service.name}</h4>
              </div>
              <p className="text-xs text-text-dim leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
