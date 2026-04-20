import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { useInView } from "@/hooks/useInView";
import { Mail, Linkedin, Github, ExternalLink, Send } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { meta } from "@/data/meta";
import { cn } from "@/utils/cn";

const contactLinks = [
  { icon: Mail, label: "Email", value: meta.email, href: `mailto:${meta.email}` },
  { icon: Linkedin, label: "LinkedIn", value: "krishna-verma05", href: meta.linkedin },
  { icon: Github, label: "GitHub", value: "krishnaverma05", href: meta.github },
  { icon: ExternalLink, label: "HuggingFace", value: "AI Alter Ego", href: meta.hfSpace },
];

const inputClasses = cn(
  "w-full px-4 py-3 rounded-xl bg-bg-card border border-border",
  "text-text-primary text-sm placeholder:text-text-dim",
  "focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20",
  "transition-all duration-300"
);

export function Contact() {
  const { ref, inView } = useInView({ threshold: 0.1, once: true });
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    const mailtoLink = `mailto:${meta.email}?subject=Portfolio Contact from ${data.name}&body=${encodeURIComponent(data.message)}`;
    window.open(mailtoLink, "_blank");
  };

  return (
    <section id="contact" ref={ref} className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionLabel number="07" label="Contact" />
        <h2 className="font-heading font-bold text-display-sm md:text-display-md text-text-primary mb-4">
          Let's Connect
        </h2>
        <p className="text-text-muted max-w-2xl mb-12">
          Open to AI/ML engineering roles, collaborations, and interesting conversations 
          about building intelligent systems.
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="space-y-4"
          >
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl border border-border bg-bg-card hover:border-gold/20 hover:bg-bg-elevated transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center group-hover:bg-gold/15 transition-colors">
                  <link.icon className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-xs text-text-dim uppercase tracking-wider">{link.label}</p>
                  <p className="text-sm text-text-primary font-medium">{link.value}</p>
                </div>
              </a>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit(onSubmit)}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="space-y-4"
          >
            <div>
              <input
                {...register("name", { required: "Name is required" })}
                placeholder="Your name"
                className={inputClasses}
                id="contact-name"
              />
              {errors.name && (
                <p className="text-xs text-rose mt-1">{errors.name.message}</p>
              )}
            </div>
            <div>
              <input
                {...register("email", {
                  required: "Email is required",
                  pattern: { value: /^\S+@\S+$/i, message: "Invalid email" },
                })}
                placeholder="Your email"
                type="email"
                className={inputClasses}
                id="contact-email"
              />
              {errors.email && (
                <p className="text-xs text-rose mt-1">{errors.email.message}</p>
              )}
            </div>
            <div>
              <textarea
                {...register("message", { required: "Message is required" })}
                placeholder="Your message"
                rows={5}
                className={cn(inputClasses, "resize-none")}
                id="contact-message"
              />
              {errors.message && (
                <p className="text-xs text-rose mt-1">{errors.message.message}</p>
              )}
            </div>
            <Button type="submit" size="lg" className="w-full">
              <Send size={18} />
              Send Message
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
