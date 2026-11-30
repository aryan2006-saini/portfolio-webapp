// The resume, word for word as in public/Aryan_Saini_Resume.pdf (source: resumes/Aryan_Saini_resume_overleaf.tex).
// **text** marks the words the PDF sets in bold.

export const RESUME = {
  name: "Aryan Saini",
  location: "Sitare University with SRMU, Lucknow, India",
  contact: {
    phone: "+91 7380922566",
    email: "aryansaini8773@gmail.com",
    linkedin: "https://www.linkedin.com/in/aryan8773",
    github: "https://github.com/aryan2006-saini",
    leetcode: "https://leetcode.com/u/aryan8773/",
  },
  education: {
    school: "Sitare University with SRMU, Lucknow",
    degree: "Bachelor of Technology in Computer Science",
    dates: "Expected May 2027",
    cgpa: "6.8",
    coursework: [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Artificial Intelligence",
      "Operating Systems",
      "Computer Networks",
    ],
  },
  experience: [
    {
      org: "BaalKavach (Protego-Tech)",
      link: { label: "baalkavach.in", url: "https://baalkavach.in" },
      dates: "Aug 2026 – Present",
      role: "Co-Founder & Tech Lead",
      context: "School-bus journey safety startup, 4-member engineering team",
      location: "Lucknow, India",
      bullets: [
        "Lead a 4-member team building a school-bus safety platform across three apps: a **React + Vite + Tailwind** admin dashboard, a **React Native (Expo)** parent and driver app, and a **FastAPI** backend.",
        "Shipped **131 REST endpoints** on Supabase PostgreSQL with phone-OTP auth, **Row-Level Security**, live bus updates via Realtime and push alerts via Firebase Cloud Messaging.",
        "Built the driver trip flow (stop sheet, speed lock above **10 km/h**, offline handling) and kept quality high with **1,000+ backend tests**, **100+ front-end test files** and 3 CI pipelines.",
      ],
      stack: ["React", "Vite", "Tailwind CSS", "React Native (Expo)", "FastAPI", "Supabase", "PostgreSQL", "GitHub Actions (CI/CD)"],
    },
  ],
  skills: [
    { group: "Languages", items: ["Java", "Python", "TypeScript", "JavaScript", "C", "SQL"] },
    { group: "Frontend", items: ["React.js", "React Native (Expo)", "HTML5", "CSS3", "Tailwind CSS", "Vite"] },
    {
      group: "Backend & Databases",
      items: ["FastAPI", "Flask", "REST APIs", "JWT Auth", "Supabase", "PostgreSQL", "pgvector", "MySQL"],
    },
    {
      group: "AI & Libraries",
      items: ["RAG", "Embeddings", "LLM APIs (Groq)", "Pandas", "NumPy", "NLTK", "Scikit-learn", "SQLAlchemy", "Pydantic"],
    },
    {
      group: "Developer Tools",
      items: ["Git", "GitHub Actions (CI/CD)", "Docker", "pytest", "Maven", "Linux", "Render"],
    },
  ],
  projects: [
    {
      title: "DocuMind — RAG Document Assistant",
      github: "https://github.com/aryan2006-saini/DocuMind",
      live: "https://documind-twp8.onrender.com/",
      stack: ["Python", "FastAPI", "PostgreSQL", "pgvector", "React", "TypeScript"],
      bullets: [
        "Built a RAG app that answers questions over uploaded PDFs with page-level citations, using local BGE embeddings in **pgvector** and an LLM (Groq GPT-OSS) restricted to the retrieved sources.",
        "Implemented **hybrid retrieval** (vector + full-text search fused with Reciprocal Rank Fusion) and cross-encoder reranking, with an evaluation script reporting hit@k and MRR per retrieval mode.",
        "Cut peak memory during PDF ingestion from **690 MB to 270 MB** to fit a 512 MB server; deployed on Render with 42 automated tests and GitHub Actions CI.",
      ],
    },
    {
      title: "Issue Tracker API",
      github: "https://github.com/aryan2006-saini/fast-api-issue-tracker",
      live: null,
      stack: ["FastAPI", "Python", "PostgreSQL", "SQLAlchemy", "Pydantic", "REST APIs", "Render"],
      bullets: [
        "Built a RESTful issue-tracking system with password hashing and role-based access control for secure multi-user access.",
        "Designed normalized database models using SQLAlchemy ORM with PostgreSQL, implemented full CRUD operations, enforced request validation with Pydantic and deployed on Render.",
      ],
    },
    {
      title: "BLOOP Interpreter",
      github: "https://github.com/aryan2006-saini/Java_Labs-Projects_Sem4",
      live: null,
      stack: ["Java", "Object-Oriented Programming", "Data Structures", "AST", "Parsing", "Git"],
      bullets: [
        "Built an interpreter for a custom mini language from scratch: lexer, recursive-descent parser, an **Abstract Syntax Tree** with scoped variables, and execution of loops and conditionals via CLI.",
      ],
    },
    {
      title: "Book Recommender System",
      github: "https://github.com/aryan2006-saini/Book-recommeder",
      live: null,
      stack: ["Python", "Flask", "Pandas", "Scikit-learn", "HTML", "CSS"],
      bullets: [
        "Built a content-based recommendation engine using cosine similarity across book title, author, description, and subject metadata, served through a responsive Flask web interface with real-time search.",
      ],
    },
  ],
  achievements: [
    "**Oracle OCI AI Foundations Associate** certification: AI, ML, Deep Learning and Generative AI (2025).",
    "Solved **300+ DSA problems** on LeetCode and other platforms (Trees, Graphs, Dynamic Programming, Backtracking).",
    "**100% B.Tech Computer Science Scholarship**, Sitare Foundation (2024 – Present).",
  ],
  highlights: [
    { value: "131", label: "REST endpoints shipped" },
    { value: "1,000+", label: "backend tests" },
    { value: "690→270 MB", label: "RAG memory cut" },
    { value: "300+", label: "DSA problems" },
  ],
} as const;

/** Skill names on the resume that mean the same thing as a project's stack entry. */
export const SKILL_ALIASES: Record<string, string[]> = {
  "React.js": ["React"],
  "JWT Auth": [],
  "GitHub Actions (CI/CD)": ["GitHub Actions (CI/CD)"],
  "HTML5": ["HTML"],
  "CSS3": ["CSS"],
};
