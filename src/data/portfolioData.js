// portfolioData.js
// Single-source-of-truth data module for portfolio templates (React + Tailwind).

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
    location: "Warangal, Telangana, India",
    availability: "Available for Freelance & SDE Roles",
    bio: "B.Tech Chemical Engineering student (Minor: Computer Science & Engineering) at NIT Warangal with an open-source contributor track record at NumFOCUS / QuTiP-QIP and a research background in quantum image processing. I build full-stack, grounded AI products like VyaparDock and SeventhStump — from FastAPI/MongoDB pipelines to React frontends deployed on Vercel and Render.",
    resumePdfPath: "/resume.pdf",
    socials: {
      email: "sahuanshuman81@gmail.com",
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      fiverr: "", // Keep empty until gig is live; UI falls back cleanly to "Email me"
      portfolio: "",
    },
  },

  projects: [
    {
      id: "vyapar-dock",
      title: "VyaparDock",
      subtitle: "AI-Powered Resume Engineering & ATS Diagnostic Platform",
      featured: true,
      problemSolved:
        "Job seekers face opaque ATS rejections and waste hours manually rewriting resumes for every role—while generic AI writers often invent fake experience. VyaparDock audits resume-to-JD alignment deterministically, tailors bullets strictly from existing facts, and exports text-selectable vector PDFs in one closed loop.",
      screenshotPath: "/projects/vyapardock-preview.png",
      screenshotAlt: "VyaparDock resume audit and grounded AI tailoring workspace",
      summary:
        "Closed-loop career platform combining deterministic NLP resume diagnostics, a grounded 5-provider AI copilot, atomic vault storage, and text-selectable vector PDF export.",
      highlights: [
        "NLP Diagnostic Engine (Karman-o-Meter): built a FastAPI/Python pipeline (PyMuPDF, pdfplumber, scikit-learn, NLTK) with multi-stage PDF fallback, n-gram subsumption pruning, and POS-filtered gap analysis to compute dual Cosine Similarity and JD Coverage scores.",
        "Vault, QuickCraft & Job Pipeline: engineered Google OAuth (JWT HTTP-only cookies), atomic Motor/MongoDB CRUD (up to 20-slot storage), a split-screen assembler with two-way state sync, and a 4-stage job tracker (Sandhaan) with Jooble/Adzuna lazy TTL caching.",
        "Grounded AI Copilot (Garud) & Vector Export: shipped a grounded NVIDIA NIM (Qwen/Gemma) → OpenRouter → Groq → Gemini → local fallback cascade with canonical skill sanitization, doubly-linked undo/redo history, and unscaled vector PDF templates (@media print) deployed on Render and Vercel.",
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
      ],
      liveUrl: "https://vercel.app",
      githubUrl: "https://github.com",
      backendDocsUrl: "https://onrender.com",
      // Technical-details payload (rendered behind the collapsible toggle)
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
      pillars: [
        {
          num: "01",
          title: "Karman-o-Meter (Deterministic NLP Engine)",
          text: "Multi-stage PDF extraction chain (PyMuPDF layout/plain → pdfplumber layout/plain with NFKC normalization) feeding scikit-learn TF-IDF Cosine Similarity and curated skill_terms.json JD Coverage scoring with clause-boundary protection, n-gram subsumption pruning, POS-filtered keyword gap extraction, and a live What-If simulator.",
        },
        {
          num: "02",
          title: "Garud Copilot (Grounded 5-Tier AI Cascade)",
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
      problemSolved:
        "Raw ball-by-ball cricket datasets suffer from mismatched match IDs, unpurified extras that distort strike rates, and small-sample noise in head-to-head stats. SeventhStump standardizes 19 IPL seasons into an instant, offline-capable analytics workspace with live scorecards, match replay, and natural-language search.",
      screenshotPath: "/projects/seventhstump-preview.png",
      screenshotAlt: "SeventhStump IPL analytics dashboard and matchup engine",
      summary:
        "Full-stack IPL analytics workspace with an empirical-Bayes matchup model over 19 seasons of ball-by-ball data, route-scoped lazy JSON bundles, and automated Cricsheet retraining.",
      highlights: [
        "Data Pipeline & Empirical-Bayes H2H Model: standardized 19 seasons of ball-by-ball cricket data (1,243 matches, 295,732 deliveries) via a (date, canonical team-pair) crosswalk with 28 self-verifying benchmarks; shipped a hierarchical Beta-Bernoulli matchup model across 31,381 bowler–batter pairs after chronological logistic-regression diagnostics flagged sparse-sample variance.",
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
      liveUrl: "https://vercel.app",
      githubUrl: "https://github.com",
      // Technical-details payload (rendered behind the collapsible toggle)
      architecture: [
        { label: "Offline Cricsheet Pipeline", sub: "", connector: "→" },
        { label: "precompute.py", sub: "28 assertions", connector: "→" },
        { label: "6 Static JSON Bundles", sub: "", connector: "→" },
        {
          label: "React 19 Lazy Cache + Express 5",
          sub: "MongoDB / In-Memory 60s TTL Store",
          connector: "",
        },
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
          text: "Chronological logistic-regression diagnostics exposed sparse-sample variance in raw head-to-head stats; the fix is a leak-free hierarchical Beta-Bernoulli model across 31,381 bowler–batter pairs (K=10 batter vulnerability × K=6 bowler strike-rate prior → K=4 pair posterior).",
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
        "Numerical Optimization: achieved 10⁻¹⁵ reconstruction error across stress tests on the OracleGate unitary matrix generation and pulse-shaping logic.",
        "Physical Realism: applied DRAG (Derivative Removal by Adiabatic Gate) corrections to Gaussian/Hann envelopes for leakage suppression on hardware.",
      ],
      techStack: ["Python", "QuTiP", "Quantum Pulse Simulation"],
    },
    {
      role: "Research Intern",
      organization: "Quantum Image Processing — NIT Warangal",
      location: "Warangal, India",
      period: "2025 – Present",
      type: "Research Internship",
      highlights: [
        "Implemented Deutsch's and Deutsch-Jozsa's algorithms on IBM Quantum hardware and applied quantum noise elimination techniques.",
        "Implemented FRQI and NEQR quantum image representation models on IBM Quantum hardware for image negation and multi-axis flipping.",
        "Co-authored a peer-reviewed manuscript on multiresolution quantum image watermarking extraction using NEQR.",
      ],
      techStack: ["Qiskit", "IBMQ", "Quantum Image Processing"],
    },
  ],

  // Education trimmed to NIT Warangal + one concise highlight line (summaryLine)
  education: [
    {
      id: "nitw",
      institution: "National Institute of Technology Warangal",
      degree:
        "B.Tech in Chemical Engineering (Minor: Computer Science & Engineering)",
      period: "2023 – Present",
      score: "CGPA: 7.59",
      summaryLine:
        "UG Representative, Technical Society & Film and Music Society · District Topper (Class X & XII)",
    },
  ],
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
        "Grounded validation & local fallback handling",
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