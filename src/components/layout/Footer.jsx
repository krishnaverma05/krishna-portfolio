import { Github, Linkedin, Mail, ExternalLink } from "lucide-react";
import { meta } from "@/data/meta";
import { Divider } from "@/components/ui/Divider";

const socialLinks = [
  { icon: Github, href: meta.github, label: "GitHub" },
  { icon: Linkedin, href: meta.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${meta.email}`, label: "Email" },
  { icon: ExternalLink, href: meta.hfSpace, label: "HuggingFace" },
];

export function Footer() {
  return (
    <footer className="relative py-12 px-6">
      <Divider gradient className="mb-12" />
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left — Name & Role */}
          <div className="text-center md:text-left">
            <p className="font-heading font-bold text-lg text-text-primary">
              {meta.name}
            </p>
            <p className="text-sm text-text-muted mt-1">
              AI Engineer · {meta.location}
            </p>
          </div>

          {/* Center — Social Icons */}
          <div className="flex items-center gap-4">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-2 rounded-lg text-text-muted hover:text-gold hover:bg-gold/10 transition-all duration-300"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>

          {/* Right — Copyright */}
          <p className="text-xs text-text-dim text-center md:text-right">
            © {new Date().getFullYear()} {meta.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
