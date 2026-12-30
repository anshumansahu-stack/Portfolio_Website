// portfolioData.js
// Single-source-of-truth data module for portfolio templates (React + Tailwind).
// Grounded strictly in the verified resume and official academic scorecards
// (CBSE Class X, CHSE Class XII, JEE Main 2022). Case-study fields
// (badges, architecture, pillars, stackPills, screenshots, testGates) feed
// ProjectCaseStudy.jsx and are preserved from the ROADMAP spec.

export const portfolioData = {
  personal: {
    name: "Anshuman Sahu",
    tagline:
      "Building grounded AI products and full-stack platforms — from ATS diagnostic engines to cricket analytics at scale.",
    roles: [
      "Full-Stack Engineer",
      "AI Builder",
      "Open Source Contributor",
      "Quantum Computing Researcher",
    ],
    location: "Warangal, Telangana, India", // NIT Warangal per resume
    availability: "Available for Fiverr & SDE Roles", // ROADMAP §5.1.2 pill text
    bio:
      "B.Tech Chemical Engineering student (Minor: Computer Science & Engineering) at NIT Warangal with an open-source contributor track record at NumFOCUS / QuTiP-QIP and a research background in quantum image processing. I build full-stack, AI-powered products like VyaparDock and SeventhStump — from FastAPI/MongoDB pipelines to React frontends deployed on Vercel and Render.",
    resumePdfPath: "/resume.pdf", // TODO: place the exported resume PDF at public/resume.pdf
    socials: {
      email: "sahuanshuman81@gmail.com",
      github: "https://github.com/anshumansahu-stack",
      linkedin: "https://www.linkedin.com/in/anshuman-sahu-a9799b2b4/",
      fiverr: "", // TODO: Add Fiverr profile URL
      portfolio: "", // TODO: Add deployed portfolio URL
    },
  },

  projects: [
    {
      id: "vyapar-dock",
      title: "VyaparDock",
      subtitle: "AI-Powered Resume Engineering & ATS Diagnostic Platform",
      featured: true,
      period: "", // TODO: project duration not specified in the resume
      summary:
        "Closed-loop career platform combining deterministic NLP resume diagnostics, a zero-hallucination 5-provider AI copilot, atomic vault storage, and text-selectable vector PDF export.",
      highlights: [
        "NLP Diagnostic Engine (Karman-o-Meter): built a FastAPI/Python pipeline (PyMuPDF, pdfplumber, scikit-learn, NLTK) with multi-stage PDF fallback, n-gram subsumption pruning, and POS-filtered gap analysis to compute dual Cosine Similarity and JD Coverage scores.",
        "Vault, QuickCraft & Job Pipeline: engineered Google OAuth (JWT HTTP-only cookies), atomic Motor/MongoDB CRUD (up to 20-slot storage), a split-screen assembler with two-way state sync, and a 4-stage job tracker (Sandhaan) with Jooble/Adzuna lazy TTL caching.",
        "Grounded AI Copilot (Garud) & Vector Export: shipped a zero-hallucination NVIDIA NIM (Qwen/Gemma) → OpenRouter → Groq → Gemini → local fallback cascade with canonical skill sanitization, doubly-linked undo/redo history, and unscaled vector PDF templates (@media print) deployed on Render and Vercel.",
      ],
      techStack: [
        "React 19",
        "Tailwind CSS v4",
        "FastAPI",
        "MongoDB",
        "NVIDIA NIM",
        "PyMuPDF",
        "scikit-learn",
        "NLTK",
        "JWT",
        "Motor",
      ],
      liveUrl: "https://vyapar-dock.vercel.app/",
      githubUrl: "https://github.com/anshumansahu-stack/VyaparDock",
      // Phase 2 — case-study data (ROADMAP.md §2.2)
      badges: [
        "Closed-Loop Career SaaS",
        "Zero-Hallucination AI",
        "Vector PDF Export",
      ],
      docsUrl:
        "", // TODO: Backend API Docs URL not provided (ROADMAP placeholder https://onrender.com)
      testGates:
        "Local Test Gates: 29-step sequential backend suite + TestClient API suite + Vite production build.",
      stackPills: [
        "React 19",
        "Tailwind v4",
        "FastAPI",
        "Python 3.12",
        "MongoDB Atlas (Motor)",
        "NVIDIA NIM",
        "PyMuPDF",
        "scikit-learn",
        "NLTK",
        "Google OAuth",
      ],
      architecture: [
        { label: "React 19 Studio", sub: "Vercel", connector: "↔" },
        { label: "FastAPI + Motor Async", sub: "Render", connector: "↔" },
        { label: "MongoDB Atlas Vault", sub: "", connector: "↔" },
        {
          label: "5-Provider AI Cascade",
          sub: "NIM → OpenRouter → Groq → Gemini → Local",
          connector: "",
        },
      ],
      // TODO (ROADMAP §5.2): capture screenshots into public/projects/ and set src
      screenshots: [
        { title: "Karman-o-Meter Dual-Score Gauge", src: "" },
        { title: "50/50 Resume Studio with Garud Copilot", src: "" },
        { title: "Sandhaan Job Matcher", src: "" },
      ],
      pillars: [
        {
          num: "01",
          title: "Karman-o-Meter (Deterministic NLP Engine)",
          text: "Multi-stage PDF extraction chain (PyMuPDF layout/plain → pdfplumber layout/plain with NFKC normalization) feeding scikit-learn TF-IDF Cosine Similarity and curated skill_terms.json JD Coverage scoring with clause-boundary protection, n-gram subsumption pruning, POS-filtered keyword gap extraction, and a live What-If simulator.",
        },
        {
          num: "02",
          title: "Garud Copilot (Zero-Hallucination 5-Tier AI Cascade)",
          text: "Structured JSON resume tailoring via NVIDIA NIM (qwen4-35b-a3b → gemma-3-12b-it) → OpenRouter → Groq → Gemini 2.0 Flash → deterministic local fallback with 20s → 35s → 45s progressive timeouts. Enforces a 20-key schema sanitizer, [VERIFY] anti-hallucination tags, 5-round bounded refinement, and doubly-linked Undo/Redo history.",
        },
        {
          num: "03",
          title: "Master Profile Vault & Vector PDF Studio",
          text: "Google OAuth (HTTP-only HS256 JWT) powering atomic file-like resume units ($pull single-item deletes, case-insensitive unique naming, 10-to-20 slot StorageCapacityBar, bulk Clear-Storage), 3 ATS templates (Classic Serif, Modern Teal, Executive Minimal), native @media print text-selectable A4 vector PDF export, and 1-click zero-upload Re-Audit.",
        },
        {
          num: "04",
          title: "Sandhaan Job Search & 4-Stage Tracker",
          text: "Live job search (Jooble → Adzuna → 31 seeded Indian listings) behind an on-demand lazy TTL cache (1800s default) with Vault skill-bag matching, atomic Save Both (Job + JD), and a 4-stage pipeline (Saved → Applied → Interviewing → Rejected/Closed).",
        },
      ],
    },
    {
      id: "seventhstump",
      title: "SeventhStump",
      subtitle: "Full-Stack IPL Analytics & Predictive Co-Pilot",
      featured: true,
      period: "", // TODO: project duration not specified in the resume
      summary:
        "Full-stack IPL analytics workspace with an empirical-Bayes matchup model over 19 seasons of ball-by-ball data, route-scoped lazy JSON bundles, and automated Cricsheet retraining.",
      highlights: [
        "Data Pipeline & Empirical-Bayes H2H Model: standardized 19 seasons of ball-by-ball cricket data (1,243 matches, 295,732 deliveries) via a (date, canonical team-pair) crosswalk with 28 self-verifying benchmarks; shipped a hierarchical Beta-Bernoulli matchup model across 31,381 bowler–batter pairs after chronological logistic-regression diagnostics (AUC ≈ 0.52) flagged sparse-sample variance.",
        "Hybrid Static-Bundle & MERN Runtime: architected route-scoped lazy JSON caching (deferring the 6.08 MB matchup graph) alongside an Express 5 + MongoDB/in-memory cache layer (60s TTL) supporting live API rate-limit protection, over-by-over historical match replay, and natural-language query routing (POST /api/ask).",
        "Automated Post-Match Sync & Verification: built an idempotent Cricsheet ingestion loop (sync_cricsheet.py) with composite-key deduplication and verified end-to-end integrity across 20 automated Playwright, node:test, and synthetic ingestion tests; deployed across Render and Vercel.",
      ],
      techStack: [
        "React 19",
        "Vite 8",
        "Express 5",
        "MongoDB",
        "Python",
        "Recharts 3",
        "Playwright",
        "node:test",
      ],
      liveUrl: "https://seventhstump.vercel.app/",
      githubUrl: "https://github.com/anshumansahu-stack/SeventhStump",
      // Phase 2 — case-study data (ROADMAP.md §2.3)
      badges: [
        "1,243 Matches",
        "295,732 Deliveries",
        "28/28 Verified Benchmarks",
        "20/20 Tests Passing",
      ],
      stackPills: [
        "React 19",
        "Vite 8",
        "Express 5",
        "MongoDB / Mongoose 8",
        "Python",
        "pandas",
        "scikit-learn",
        "Recharts 3",
        "Playwright",
        "node:test",
      ],
      architecture: [
        { label: "Offline Cricsheet Pipeline", sub: "", connector: "→" },
        { label: "precompute.py", sub: "28 assertions", connector: "→" },
        { label: "6 Static JSON Bundles", sub: "", connector: "→" },
        {
          label: "React 19 Lazy Cache + Express 5",
          sub: "MongoDB / In-Memory 60s TTL store",
          connector: "",
        },
      ],
      // TODO (ROADMAP §5.2): capture screenshots into public/projects/ and set src
      screenshots: [
        { title: "KPI Home Wall", src: "" },
        { title: "Matchup “Bunny” Engine", src: "" },
        {
          title: "Powerplay Inflection Curve (65.32% win rate at 150+ SR)",
          src: "",
        },
        { title: "Over-by-Over Replay", src: "" },
      ],
      pillars: [
        {
          num: "01",
          title: "Crosswalk Standardization & 28-Benchmark Contract",
          text: "Reconciled two incompatible match-ID namespaces (1,044 legacy Cricbuzz IDs + 199 synthesized Cricsheet rows in a collision-free 9000001+ block) using a canonical (date, sorted team-pair) crosswalk. Enforced extras-purified formulas (strict-Q1 batting SR, bye-purged Q1b bowling economy) verified against 28/28 automated assertions at build time.",
        },
        {
          num: "02",
          title: "Empirical-Bayes H2H “Bunny” Predictor",
          text: "Diagnosed chronological logistic regression on H2H features (test AUC ≈ 0.52, shipped transparently in model diagnostics) and engineered a leak-free hierarchical Beta-Bernoulli model across 31,381 bowler–batter pairs (K=10 batter vulnerability × K=6 bowler strike-rate prior → K=4 pair posterior).",
        },
        {
          num: "03",
          title: "Route-Scoped Lazy Bundles & Zero-Crash Express 5 Runtime",
          text: "Served 6 precomputed JSON bundles (overview.json at 2 KB for instant first paint; deferring the 6.08 MB matchups.json via module-level Map cache + in-flight deduplication). Express 5 adds 60s TTL live scorecard caching (with offline preview fallback), over-by-over replay with heuristic win-probability overlays, and POST /api/ask natural-language route filtering.",
        },
        {
          num: "04",
          title: "Idempotent Post-Match Retrain Loop & 3-Gate QA",
          text: "Built sync_cricsheet.py (POST /api/retrain/sync + cron) with composite-key deduplication, schema-frozen CSV appends, and automated CHANGELOG.md updates. Verified across 20/20 tests (9 Playwright E2E + 5 Express API + 6 synthetic ingestion tests with SHA-256 byte-exact restore).",
        },
      ],
    },
  ],
  experience: [
    {
      role: "Open Source Contributor",
      organization: "NumFOCUS / QuTiP-QIP",
      location: "Remote",
      period: "Feb 2026 – Present",
      type: "Open Source",
      highlights: [
        "Merged PRs: PR #400 — added `threshold` and `top_m` filtering options for histogram generation in the circuit simulator; PR #324 — documentation fix (harmonized Instruction duration type hints, fixed GateCompiler typos).",
        "OracleGate: PR accepted for implementation by maintainer (BoxiLi); currently paused pending a major architectural reconstruction in the library.",
        "Numerical Optimization: achieved 10⁻¹⁵ reconstruction fidelity across stress tests on the OracleGate unitary matrix generation and pulse-shaping logic.",
        "Physical Realism: applied DRAG (Derivative Removal by Adiabatic Gate) corrections to Gaussian/Hann envelopes for leakage suppression on hardware.",
      ],
      techStack: ["Python", "QuTiP", "Quantum Pulse Simulation"],
    },
    {
      role: "Research Intern",
      organization: "Quantum Image Processing — NIT Warangal",
      location: "Warangal, India", // NIT Warangal per resume
      period: "2025 – Present",
      type: "Research Internship",
      highlights: [
        "Learned quantum computing fundamentals; implemented Deutsch's and Deutsch-Jozsa's algorithms on IBM Quantum hardware; spent a dedicated week studying noise types (decoherence, infidelity, and others) and implementing noise elimination techniques.",
        "Studied image representation models FRQI and NEQR; implemented NEQR on IBM Quantum hardware, including image negative computation and image flipping along multiple axes.",
        "Co-authored paper on quantum image watermarking extraction from multiresolution image using NEQR; manuscript currently under peer review.",
      ],
      techStack: ["Qiskit", "IBMQ", "Quantum Image Processing"],
    },
  ],
  // Verified against official academic scorecards (CHSE Class XII, CBSE Class X,
  // JEE Main 2022 percentile report) — rendered by EducationSection.jsx (#education)
  education: [
    {
      id: "nitw",
      institution: "National Institute of Technology Warangal",
      degree:
        "B.Tech in Chemical Engineering (Minor: Computer Science & Engineering)",
      period: "2023 – Present",
      score: "CGPA: 7.59",
      highlights: [
        "UG Representative, Technical Society, NITW",
        "UG Representative, Film and Music Society, NITW",
      ],
      coursework: [
        "Data Structures",
        "Algorithms",
        "OOP",
        "TCP/IP Fundamentals",
      ], // drawn from the resume's "Core CS" skills line
    },
    {
      id: "jee-main",
      institution: "National Testing Agency (NTA) — JEE Main 2022",
      degree: "Paper-1 (B.E./B.Tech.)",
      period: "2022",
      score: "97.02%ile · CRL 26,986",
      highlights: [
        "Chemistry: 97.62%ile · Physics: 94.59%ile · Mathematics: 93.18%ile",
        "Qualified for JEE (Advanced) 2022",
      ],
      coursework: [],
    },
    {
      id: "class-12",
      institution: "Vikram Dev Higher Secondary School, Jeypore, Koraput",
      degree: "CHSE-Odisha, Class XII (Science Stream)",
      period: "2022",
      score: "94.0% (564 / 600)",
      highlights: [
        "District Topper — Class XII (94%)",
        "100 / 100 in Mathematics · 96 / 100 in Physics, Chemistry & Statistics",
      ],
      coursework: [],
    },
    {
      id: "class-10",
      institution: "St. Xavier's High School, New Colony, Rayagada / Jeypore",
      degree: "CBSE, Class X",
      period: "2020",
      score: "96.67% (580 / 600)",
      highlights: [
        "District Topper — Class X (96.67%)",
        "100 / 100 in Mathematics · 98 / 100 in Odia · 97 / 100 in English & Marketing",
      ],
      coursework: [],
    },
  ],

  // Phase 4 — aligned with ROADMAP.md §4.2 categorized engineering stack
  skills: {
    languages: ["C++", "Python", "JavaScript", "TypeScript", "SQL"],
    frontend: ["React", "Tailwind CSS", "Recharts", "Streamlit"],
    backendAndDatabases: [
      "Node.js",
      "Express.js",
      "MongoDB (MERN Stack)",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Database Migrations",
      "Argon2 (Auth)",
      "PyMuPDF",
      "REST APIs",
    ],
    aiAndDataScience: [
      "LLM APIs (NVIDIA NIM, Mistral, Qwen)",
      "Retrieval-Augmented Generation (RAG)",
      "Whisper",
      "Prompt Engineering",
      "scikit-learn",
      "Pandas",
      "NLTK",
      "Pulse-Level Simulation",
      "QuTiP-QIP",
      "Qiskit",
      "IBMQ",
    ],
    toolsAndPlatforms: [
      "Git/GitHub",
      "GitHub Actions (CI/CD)",
      "Playwright",
      "Linux",
      "Unit Testing",
      "Vercel",
      "Render",
      "Streamlit Cloud",
    ],
  },

  achievements: [
    "JEE Main 2022: 97.02 Percentile (CRL 26,986)",
    "District Topper: Class X (96.67%) & Class XII (94%)",
    "100/100 in Mathematics in both Class X (CBSE) and Class XII (CHSE)",
    "UG Representative, Technical Society & Film and Music Society, NITW",
  ],
  // Phase 3 — upgraded per ROADMAP.md Phase 3 services-grid table
  freelanceServices: [
    {
      id: "fullstack-mern-app",
      title: "Full-Stack MERN / FastAPI Web Application",
      description:
        "I will build a production-ready full-stack web application using React + Tailwind CSS with Node.js/Express or FastAPI and MongoDB — complete with OAuth/JWT authentication, caching, and deployment to Vercel or Render.",
      deliverables: [
        "Responsive React + Tailwind CSS frontend",
        "Node.js / Express.js or FastAPI REST API with MongoDB",
        "Secure authentication (Google OAuth / JWT, Argon2)",
        "Deployment to Vercel and/or Render",
      ],
      techTags: ["React", "Tailwind CSS", "FastAPI", "Node.js", "MongoDB"],
    },
    {
      id: "ai-llm-feature",
      title: "AI / LLM Feature Integration & Failover Pipelines",
      description:
        "I will integrate grounded AI features into your product using multi-provider LLM APIs (NVIDIA NIM, OpenRouter, Groq, Gemini) with deterministic JSON sanitization, anti-hallucination guards, and local fallbacks.",
      deliverables: [
        "Multi-provider LLM cascade (NVIDIA NIM / OpenRouter / Groq / Gemini)",
        "RAG pipeline & deterministic JSON schema sanitization",
        "Anti-hallucination validation & local fallback handling",
        "FastAPI Python backend with interactive documentation",
      ],
      techTags: ["Python", "FastAPI", "NVIDIA NIM", "RAG", "Prompt Engineering"],
    },
    {
      id: "data-pipeline-analytics",
      title: "Data Pipeline & Analytics Dashboard",
      description:
        "I will standardize and model large datasets (19 seasons / 295K+ deliveries scale proven in SeventhStump) and deliver interactive analytics dashboards with Recharts or Streamlit — including automated ingestion and test suites.",
      deliverables: [
        "Automated data ingestion & deduplication scripts (Python)",
        "Statistical/ML modeling (scikit-learn, Pandas)",
        "Interactive charts with Recharts or Streamlit",
        "Automated test suite (Playwright / node:test)",
      ],
      techTags: ["Python", "Pandas", "scikit-learn", "Recharts", "Streamlit"],
    },
  ],
};

export default portfolioData;