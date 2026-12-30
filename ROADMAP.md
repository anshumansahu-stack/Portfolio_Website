
ROADMAP.md — Anshuman Sahu Freelance & Engineering Portfolio

Target Stack: React 19 + Vite 8 + Tailwind CSS v4 + HTML5 Canvas (Constellation Mesh) + Lucide Icons
Design Aesthetic: Deep Obsidian (#0B0F14) & Electric Emerald (#10B981)
Typography: Space Grotesk (Display/Headers) · JetBrains Mono (Subtitles/Badges/Metrics) · Inter (Body Copy)
Primary Goal: Convert Fiverr buyers and SDE recruiters within 60 seconds by showcasing live, verifiable engineering depth across VyaparDock and SeventhStump.

Phase 1: Foundation, Design Tokens & Interactive Hero (100vh)


1.1 Project Scaffolding & Font Setup

1. Initialize Vite + React + Tailwind v4 (npm create vite@latest portfolio -- --template react).
2. Import Google Fonts in index.html:
	• Space Grotesk:wght@600;700
	• JetBrains Mono:wght@400;500;600
	• Inter:wght@400;500;600
3. Configure Tailwind utility tokens in src/index.css:
	• --bg-obsidian: #0B0F14
	• --surface-card: #111821
	• --border-subtle: #1E293B
	• --accent-emerald: #10B981
	• --accent-emerald-glow: rgba(16, 185, 129, 0.16)
4. Place portfolioData.js in src/data/portfolioData.js and add your exported resume PDF at public/resume.pdf.

1.2 Constellation Canvas Background (src/components/ConstellationCanvas.jsx)

1. Build a lightweight HTML5 <canvas> particle-mesh component pinned fixed inset-0 -z-10.
2. Render ~65 low-opacity emerald/slate nodes (#10B981 / #334155) drifting at 0.15px/frame with distance-based connecting lines (maxDistance: 140px).
3. Add cursor-proximity interaction: nodes within 180px of the mouse connect softly to the pointer; disable animation automatically when prefers-reduced-motion is active.
4. Layer a fixed CSS radial gradient in the bottom-right corner (radial-gradient(circle at 88% 88%, rgba(16,185,129,0.18), transparent 55%)) to replicate the ambient corner glow.

1.3 Centered Hero Viewport (src/components/Hero.jsx)

1. Name Lockup: Render ANSHUMAN SAHU stacked on two lines in Space Grotesk Bold, uppercase, tracking-[0.22em], text-4xl sm:text-6xl md:text-7xl, #F8FAFC.
2. Role Strip: Render Full-Stack Engineer • AI Builder • Open Source Contributor in JetBrains Mono, text-xs sm:text-sm, #94A3B8.
3. 5 Circular Action Buttons (44px × 44px, border-slate-600/80 hover:border-emerald-400):
	• LinkedIn (portfolioData.personal.socials.linkedin)
	• GitHub (portfolioData.personal.socials.github)
	• Resume PDF Download (portfolioData.personal.resumePdfPath)
	• Direct Email (mailto:sahuanshuman81@gmail.com)
	• Fiverr Profile (portfolioData.personal.socials.fiverr)
4. 4-Tab Smooth-Scroll Navigation Bar:
	• Projects (#projects)
	• Services (#services)
	• Experience & Stack (#experience)
	• Hire on Fiverr (#hire — styled in #10B981 emerald text)
5. Scroll Cue: Animated downward chevron (v) anchored at bottom-8 scrolling smoothly to #proof-strip.

Phase 2: Proof Strip & Flagship Project Showcases (#projects)


2.1 High-Signal Proof Strip (src/components/ProofStrip.jsx)

Directly beneath the hero fold (border-y border-slate-800/80 bg-[#0D131A]/90 backdrop-blur), render a 4-column metric bar from portfolioData.heroMetrics:
• 295,732 — Deliveries Modeled (19 IPL Seasons)
• 31,381 — Bowler–Batter Matchup Pairs Analyzed
• 5-Tier — AI Failover Cascade (NIM → OpenRouter → Groq → Gemini → Local)
• 10⁻¹⁵ — Quantum Gate Reconstruction Fidelity (QuTiP-QIP)

2.2 Flagship Case Study Card 1: VyaparDock

Full-width dark glass card (bg-[#111821]/90 border-slate-800 rounded-2xl p-6 lg:p-10) structured for Fiverr buyers evaluating AI/SaaS engineering:
1. Header & Live Links:
	• Title: VyaparDock — AI-Powered Resume Engineering & ATS Diagnostic Platform
	• Status Badges (JetBrains Mono): Closed-Loop Career SaaS · Zero-Hallucination AI · Vector PDF Export
	• Primary CTAs: Live App ↗ (https://vercel.app) · Frontend Repo · Backend API Docs (https://onrender.com)
2. Visual Proof Slot (Interactive Tabs inside Card):
	• Tab A — System Architecture Diagram: Clean SVG/CSS flow showing React 19 Studio (Vercel) ↔ FastAPI + Motor Async (Render) ↔ MongoDB Atlas Vault + 5-Provider AI Cascade.
	• Tab B — Product Screenshots: Carousel slot for Karman-o-Meter Dual-Score Gauge, 50/50 Resume Studio with Garud Copilot, and Sandhaan Job Matcher.
3. 4-Pillar Engineering Breakdown (Grounded in README):
	• 01 · Karman-o-Meter (Deterministic NLP Engine): Multi-stage PDF extraction chain (PyMuPDF layout/plain → pdfplumber layout/plain with NFKC normalization) feeding scikit-learn TF-IDF Cosine Similarity and curated skill_terms.json JD Coverage scoring with clause-boundary protection, n-gram subsumption pruning, POS-filtered keyword gap extraction, and a live What-If simulator.
	• 02 · Garud Copilot (Zero-Hallucination 5-Tier AI Cascade): Structured JSON resume tailoring via NVIDIA NIM (qwen4-35b-a3b → gemma-3-12b-it) → OpenRouter → Groq → Gemini 2.0 Flash → deterministic local fallback with 20s → 35s → 45s progressive timeouts. Enforces a 20-key schema sanitizer, [VERIFY] anti-hallucination tags, 5-round bounded refinement, and doubly-linked Undo/Redo history.
	• 03 · Master Profile Vault & Vector PDF Studio: Google OAuth (HTTP-only HS256 JWT) powering atomic file-like resume units ($pull single-item deletes, case-insensitive unique naming, 10-to-20 slot StorageCapacityBar, bulk Clear-Storage), 3 ATS templates (Classic Serif, Modern Teal, Executive Minimal), native @media print text-selectable A4 vector PDF export, and 1-click zero-upload Re-Audit.
	• 04 · Sandhaan Job Search & 4-Stage Tracker: Live job search (Jooble → Adzuna → 31 seeded Indian listings) behind an on-demand lazy TTL cache (1800s default) with Vault skill-bag matching, atomic Save Both (Job + JD), and a 4-stage pipeline (Saved → Applied → Interviewing → Rejected/Closed).
4. Verification & Stack Footer:
	• Local Test Gates: 29-step sequential backend suite + TestClient API suite + Vite production build.
	• Stack Pills: React 19, Tailwind v4, FastAPI, Python 3.12, MongoDB Atlas (Motor), NVIDIA NIM, PyMuPDF, scikit-learn, NLTK, Google OAuth.

2.3 Flagship Case Study Card 2: SeventhStump

Full-width dark glass card highlighting large-scale data engineering, statistical modeling, and full-stack performance:
1. Header & Live Links:
	• Title: SeventhStump — Full-Stack IPL Analytics & Predictive Co-Pilot (19 Seasons)
	• Status Badges (JetBrains Mono): 1,243 Matches · 295,732 Deliveries · 28/28 Verified Benchmarks · 20/20 Tests Passing
	• Primary CTAs: Live App ↗ (https://vercel.app) · GitHub Repo (https://github.com)
2. Visual Proof Slot (Interactive Tabs inside Card):
	• Tab A — Hybrid Architecture Diagram: Offline Cricsheet Pipeline → precompute.py (28 assertions) → 6 Static JSON Bundles paired with Runtime React 19 Lazy Cache + Express 5 + MongoDB/In-Memory 60s TTL Store.
	• Tab B — Screen Showcase: Carousel slot for KPI Home Wall, Matchup "Bunny" Engine, Powerplay Inflection Curve (65.32% win rate at 150+ SR), and Over-by-Over Replay.
3. 4-Pillar Engineering Breakdown (Grounded in README):
	• 01 · Crosswalk Standardization & 28-Benchmark Contract: Reconciled two incompatible match-ID namespaces (1,044 legacy Cricbuzz IDs + 199 synthesized Cricsheet rows in a collision-free 9000001+ block) using a canonical (date, sorted team-pair) crosswalk. Enforced extras-purified formulas (strict-Q1 batting SR, bye-purged Q1b bowling economy) verified against 28/28 automated assertions at build time.
	• 02 · Empirical-Bayes H2H "Bunny" Predictor: Diagnosed chronological logistic regression on H2H features (test AUC ≈ 0.52, shipped transparently in model diagnostics) and engineered a leak-free hierarchical Beta-Bernoulli model across 31,381 bowler–batter pairs (K=10 batter vulnerability × K=6 bowler strike-rate prior → K=4 pair posterior).
	• 03 · Route-Scoped Lazy Bundles & Zero-Crash Express 5 Runtime: Served 6 precomputed JSON bundles (overview.json at 2 KB for instant first paint; deferring the 6.08 MB matchups.json via module-level Map cache + in-flight deduplication). Express 5 adds 60s TTL live scorecard caching (with offline preview fallback), over-by-over replay with heuristic win-probability overlays, and POST /api/ask natural-language route filtering.
	• 04 · Idempotent Post-Match Retrain Loop & 3-Gate QA: Built sync_cricsheet.py (POST /api/retrain/sync + cron) with composite-key deduplication, schema-frozen CSV appends, and automated CHANGELOG.md updates. Verified across 20/20 tests (9 Playwright E2E + 5 Express API + 6 synthetic ingestion tests with SHA-256 byte-exact restore).
4. Verification & Stack Footer:
	• Stack Pills: React 19, Vite 8, Express 5, MongoDB / Mongoose 8, Python, pandas, scikit-learn, Recharts 3, Playwright, node:test.

Phase 3: Fiverr Freelance Services Grid (#services)

Render a 3-column Bento grid (grid-cols-1 md:grid-cols-3 gap-6) directly from portfolioData.freelanceServices, upgrading each card with concrete proof references from your READMEs:

Card	Service Title	Anchor Proof Point	Deliverables Checklist	CTA
01	Full-Stack MERN / FastAPI Web Application	Proven in VyaparDock & SeventhStump	• Responsive React 19 + Tailwind CSS frontend
• Node/Express 5 or FastAPI REST API + MongoDB
• Google OAuth / HTTP-only JWT auth & rate-limit caching
• Production deployment on Vercel & Render	Order on Fiverr →
02	AI / LLM Feature Integration & Failover Pipelines	Proven in Garud Copilot	• Multi-provider LLM cascade (NVIDIA NIM, OpenRouter, Groq, Gemini)
• Deterministic JSON schema sanitization & anti-hallucination guards
• Local fallback synthesis for zero-downtime UX
• FastAPI backend with interactive /docs	Order on Fiverr →
03	Data Pipeline, Statistical Modeling & Analytics Dashboard	Proven in SeventhStump (295K+ rows)	• Schema-verified Python ETL & composite-key deduplication
• Empirical-Bayes / scikit-learn modeling & NLP scoring
• Interactive Recharts / Streamlit dashboards with lazy caching
• Automated E2E & API test suites (Playwright / node:test)	Order on Fiverr →

Phase 3: Fiverr Freelance Services Grid (#services)Export to Sheets

Phase 4: Experience, Open Source & Technical Stack (#experience)

Use an asymmetric 2-column layout (lg:grid-cols-12 gap-8):

4.1 Left Column (lg:col-span-7) — Open Source, Research & Education

1. Open Source Contributor — NumFOCUS / QuTiP-QIP (Feb 2026 – Present · Remote)
	• Highlight merged PRs (PR #400 circuit simulator histogram threshold/top_m filtering; PR #324 duration type hints & compiler fixes).
	• Highlight maintainer-accepted OracleGate implementation achieving 10⁻¹⁵ reconstruction fidelity and DRAG pulse-shaping corrections for hardware leakage suppression.
2. Research Intern — Quantum Image Processing, NIT Warangal (2025 – Present)
	• Highlight IBM Quantum hardware execution (Deutsch-Jozsa, NEQR image representation & transformations) and co-authored peer-reviewed manuscript on multiresolution quantum image watermarking.
3. Education & Leadership Card (Compact Footer Strip):
	• NIT Warangal — B.Tech Chemical Engineering, Minor in Computer Science & Engineering (CGPA: 7.59, 2023 – Present).
	• Highlights: District Topper Class X (96.67%) & Class XII (94%), UG Representative at Technical Society & Film/Music Society, NITW.

4.2 Right Column (lg:col-span-5) — Categorized Engineering Stack

Render 5 compact, high-contrast cards (bg-[#111821]/80 border-slate-800 p-4 rounded-xl) mapped from portfolioData.skills:
1. Languages: C++, Python, JavaScript (ES2024), TypeScript, SQL
2. Frontend: React 19, Vite 8, Tailwind CSS v4, Recharts 3, React Hook Form, Streamlit
3. Backend & Databases: FastAPI, Node.js, Express 5, MongoDB (Motor / Mongoose), PostgreSQL, SQLAlchemy, Google OAuth / JWT, PyMuPDF
4. AI, NLP & Quantum: NVIDIA NIM (Qwen / Gemma), OpenRouter / Groq / Gemini, RAG, scikit-learn, NLTK, Pandas, QuTiP-QIP, Qiskit
5. Testing, DevOps & Cloud: Playwright (E2E), node:test, FastAPI TestClient, Git/GitHub, Linux, Vercel, Render

Phase 5: Conversion Footer (#hire), Assets & Pre-Launch QA


5.1 Hire on Fiverr CTA Section (src/components/HireSection.jsx)

1. Centered obsidian card with subtle emerald border glow (border-emerald-500/40 shadow-[0_0_50px_rgba(16,185,129,0.12)]).
2. Status Pill: Pulsing green dot + Available for Fiverr Projects & SDE Roles.
3. Headline: "Need a production full-stack app, grounded AI integration, or custom analytics pipeline?"
4. Action Row:
	• Primary Button (bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold): Hire Me on Fiverr ↗ (links to portfolioData.personal.socials.fiverr).
	• Secondary Button (border-slate-700 hover:border-emerald-400): Copy Email (sahuanshuman81@gmail.com) with instant "Copied!" toast feedback.
	• Tertiary Link: Download Resume (PDF).

5.2 Pre-Deployment Checklist (TODOs from portfolioData.js)

• Add your Fiverr profile/gig URL to portfolioData.personal.socials.fiverr.
• Export your latest LaTeX resume to public/resume.pdf.
• Capture 2–3 high-resolution dark-mode screenshots (or short GIFs) each for VyaparDock and SeventhStump and place them in public/projects/.
• Configure custom domain / Vercel deployment (anshumansahu.vercel.app) and update portfolioData.personal.socials.portfolio.
• Verify mobile responsiveness (375px width), Lighthouse Performance ≥ 95, and prefers-reduced-motion canvas behavior.

---

## Phase 6: Interactive Mouse-Reactive Constellation Engine (`ConstellationCanvas.jsx`)
*Implemented after all core sections and content are finalized so frame budgets remain locked at 60 FPS.*

### 6.1 Multi-Layer Cursor Physics (Magnetic Orbit + Repulsion Core)
Instead of a basic line-to-cursor tether, give the constellation dual-zone physics around `(mouse.x, mouse.y)`:
1.  **Outer Attraction Zone (`radius: 220px`):** Nodes inside this ring experience a soft spring pull toward the cursor (`force = (1 - dist / 220) * 0.035`), causing nearby constellations to subtly warp and cluster around the pointer.
2.  **Inner Repulsion Core (`radius: 55px`):** Nodes closer than `55px` are gently pushed outward (`force = -0.08`), creating a clean, readable halo directly under the pointer where nodes orbit smoothly instead of colliding.
3.  **Velocity Damping (`0.94` friction):** Every node retains momentum and smoothly glides back to its baseline drift vector once the cursor moves away.

### 6.2 Dynamic Emerald Illumination & Synaptic Filaments
1.  **Node Ignition:** Baseline nodes render at `1.5px` radius in muted slate (`rgba(148, 163, 184, 0.35)`). Within `200px` of the pointer, nodes smoothly interpolate toward `#10B981` (Electric Emerald), scale up to `3.2px`, and render a soft radial aura (`shadowBlur = 12`, `shadowColor = '#10B981'`).
2.  **Cursor Web Tethers:** Draw tapered emerald filaments (`lineWidth: 0.85`, alpha inversely proportional to distance) from the cursor to the nearest 6–8 nodes, forming a live geometric triangulation around the pointer.
3.  **Click / Tap Pulse Wave:** On `window` click, emit an expanding circular shockwave (`radius: 0 → 320px`, `opacity: 0.45 → 0`) that briefly brightens every node it passes and imparts a subtle outward ripple impulse.

### 6.3 Performance & Accessibility Guardrails
1.  **Pointer Event Pass-Through:** Keep `pointer-events-none` on the `<canvas>` and listen to `window.addEventListener('mousemove', ...)` so buttons, project cards, and links remain 100% clickable.
2.  **Mobile & Reduced-Motion Support:** Disable mouse-tracking on touch-only viewports (`matchMedia('(pointer: coarse)')`) and freeze particle motion if `prefers-reduced-motion: reduce` is enabled.
3.  **DPR Scaling:** Scale canvas backing store by `Math.min(window.devicePixelRatio, 2)` for crisp 1px geometry on Retina/4K displays without overtaxing GPU fill rate.
