# Krishna Verma Portfolio — Implementation Plan

## Goal
Build a production-ready, premium portfolio website for Krishna Verma (AI Engineer at Capgemini) using **React 18, Vite 5, Three.js (R3F), Tailwind CSS 3.4, and Framer Motion 11**. The site must score **Lighthouse ≥ 90**, lazy-load all 3D content, and feel visually premium with warm gold/rose/teal accents on a near-black background.

## Key Design Decisions

> [!IMPORTANT]
> **React 18 vs 19**: The spec calls for React 18.3 with concurrent mode. The existing scaffold has React 19 — we will **downgrade to React 18.3** per spec requirements (R3F 8.x is tested against React 18).

> [!IMPORTANT]  
> **Tailwind v3.4**: We'll use Tailwind CSS 3.4 (not v4) with PostCSS, matching the spec exactly.

> [!NOTE]
> **Self-hosted fonts**: Syne and Inter variable fonts will be referenced in CSS `@font-face` rules pointing to `/public/fonts/`. The actual `.woff2` files need to be sourced separately — we'll create placeholder `@font-face` declarations and use Google Fonts CDN as a fallback for now.

## Proposed Changes

### Phase 1 — Project Setup & Configuration

#### [MODIFY] [package.json](file:///Users/krishnaverma/.gemini/antigravity/scratch/krishna-portfolio/package.json)
- Downgrade React to 18.3, add all dependencies: `@react-three/fiber`, `@react-three/drei`, `three`, `framer-motion`, `react-hook-form`, `lucide-react`, `clsx`, `tailwind-merge`, `react-router-dom`
- Add dev deps: `tailwindcss@3.4`, `postcss`, `autoprefixer`

#### [MODIFY] [vite.config.js](file:///Users/krishnaverma/.gemini/antigravity/scratch/krishna-portfolio/vite.config.js)
- Add `@` alias, manual chunks for `three` and `framer-motion`

#### [NEW] [tailwind.config.js](file:///Users/krishnaverma/.gemini/antigravity/scratch/krishna-portfolio/tailwind.config.js)
- Custom colors (gold, rose, teal, bg), fonts (Syne, Inter), custom animations

#### [NEW] [postcss.config.js](file:///Users/krishnaverma/.gemini/antigravity/scratch/krishna-portfolio/postcss.config.js)

#### [MODIFY] [index.html](file:///Users/krishnaverma/.gemini/antigravity/scratch/krishna-portfolio/index.html)
- Add font preloads, meta tags, SEO title

---

### Phase 2 — Core Architecture (styles, utils, hooks, context)

#### [NEW] src/styles/globals.css
- CSS variables, resets, `@font-face` for Syne & Inter, Tailwind directives

#### [NEW] src/styles/animations.css
- Keyframe definitions for float, pulse, gradient-shift, typing dots

#### [NEW] src/utils/cn.js — `clsx` + `tailwind-merge` helper
#### [NEW] src/utils/constants.js — Theme tokens, section IDs

#### [NEW] src/hooks/useDeviceTier.js — GPU/core detection
#### [NEW] src/hooks/useInView.js — IntersectionObserver wrapper
#### [NEW] src/hooks/useScrollProgress.js — 0–1 scroll value

#### [NEW] src/context/PerformanceContext.jsx — Device tier provider

---

### Phase 3 — Data Files

#### [NEW] src/data/meta.js — Name, tagline, socials, email
#### [NEW] src/data/skills.js — 4 skill categories
#### [NEW] src/data/experience.js — 3 roles with highlights
#### [NEW] src/data/projects.js — 3 projects with metrics
#### [NEW] src/data/certifications.js — Azure cert + services grid

---

### Phase 4 — UI Components

#### [NEW] src/components/ui/Button.jsx — Primary (gold) + ghost variants
#### [NEW] src/components/ui/Badge.jsx — Skill/tech tag chips
#### [NEW] src/components/ui/SectionLabel.jsx — "01 — Hero" eyebrow
#### [NEW] src/components/ui/GradientText.jsx — Gold→rose gradient
#### [NEW] src/components/ui/Divider.jsx — Styled separator

#### [NEW] src/components/layout/Navbar.jsx — Sticky, scroll-aware, mobile drawer
#### [NEW] src/components/layout/Footer.jsx — Links, copyright, location

---

### Phase 5 — Three.js Components

#### [NEW] src/components/three/SceneLoader.jsx — Suspense + fallback + device tier gate
#### [NEW] src/components/three/HeroCanvas.jsx — Star field + wireframe icosahedron
#### [NEW] src/components/three/SkillOrb.jsx — Rotating tag cloud (optional, skills section)

---

### Phase 6 — Sections

#### [NEW] src/sections/Hero.jsx — Full viewport, 3D canvas, name, tagline, pills, CTAs
#### [NEW] src/sections/StatsStrip.jsx — 4 stats horizontal bar
#### [NEW] src/sections/About.jsx — Brief about (or merged into Hero)
#### [NEW] src/sections/Skills.jsx — 4-quadrant bordered grid
#### [NEW] src/sections/Experience.jsx — Timeline with 3 roles
#### [NEW] src/sections/Projects.jsx — 3 project cards
#### [NEW] src/sections/Certifications.jsx — Azure cert + 6 services grid
#### [NEW] src/sections/Education.jsx — Degree + achievements
#### [NEW] src/sections/Contact.jsx — Form + links

---

### Phase 7 — Chat Widget

#### [NEW] src/components/chat/ChatWidget.jsx — Floating gold button with "KV"
#### [NEW] src/components/chat/ChatPanel.jsx — Slide-in panel with messages
#### [NEW] src/components/chat/useChatAPI.js — HuggingFace API integration hook

---

### Phase 8 — App Shell & Entry

#### [MODIFY] src/main.jsx — React 18 createRoot
#### [MODIFY] src/App.jsx — Router + Provider tree + all sections
#### [DELETE] src/App.css — Replaced by Tailwind

---

## Verification Plan

### Automated Tests
- `npm run build` — must succeed with no errors
- Bundle analysis — Three.js chunk separate, initial JS < 200KB gzipped

### Manual Verification
- `npm run dev` — visually verify all 9 sections render correctly
- Test chat widget connection to HuggingFace space
- Verify mobile responsiveness via browser dev tools
- Test device-tier fallback by throttling CPU
- Verify scroll animations trigger correctly

### Browser Testing
- Use browser subagent to navigate through all sections and verify rendering
- Capture screenshots of key sections
