export const resumeSummary =
  "Product manager with a software engineering background, building and launching consumer, cloud, and AI products across Expedia Group, Microsoft Azure, Apple, and ServiceNow. Adoption of the Microsoft work reached 150 enterprise customers, with 30% usage growth in eight months. Independently built and launched Vybemovies, which grew to 300 monthly active users.";

export const skillGroups = [
  {
    label: "Product",
    items: [
      "Product Strategy",
      "Roadmap Development",
      "0-to-1 Product Development",
      "Rapid Prototyping",
      "Customer Discovery",
      "A/B Testing & Experimentation",
      "AI/ML Product Development",
      "Retrieval-Augmented Generation (RAG)",
      "Search & Recommendation",
      "AI Evaluation",
      "KPI & Metrics Design",
      "Data Analytics",
      "APIs & Platform Products",
      "Go-to-Market Strategy",
      "Cross-Functional Leadership",
    ],
  },
  {
    label: "Technical tools",
    items: [
      "Python",
      "SQL",
      "PostgreSQL",
      "pgvector",
      "Tableau",
      "OpenAI API",
      "FastAPI",
      "React",
      "Git",
      "Figma",
      "Cursor",
      "Claude Code",
    ],
  },
] as const;

export const education = [
  {
    school: "Emory University, Goizueta Business School",
    location: "Atlanta, GA",
    credential: "M.B.A., Strategy, Finance",
    dates: "May 2026",
    notes: [] as string[],
  },
  {
    school: "Fisk University",
    location: "Nashville, TN",
    credential: "B.A., Mathematics and Computer Science",
    dates: "May 2017",
    notes: [
      "Erastus Milo Cravath Full-Ride Presidential Scholarship",
      "Phi Beta Kappa Honor Society, Mortar Board Honor Society, and the Talented Tenth Leadership Program",
    ],
  },
] as const;

export const certifications = [
  {
    name: "Leadership and Management Certificate Program",
    issuer: "Wharton Online",
    dates: "September 2019",
  },
  {
    name: "Certificate in Project Management",
    issuer: "Cornell University",
    dates: "July 2019",
  },
  {
    name: "HBX CORe: Business Analytics, Economics for Managers, and Financial Accounting",
    issuer: "Harvard Business School Online",
    dates: "May 2019",
  },
] as const;

export const resumeProject = {
  name: "Vybemovies",
  detail: "AI search and recommendation for movies, series, and anime",
  links: [
    { label: "vybemovies.com", href: "https://vybemovies.com" },
    { label: "GitHub", href: "https://github.com/enkrumah" },
  ],
  highlights: [
    "Conceived, built, and launched an AI-powered movie discovery platform spanning 900K+ movies, organically growing adoption to 300 monthly active users (MAU).",
    "Architected three distinct search modes using RAG, OpenAI embeddings, PostgreSQL/pgvector, and multi-signal ranking, evolving from single-query semantic retrieval to multi-query expansion and LLM reranking, improving average search relevance by 12% and highly relevant results from 52% to 72%.",
    "Designed and implemented search quality evaluation frameworks and A/B tests, leveraging NDCG, Precision, Recall, MRR, ground-truth evaluation, and LLM-as-a-Judge to evaluate retrieval quality, ranking performance, and relevance-latency tradeoffs.",
  ],
} as const;
