export const projects = [
  {
    number: "01", kind: "clips", year: "2025–2026", discipline: "AI product design",
    title: "ClipsInsight", href: "/clipsinsight",
    description: "Finding the highest-engagement video.",
    result: "1 min → 5 sec",
    evidence: "Task testing · Approximately 20 users",
  },
  {
    number: "02", kind: "srd", year: "2026", discipline: "Web experience",
    title: "UW Survey Research Division", href: "/srd-website-redesign",
    description: "A clear path from research services to project inquiries.",
    evidence: "Live WordPress site · Co-design & implementation",
  },
  {
    number: "03", kind: "car", year: "2026", discipline: "AI interaction design",
    title: "Crossover Car", href: "/crossover-car",
    description: "AI car recommendations with reasons, risks, and trade-offs.",
    evidence: "Academic prototype · Led 3 tools in a team of 4",
  },
  {
    number: "04", kind: "portfolio", year: "2026", discipline: "Personal website · Design & development",
    title: "Personal Portfolio", href: "/portfolio-website",
    description: "Building an interactive identity and a clear path through my work.",
    evidence: "Live website · Design & AI-assisted development",
  },
] as const;

export const projectCount = String(projects.length).padStart(2, "0");
