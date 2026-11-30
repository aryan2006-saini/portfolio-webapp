// Central data store for the portfolio.

export const RESUME_PATH = "/Aryan_Saini_Resume";
export const RESUME_PDF_PATH = "/Aryan_Saini_Resume.pdf";

export const PERSONAL = {
  name: "Aryan Saini",
  initials: "AS",
  title: "Full-Stack & AI Engineer",
  email: "aryansaini8773@gmail.com",
  emailAlt: "aryansaini8773@gmail.com",
  phone: "+91 7380922566",
  location: "Lucknow, India",
  university: "Sitare University with SRMU",
  degree: "Bachelor of Technology in Computer Science",
  graduation: "Expected May 2027",
  cgpa: "6.8",
  avatar: "https://github.com/aryan2006-saini.png",
  status: "Open to jobs & internships",
  scholarship: "100% B.Tech Computer Science Scholarship, Sitare Foundation",
  headline: "B.Tech CSE @ Sitare University | Co-Founder & Tech Lead, BaalKavach | Full-Stack & AI Engineer",
} as const;

export const STARTUP = {
  name: "BaalKavach",
  company: "Protego-Tech",
  url: "https://baalkavach.in",
  domain: "baalkavach.in",
} as const;

export const PROFILE_USERNAMES = {
  github: "aryan2006-saini",
  linkedin: "aryan8773",
  leetcode: "aryan8773",
  gfg: "aryan8773",
} as const;

export const SOCIAL_LINKS = {
  github: {
    url: `https://github.com/${PROFILE_USERNAMES.github}`,
    handle: `@${PROFILE_USERNAMES.github}`,
  },
  linkedin: {
    url: `https://www.linkedin.com/in/${PROFILE_USERNAMES.linkedin}`,
    handle: `@${PROFILE_USERNAMES.linkedin}`,
  },
  leetcode: {
    url: `https://leetcode.com/u/${PROFILE_USERNAMES.leetcode}/`,
    handle: `@${PROFILE_USERNAMES.leetcode}`,
  },
  gfg: {
    url: `https://www.geeksforgeeks.org/user/${PROFILE_USERNAMES.gfg}/`,
    handle: `@${PROFILE_USERNAMES.gfg}`,
  },
  email: {
    url: `mailto:${PERSONAL.email}`,
    handle: PERSONAL.email,
  },
  resume: {
    url: RESUME_PATH,
    handle: "Latest resume",
  },
} as const;

export const TYPING_ROLES = [
  "Full-Stack Developer",
  "Startup Co-Founder",
  "RAG & AI Engineer",
  "Backend Engineer",
  "Problem Solver",
] as const;

export const NAV_ITEMS = [
  { label: "Work", href: "#work" },
  { label: "BaalKavach", href: "#startup" },
  { label: "Live stats", href: "#profiles" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
] as const;

export const FOOTER_STATEMENT =
  "Co-founder and full-stack engineer building a school-bus safety platform, RAG systems and production APIs — always learning, always building.";

export const STATS = [
  { label: "REST Endpoints Shipped", value: 131, suffix: "" },
  { label: "Core Projects", value: 5, suffix: "+" },
  { label: "DSA Solved", value: 300, suffix: "+" },
  { label: "Scholarship", value: 100, suffix: "%" },
] as const;

export const EXPERIENCE = [
  {
    date: "Aug 2026 - Present",
    title: "Co-Founder & Tech Lead",
    org: "BaalKavach (Protego-Tech) · baalkavach.in",
    desc: "Lead a 4-member team building a school-bus journey safety platform: a React + Vite admin dashboard, a React Native (Expo) parent and driver app, and a FastAPI backend with 131 REST endpoints on Supabase PostgreSQL with Row-Level Security, live bus tracking and push alerts. Quality backed by 1,000+ backend tests and 3 CI pipelines.",
    tags: ["React", "React Native", "FastAPI", "Supabase", "PostgreSQL", "CI/CD"],
  },
  {
    date: "2024 - Present",
    title: "B.Tech Computer Science",
    org: "Sitare University with SRMU, Lucknow",
    desc: "Full scholarship recipient with coursework in Data Structures and Algorithms, Object-Oriented Programming, DBMS, Artificial Intelligence, Operating Systems, Java, Python, and Computer Networks.",
    tags: ["DSA", "OOP", "DBMS", "AI", "OS"],
  },
  {
    date: "2025",
    title: "Oracle OCI AI Foundations Associate",
    org: "Oracle Certification",
    desc: "Validated core knowledge of Artificial Intelligence, Machine Learning, Deep Learning, Generative AI, and Oracle Cloud Infrastructure AI Services.",
    tags: ["AI", "ML", "Deep Learning", "GenAI", "OCI"],
  },
  {
    date: "2024 - Present",
    title: "Builder and Competitive Programmer",
    org: "Self-driven practice",
    desc: "Solved 300+ DSA problems across LeetCode and GeeksforGeeks while building applied projects: a RAG document assistant, backend APIs, an interpreter, a recommender and analytics dashboards.",
    tags: ["LeetCode", "GFG", "FastAPI", "Flask", "Java"],
  },
] as const;

export type SkillCategory = {
  title: string;
  emoji: string;
  skills: { name: string; icon: string; iconType?: "url" | "emoji" }[];
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Languages",
    emoji: "01",
    skills: [
      { name: "Java", icon: "https://skillicons.dev/icons?i=java&theme=dark" },
      { name: "Python", icon: "https://skillicons.dev/icons?i=python&theme=dark" },
      { name: "TypeScript", icon: "https://skillicons.dev/icons?i=ts&theme=dark" },
      { name: "C", icon: "https://skillicons.dev/icons?i=c&theme=dark" },
      { name: "SQL", icon: "https://skillicons.dev/icons?i=mysql&theme=dark" },
    ],
  },
  {
    title: "Frontend",
    emoji: "02",
    skills: [
      { name: "React.js", icon: "https://skillicons.dev/icons?i=react&theme=dark" },
      { name: "React Native (Expo)", icon: "https://skillicons.dev/icons?i=react&theme=dark" },
      { name: "Vite", icon: "https://skillicons.dev/icons?i=vite&theme=dark" },
      { name: "HTML5", icon: "https://skillicons.dev/icons?i=html&theme=dark" },
      { name: "CSS3", icon: "https://skillicons.dev/icons?i=css&theme=dark" },
      { name: "JavaScript", icon: "https://skillicons.dev/icons?i=js&theme=dark" },
      { name: "Tailwind CSS", icon: "https://skillicons.dev/icons?i=tailwind&theme=dark" },
    ],
  },
  {
    title: "Backend and APIs",
    emoji: "03",
    skills: [
      { name: "FastAPI", icon: "https://skillicons.dev/icons?i=fastapi&theme=dark" },
      { name: "Flask", icon: "https://skillicons.dev/icons?i=flask&theme=dark" },
      { name: "REST APIs", icon: "API", iconType: "emoji" },
      { name: "JWT Authentication", icon: "JWT", iconType: "emoji" },
      { name: "JSON", icon: "{}", iconType: "emoji" },
    ],
  },
  {
    title: "Databases",
    emoji: "04",
    skills: [
      { name: "PostgreSQL", icon: "https://skillicons.dev/icons?i=postgres&theme=dark" },
      { name: "Supabase", icon: "https://skillicons.dev/icons?i=supabase&theme=dark" },
      { name: "pgvector", icon: "VEC", iconType: "emoji" },
      { name: "MySQL", icon: "https://skillicons.dev/icons?i=mysql&theme=dark" },
    ],
  },
  {
    title: "AI and LLMs",
    emoji: "05",
    skills: [
      { name: "RAG", icon: "RAG", iconType: "emoji" },
      { name: "Embeddings", icon: "EMB", iconType: "emoji" },
      { name: "Hybrid Search & Reranking", icon: "RRF", iconType: "emoji" },
      { name: "LLM APIs (Groq)", icon: "LLM", iconType: "emoji" },
      { name: "Scikit-learn", icon: "https://skillicons.dev/icons?i=sklearn&theme=dark" },
    ],
  },
  {
    title: "Libraries and Frameworks",
    emoji: "06",
    skills: [
      { name: "Pandas", icon: "PD", iconType: "emoji" },
      { name: "NumPy", icon: "NP", iconType: "emoji" },
      { name: "NLTK", icon: "NL", iconType: "emoji" },
      { name: "Chart.js", icon: "CH", iconType: "emoji" },
      { name: "SQLAlchemy", icon: "SA", iconType: "emoji" },
      { name: "Pydantic", icon: "PY", iconType: "emoji" },
    ],
  },
  {
    title: "Developer Tools",
    emoji: "07",
    skills: [
      { name: "Git", icon: "https://skillicons.dev/icons?i=git&theme=dark" },
      { name: "GitHub Actions", icon: "https://skillicons.dev/icons?i=githubactions&theme=dark" },
      { name: "Docker", icon: "https://skillicons.dev/icons?i=docker&theme=dark" },
      { name: "pytest", icon: "PT", iconType: "emoji" },
      { name: "Maven", icon: "MV", iconType: "emoji" },
      { name: "VS Code", icon: "https://skillicons.dev/icons?i=vscode&theme=dark" },
      { name: "IntelliJ IDEA", icon: "https://skillicons.dev/icons?i=idea&theme=dark" },
      { name: "Linux", icon: "https://skillicons.dev/icons?i=linux&theme=dark" },
      { name: "Render", icon: "RD", iconType: "emoji" },
    ],
  },
  {
    title: "Core CS",
    emoji: "08",
    skills: [
      { name: "Data Structures", icon: "DS", iconType: "emoji" },
      { name: "Algorithms", icon: "AL", iconType: "emoji" },
      { name: "Object-Oriented Programming", icon: "OP", iconType: "emoji" },
      { name: "DBMS", icon: "DB", iconType: "emoji" },
      { name: "Operating Systems", icon: "OS", iconType: "emoji" },
      { name: "Computer Networks", icon: "CN", iconType: "emoji" },
      { name: "Artificial Intelligence", icon: "AI", iconType: "emoji" },
    ],
  },
];

export const PROJECTS = [
  {
    emoji: "RAG",
    title: "DocuMind — RAG Document Assistant",
    desc: "Upload PDFs, ask questions in plain English and get answers that cite the exact page. Hybrid retrieval (pgvector + Postgres full-text, fused with Reciprocal Rank Fusion), cross-encoder reranking and grounded answers from Groq GPT-OSS.",
    features: [
      "Local BGE embeddings (ONNX) stored in a pgvector HNSW index",
      "Vector + full-text search merged with Reciprocal Rank Fusion",
      "Cut peak ingestion memory from 690 MB to 270 MB to fit a 512 MB server",
      "42 automated tests, GitHub Actions CI, live on Render",
    ],
    tags: ["Python", "FastAPI", "PostgreSQL", "pgvector", "React", "TypeScript"],
    github: "https://github.com/aryan2006-saini/DocuMind",
    live: "https://documind-twp8.onrender.com/",
  },
  {
    emoji: "API",
    title: "Issue Tracker API",
    desc: "RESTful issue-tracking system with password hashing, role-based access control, PostgreSQL models, SQLAlchemy ORM, Pydantic validation, and Render deployment.",
    features: [
      "Secured multi-user access with password hashing and RBAC",
      "Designed normalized PostgreSQL models with SQLAlchemy ORM",
      "Implemented issue CRUD flows with Pydantic request validation",
      "Deployed the production API on Render",
    ],
    tags: ["FastAPI", "Python", "PostgreSQL", "SQLAlchemy", "Pydantic", "Render"],
    github: "https://github.com/aryan2006-saini/fast-api-issue-tracker",
    live: null,
  },
  {
    emoji: "AST",
    title: "BLOOP Interpreter",
    desc: "Java-based interpreter for a custom mini programming language with a lexer, recursive-descent parser, AST execution engine, scoped variables, loops, and conditionals.",
    features: [
      "Built lexer and recursive-descent parser from scratch",
      "Designed an AST execution engine with scoped variables",
      "Added loop and conditional control-flow support",
      "Enabled command-line execution of user-defined programs",
    ],
    tags: ["Java", "OOP", "Data Structures", "AST", "Parsing", "Git"],
    github: "https://github.com/aryan2006-saini/Java_Labs-Projects_Sem4",
    live: null,
  },
  {
    emoji: "ML",
    title: "Book Recommender System",
    desc: "Content-based recommendation engine using cosine similarity across book title, author, description, and subject metadata to generate personalized suggestions.",
    features: [
      "Built TF-IDF and cosine-similarity recommendation logic",
      "Processed title, author, description, and subject metadata",
      "Designed a responsive Flask interface with real-time search",
      "Added dark mode for a cleaner reading experience",
    ],
    tags: ["Python", "Flask", "Pandas", "Scikit-learn", "HTML", "CSS"],
    github: "https://github.com/aryan2006-saini/Book-recommeder",
    live: null,
  },
  {
    emoji: "VIZ",
    title: "Stack Overflow Tag Dashboard",
    desc: "Interactive analytics dashboard for large-scale Stack Overflow tag datasets with monthly usage trends, frequency distributions, and co-occurrence patterns.",
    features: [
      "Processed large-scale tag datasets for trend analysis",
      "Served aggregated statistics through Flask REST endpoints",
      "Visualized monthly and frequency analytics with Chart.js",
      "Mapped tag co-occurrence patterns for exploration",
    ],
    tags: ["Python", "Flask", "Chart.js", "JavaScript", "HTML", "CSS"],
    github: "https://github.com/aryan2006-saini/Sack_Overflow_Visualization",
    live: null,
  },
] as const;

export const ACHIEVEMENTS = [
  {
    title: "Oracle OCI AI Foundations Associate",
    desc: "Validated AI, ML, Deep Learning, Generative AI, and Oracle Cloud Infrastructure AI Services knowledge.",
    year: "2025",
    metric: "Certified",
  },
  {
    title: "300+ DSA Problems Solved",
    desc: "Consistent practice across LeetCode and other coding platforms with strong problem-solving foundations.",
    year: "2024 - Present",
    metric: "300+",
  },
  {
    title: "100% B.Tech CS Scholarship",
    desc: "Full Computer Science scholarship from Sitare Foundation.",
    year: "2024 - Present",
    metric: "100%",
  },
] as const;

export const CODING_PROFILES = {
  github: {
    platform: "GitHub",
    handle: SOCIAL_LINKS.github.handle,
    username: PROFILE_USERNAMES.github,
    url: SOCIAL_LINKS.github.url,
    statusNote: "Public GitHub REST data",
    // Last known values (2026-11-30), shown only when the live API is unreachable.
    stats: {
      repos: 19,
      commits: 631,
      stars: 1,
      followers: 1,
    },
    languages: [
      { name: "Python", percent: 38, color: "#3572A5" },
      { name: "Java", percent: 28, color: "#b07219" },
      { name: "HTML/CSS", percent: 20, color: "#e34c26" },
      { name: "TypeScript", percent: 14, color: "#3178c6" },
    ],
  },
  leetcode: {
    platform: "LeetCode",
    handle: SOCIAL_LINKS.leetcode.handle,
    username: PROFILE_USERNAMES.leetcode,
    url: SOCIAL_LINKS.leetcode.url,
    statusNote: "Public LeetCode profile data",
    stats: {
      total: 310,
      ranking: 501136,
      easy: { solved: 212, total: 830 },
      medium: { solved: 91, total: 1750 },
      hard: { solved: 7, total: 780 },
    },
  },
  gfg: {
    platform: "GeeksforGeeks",
    handle: SOCIAL_LINKS.gfg.handle,
    username: PROFILE_USERNAMES.gfg,
    url: SOCIAL_LINKS.gfg.url,
    statusNote: "Public GeeksforGeeks profile data",
    stats: {
      solved: 46,
      score: 101,
      streak: 0,
      monthlyScore: 0,
    },
  },
  linkedin: {
    platform: "LinkedIn",
    handle: SOCIAL_LINKS.linkedin.handle,
    username: PROFILE_USERNAMES.linkedin,
    url: SOCIAL_LINKS.linkedin.url,
    headline: PERSONAL.headline,
    connections: "Profile",
    statusNote: "Live public profile link; stats require LinkedIn auth",
  },
} as const;

export const TERMINAL_COMMANDS: Record<string, string> = {
  help: `Available commands:
  about     - Who is Aryan?
  skills    - Technical skills
  projects  - Featured projects
  baalkavach - My startup
  github    - GitHub profile
  leetcode  - LeetCode stats
  linkedin  - LinkedIn profile
  gfg       - GeeksforGeeks profile
  resume    - Resume link
  contact   - Contact info
  clear     - Clear terminal`,
  about: `Aryan Saini
B.Tech CSE @ Sitare University with SRMU, Lucknow
100% scholarship recipient | CGPA: 6.8
Co-Founder & Tech Lead @ BaalKavach (baalkavach.in)
Full-stack & AI engineer: React, React Native, FastAPI, PostgreSQL, RAG
300+ DSA problems solved across LeetCode and GeeksforGeeks`,
  skills: `Languages: Java, Python, TypeScript, C, SQL
Frontend:  React.js, React Native (Expo), Vite, HTML5, CSS3, Tailwind CSS
Backend:   FastAPI, Flask, REST APIs, JWT Authentication, Supabase
Database:  PostgreSQL, pgvector, MySQL
AI:        RAG, Embeddings, Hybrid Search & Reranking, LLM APIs (Groq)
Tools:     Git, GitHub Actions, Docker, pytest, Maven, Linux, Render`,
  projects: `1. DocuMind - RAG assistant: pgvector + hybrid search (live demo)
2. Issue Tracker API - FastAPI + PostgreSQL + RBAC
3. BLOOP Interpreter - Java lexer/parser/AST
4. Book Recommender - Flask + Scikit-learn
5. Stack Overflow Tag Dashboard - Flask + Chart.js`,
  baalkavach: `BaalKavach (Protego-Tech) - baalkavach.in
Co-Founder & Tech Lead, school-bus journey safety startup
React dashboard + React Native app + FastAPI backend, 131 REST endpoints`,
  github: `GitHub: github.com/${PROFILE_USERNAMES.github}
Public repos are fetched live in the profile dashboard.`,
  leetcode: `LeetCode: leetcode.com/u/${PROFILE_USERNAMES.leetcode}
Live solved counts load in the profile dashboard.`,
  linkedin: `LinkedIn: linkedin.com/in/${PROFILE_USERNAMES.linkedin}
${PERSONAL.headline}`,
  gfg: `GeeksforGeeks: geeksforgeeks.org/user/${PROFILE_USERNAMES.gfg}
The dashboard links to the live profile and uses fallback stats if public endpoints are unavailable.`,
  resume: `Resume: ${RESUME_PATH}
Open the formatted resume page to print or save as PDF.`,
  contact: `Email:    ${PERSONAL.email}
Phone:    ${PERSONAL.phone}
GitHub:   github.com/${PROFILE_USERNAMES.github}
LinkedIn: linkedin.com/in/${PROFILE_USERNAMES.linkedin}
LeetCode: leetcode.com/u/${PROFILE_USERNAMES.leetcode}`,
  clear: "__CLEAR__",
};

export const COMMAND_ITEMS = [
  { label: "Go to Work", href: "#work", category: "Navigation" },
  { label: "Go to BaalKavach", href: "#startup", category: "Navigation" },
  { label: "Go to Live stats", href: "#profiles", category: "Navigation" },
  { label: "Go to Resume", href: "#resume", category: "Navigation" },
  { label: "Go to Contact", href: "#contact", category: "Navigation" },
  { label: "Open GitHub", href: SOCIAL_LINKS.github.url, category: "Profiles", external: true },
  { label: "Open LeetCode", href: SOCIAL_LINKS.leetcode.url, category: "Profiles", external: true },
  { label: "Open LinkedIn", href: SOCIAL_LINKS.linkedin.url, category: "Profiles", external: true },
  { label: "Open GeeksforGeeks", href: SOCIAL_LINKS.gfg.url, category: "Profiles", external: true },
  { label: "Download Resume", href: RESUME_PATH, category: "Resume", external: true },
  { label: "Send Email", href: SOCIAL_LINKS.email.url, category: "Contact", external: true },
  ...PROJECTS.map((project) => ({
    label: `Project: ${project.title}`,
    href: "#work",
    category: "Projects" as const,
  })),
];
