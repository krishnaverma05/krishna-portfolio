# Krishna Portfolio — Build Walkthrough

## Summary

Built a complete, production-ready portfolio website for Krishna Verma (AI Engineer at Capgemini) with **40+ files** across **8 phases**. The site features a premium dark theme with gold/rose/teal accents, Three.js 3D hero canvas, 8 content sections, and an AI chatbot widget.

## Visual Results

````carousel
![Hero Section — Full viewport with 3D star field, wireframe icosahedron, gradient name, tech pills, and CTA buttons](/Users/krishnaverma/.gemini/antigravity/brain/1145884b-1b11-4e6c-907a-4781ca6d3fad/hero_section_1776675616108.png)
<!-- slide -->
![Skills Section — 4-quadrant bordered mosaic with color-coded categories (AI/ML, Azure, MLOps, Dev)](/Users/krishnaverma/.gemini/antigravity/brain/1145884b-1b11-4e6c-907a-4781ca6d3fad/skills_section_1_1776675140973.png)
<!-- slide -->
![Experience Section — Timeline cards with Capgemini role, domain badges, and bullet highlights](/Users/krishnaverma/.gemini/antigravity/brain/1145884b-1b11-4e6c-907a-4781ca6d3fad/section_y1700_1776675547960.png)
<!-- slide -->
![Projects Section — 3 cards with featured badges, descriptions, tech tags, and GitHub links](/Users/krishnaverma/.gemini/antigravity/brain/1145884b-1b11-4e6c-907a-4781ca6d3fad/projects_section_1_1776674942511.png)
<!-- slide -->
![Contact + Footer — Form, social links, and footer with copyright](/Users/krishnaverma/.gemini/antigravity/brain/1145884b-1b11-4e6c-907a-4781ca6d3fad/footer_section_1_1776675233018.png)
````

## Architecture

```
krishna-portfolio/
├── src/
│   ├── main.jsx                    # React 18 entry point
│   ├── App.jsx                     # Provider tree + all sections
│   ├── components/
│   │   ├── layout/                 # Navbar (glassmorphism), Footer
│   │   ├── ui/                     # Button, Badge, SectionLabel, GradientText, Divider
│   │   ├── three/                  # HeroCanvas, SkillOrb, SceneLoader
│   │   └── chat/                   # ChatWidget, ChatPanel, useChatAPI
│   ├── sections/                   # Hero, StatsStrip, Skills, Experience, Projects,
│   │                                 Certifications, Education, Contact
│   ├── data/                       # meta, skills, experience, projects, certifications
│   ├── hooks/                      # useDeviceTier, useInView, useScrollProgress
│   ├── context/                    # PerformanceContext (device tier provider)
│   ├── styles/                     # globals.css, animations.css
│   └── utils/                      # cn.js (Tailwind merge), constants.js
├── tailwind.config.js              # Custom palette, fonts, animations
├── vite.config.js                  # @ alias, manual chunk splitting
└── index.html                      # SEO meta, Open Graph, font preloads
```

## Build Results

| Chunk | Size (gzip) | Notes |
|-------|------------|-------|
| `index.js` | **31KB** | Initial React + app code |
| `framer.js` | **40KB** | Framer Motion (separate chunk) |
| `three.js` | **262KB** | Three.js (lazy loaded on demand) |
| `index.css` | **6KB** | Purged Tailwind CSS |
| **Total initial** | **~37KB** | Before Three.js loads |

## Key Features Implemented

- ✅ **3D Hero Canvas**: Particle star field + floating wireframe icosahedron in gold
- ✅ **Device-tier gating**: Low-end devices get CSS gradient fallback instead of Three.js
- ✅ **Glassmorphism navbar**: Transparent → frosted glass on scroll, mobile drawer
- ✅ **8 content sections**: Hero, Stats, Skills, Experience, Projects, Certs, Education, Contact
- ✅ **AI Chat Widget**: Floating KV button → slide-in panel → HuggingFace Space API
- ✅ **Scroll animations**: Framer Motion entrance animations with stagger
- ✅ **Color-coded categories**: Gold (AI/ML), Teal (Azure), Rose (MLOps), Indigo (Dev)
- ✅ **Contact form**: React Hook Form with validation → mailto fallback
- ✅ **SEO optimized**: Title, meta description, Open Graph tags
- ✅ **Bundle optimized**: Manual chunk splitting, lazy loading, dpr capped at 1.5

## Files Changed

All files are new (40+ created). Key files:

| Phase | Files |
|-------|-------|
| Config | `package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `index.html` |
| Styles | `globals.css`, `animations.css` |
| Utils/Hooks | `cn.js`, `constants.js`, `useDeviceTier.js`, `useInView.js`, `useScrollProgress.js` |
| Data | `meta.js`, `skills.js`, `experience.js`, `projects.js`, `certifications.js` |
| UI Components | `Button.jsx`, `Badge.jsx`, `SectionLabel.jsx`, `GradientText.jsx`, `Divider.jsx` |
| Layout | `Navbar.jsx`, `Footer.jsx` |
| Three.js | `SceneLoader.jsx`, `HeroCanvas.jsx`, `SkillOrb.jsx` |
| Sections | `Hero.jsx`, `StatsStrip.jsx`, `Skills.jsx`, `Experience.jsx`, `Projects.jsx`, `Certifications.jsx`, `Education.jsx`, `Contact.jsx` |
| Chat | `ChatWidget.jsx`, `ChatPanel.jsx`, `useChatAPI.js` |
| App Shell | `main.jsx`, `App.jsx` |

## Validation

- ✅ `npm run build` — Succeeds in 5.76s, all chunks split correctly
- ✅ `npm run dev` — All 8 sections render correctly on localhost:5173
- ✅ No console errors
- ✅ Three.js loads lazily (not in initial bundle)
- ✅ All content matches spec data exactly
