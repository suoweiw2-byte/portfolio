export const workCategories = [
  { id: "design", number: "01", title: "Product & Experience Design", short: "Design", note: "Making things easier to use.", detail: "AI products, websites & interactions", count: "04 projects" },
  { id: "content", number: "02", title: "Content & Campaigns", short: "Content", note: "Stories that connect with people.", detail: "Video, social & content strategy", count: "Explore this direction" },
  { id: "data", number: "03", title: "Data Storytelling", short: "Data", note: "Finding the story in the numbers.", detail: "Data visualization & visual narratives", count: "Explore this direction" },
] as const;

export type WorkCategory = typeof workCategories[number]["id"];
