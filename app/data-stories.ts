// Data Storytelling list. Add a new story here; give it an `href` once its page is live.
export type DataStoryKind = "nba-attendance";

export type DataStory = {
  number: string;
  kind: DataStoryKind;
  year: string;
  discipline: string;
  title: string;
  description: string;
  evidence: string;
  href?: string;
};

export const dataStories: DataStory[] = [
  {
    number: "01",
    kind: "nba-attendance",
    year: "2026",
    discipline: "Sports data · Data journalism",
    title: "How Much Does Winning Matter for NBA Attendance?",
    description: "Three NBA seasons, 30 teams, and three interviews on what home attendance can and can't tell us about winning.",
    evidence: "90 team-seasons · ESPN & Basketball-Reference · 3 interviews",
    href: "/nba-attendance",
  },
];
