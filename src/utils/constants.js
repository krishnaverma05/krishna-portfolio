/**
 * Theme tokens and constants used across the application.
 */

export const SECTION_IDS = {
  hero: "hero",
  stats: "stats",
  skills: "skills",
  experience: "experience",
  projects: "projects",
  certifications: "certifications",
  education: "education",
  contact: "contact",
};

export const NAV_LINKS = [
  { label: "Skills", href: `#${SECTION_IDS.skills}` },
  { label: "Experience", href: `#${SECTION_IDS.experience}` },
  { label: "Projects", href: `#${SECTION_IDS.projects}` },
  { label: "Certifications", href: `#${SECTION_IDS.certifications}` },
  { label: "Contact", href: `#${SECTION_IDS.contact}` },
];

export const THEME_COLORS = {
  gold: { bg: "bg-gold-muted", text: "text-gold", border: "border-gold/20" },
  rose: { bg: "bg-rose-muted", text: "text-rose", border: "border-rose/20" },
  teal: { bg: "bg-teal-muted", text: "text-teal", border: "border-teal/20" },
  indigo: { bg: "bg-indigo-muted", text: "text-indigo", border: "border-indigo/20" },
};

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
};
