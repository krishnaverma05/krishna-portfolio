import { lazy } from "react";
import { motion } from "framer-motion";
import { ArrowDown, MessageCircle } from "lucide-react";
import { meta } from "@/data/meta";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { GradientText } from "@/components/ui/GradientText";
import { SceneLoader } from "@/components/three/SceneLoader";

const HeroCanvas = lazy(() => import("@/components/three/HeroCanvas"));

const heroPills = ["GPT-4", "LangGraph", "RAG", "Azure Databricks", "MLflow", "FastAPI"];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

export function Hero({ onChatOpen }) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 3D Background */}
      <SceneLoader component={HeroCanvas} />

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg/30 via-transparent to-bg pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Eyebrow */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/20 bg-gold/5 text-gold text-xs font-medium tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
            Available for AI/ML roles
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="font-heading font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-display-xl text-text-primary mb-4"
        >
          <GradientText>{meta.name}</GradientText>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="font-heading text-lg sm:text-xl md:text-2xl text-text-muted mb-2 font-medium"
        >
          {meta.tagline}
        </motion.p>

        {/* Sub-tagline */}
        <motion.p
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-sm sm:text-base text-text-dim mb-8"
        >
          {meta.subTagline}
        </motion.p>

        {/* Pills */}
        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {heroPills.map((pill) => (
            <Badge key={pill} color="gold">
              {pill}
            </Badge>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          custom={5}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button href="#experience" size="lg">
            <ArrowDown size={18} />
            View Experience
          </Button>
          <Button variant="ghost" size="lg" onClick={onChatOpen}>
            <MessageCircle size={18} />
            Chat with my AI
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
