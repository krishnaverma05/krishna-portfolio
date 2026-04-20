import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { GraduationCap, Trophy, FileText, Users } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/utils/cn";

const achievements = [
  {
    icon: Trophy,
    title: "First Runner-Up — Cython 2024",
    desc: "National hackathon organized by IIT Delhi · FITT · NTRO",
    color: "gold",
  },
  {
    icon: FileText,
    title: "Published Patent",
    desc: "Aquaponics Automation System — ESP32, computer vision, and IoT",
    color: "teal",
  },
  {
    icon: Users,
    title: "Team Lead — MLSC Hackathon",
    desc: "Led team in Microsoft Learn Student Chapter hackathon",
    color: "rose",
  },
];

const colorMap = {
  gold: "bg-gold/10 text-gold",
  teal: "bg-teal/10 text-teal",
  rose: "bg-rose/10 text-rose",
};

export function Education() {
  const { ref, inView } = useInView({ threshold: 0.1, once: true });

  return (
    <section id="education" ref={ref} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionLabel number="06" label="Education" />
        <h2 className="font-heading font-bold text-display-sm md:text-display-md text-text-primary mb-12">
          Education & Achievements
        </h2>

        <div className="grid md:grid-cols-[1fr_1fr] gap-8">
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="p-8 rounded-2xl border border-border bg-bg-card hover:border-border-hover hover:bg-bg-elevated transition-all duration-500"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-indigo/10 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-indigo" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-text-primary">
                  Bachelor of Engineering — CSE
                </h3>
                <p className="text-sm text-indigo font-medium">
                  Thapar Institute of Engineering & Technology
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-bg/50 border border-border">
                <p className="text-xs text-text-dim uppercase tracking-wider mb-1">Duration</p>
                <p className="font-heading font-bold text-text-primary">2021 — 2025</p>
              </div>
              <div className="p-4 rounded-xl bg-bg/50 border border-border">
                <p className="text-xs text-text-dim uppercase tracking-wider mb-1">CGPA</p>
                <p className="font-heading font-bold text-text-primary">7.30</p>
              </div>
            </div>
          </motion.div>

          {/* Achievements */}
          <div className="space-y-4">
            {achievements.map((ach, i) => (
              <motion.div
                key={ach.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                className="p-5 rounded-xl border border-border bg-bg-card hover:border-border-hover hover:bg-bg-elevated transition-all duration-300 flex items-start gap-4"
              >
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0", colorMap[ach.color])}>
                  <ach.icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-sm text-text-primary">{ach.title}</h4>
                  <p className="text-xs text-text-dim mt-1">{ach.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
