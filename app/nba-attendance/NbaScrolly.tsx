"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { improvements, teamSeasons } from "./data";
import { geo, mapLegend, mapNeighbors, mapStates, pistonsGames, seatCells } from "./story-extra";

/* Chart frame: one SVG, 1000 × 600 units, pinned while the story scrolls. Each step either moves the
   90 team-season dots (records, scatter, map, ranking, slope) or fades in a chart of its own. */
const W = 1000, H = 600, L = 104, R = 930, T = 78, B = 516;
const xW = (wins: number) => L + (wins - 10) / (70 - 10) * (R - L);
const yAtt = (fans: number) => B - (fans - 15000) / (21000 - 15000) * (B - T);
const yOcc = (share: number) => B - (share - 0.78) / (1.06 - 0.78) * (B - T);
const fmt = (n: number) => n.toLocaleString("en-US");
const seasonLabel = (s: string) => s.replace("-", "–");
const millions = (n: number) => `${(n / 1e6).toFixed(n < 1e6 ? 2 : 1)} million`;

type Layout = "intro" | "records" | "guess" | "reveal" | "full" | "map" | "rank" | "seats" | "slope" | "dim" | "fans" | "calendar" | "timeline" | "demand" | "end";
/* Where the words sit for each step, chosen from the shape of that step's chart:
   band-top / band-bottom: a wide strip above or below a wide chart; dock: a fixed column the chart works beside;
   margin / margin-low: in the empty right margin of a left-heavy chart; bleed: a card over the Pacific of a shifted map;
   left / right: the classic side column; spread: type fills the page. */
type Mode = "center" | "band-top" | "band-bottom" | "dock" | "margin" | "margin-low" | "bleed" | "left" | "right" | "spread";
type Step = { layout: Layout; mode?: Mode; chartTitle?: string; head?: [string, string]; kicker?: string; title?: string; body?: ReactNode; quote?: { text: string; by: string }; figure?: string; variant?: "card" | "quote" | "closing" };

/* Highlighted words in the text use the same red as the marks they describe in the chart. */
const Hl = ({ children }: { children?: ReactNode }) => <mark className="nba-hl">{children}</mark>;

const steps: Step[] = [
  { layout: "intro" },
  {
    layout: "records", mode: "band-top", kicker: "01 · The records",
    head: ["2025–26 standings · each column is an 82-game season, filled with wins", "2025–26 wins, out of 82"],
    chartTitle: "The 2025–26 standings: 64 wins at the top, 17 at the bottom.",
    title: "On the court, the gap is enormous.",
    body: <>Each season, the league’s best team finished <Hl>47 to 51 wins</Hl> ahead of its worst. In 2025–26 the Thunder went 64–18 and the Wizards went 17–65, with the other 28 teams strung out in between. If winning sells tickets, a spread this wide should show up in the stands.</>,
  },
  {
    layout: "guess", mode: "dock", kicker: "02 · Your turn",
    head: ["Wins and average home crowd · every team-season, 2023–24 to 2025–26", "Wins vs. average home crowd"],
    chartTitle: "How much do crowds rise as teams win more? Draw your guess.",
    title: "So how wide is the gap in the stands?",
    body: <>Every team’s season will land here as a dot: wins across, average home crowd up. The line starts at the league average, <Hl>41 wins and 18,192 fans</Hl> a game. Tilt it to show how many more fans you think a winning record brings, then scroll on.</>,
  },
  {
    layout: "reveal", mode: "dock", kicker: "03 · The answer",
    head: ["Wins and average home crowd · every team-season, 2023–24 to 2025–26", "Wins vs. average home crowd"],
    chartTitle: "Ten more wins brought about 345 more fans a game.",
    title: "Far narrower than the standings.",
    body: <>Across all 90 seasons, ten more wins went with <Hl>about 345 more fans</Hl> a game, roughly 2% of a typical crowd, and the dots scatter widely around that line. In 2024–25 the <Hl>24-win 76ers</Hl> outdrew the <Hl>50-win Clippers</Hl> by more than 3,000 a game. One reason the line stays so flat: a crowd can grow only as far as its arena allows.</>,
  },
  {
    layout: "full", mode: "margin-low", kicker: "04 · Full houses",
    head: ["Seasons with the arena at least 99% full, grouped by wins · 2023–24 to 2025–26", "Seasons at 99%+ of capacity"],
    chartTitle: "The more a team won, the more often its arena was full.",
    title: "Winning shows up as sellouts.",
    body: <>Arenas hold anywhere from under 17,000 fans to nearly 21,000, so a raw crowd says as much about the building as the team. Count full arenas instead, at least 99% of seats. Teams under 30 wins managed it in <Hl>24%</Hl> of their seasons; teams with 50 or more, in <Hl>72%</Hl>. The exceptions cut both ways: the 17-win Jazz filled their arena, while the 68-win Thunder, the league’s best team, fell just short.</>,
  },
  {
    layout: "map", mode: "bleed", kicker: "05 · Where the crowds are",
    head: ["NBA arenas, 2025–26 · circles sized by metro population, colored by how full", "Arenas by metro size, 2025–26"],
    chartTitle: "Big market or small, most arenas were close to full.",
    title: "A big city didn’t guarantee a full arena.",
    body: <>If population filled seats, the largest markets would lead. They didn’t. <Hl>New Orleans</Hl>, the smallest NBA market at under a million people, filled 98% of its arena in 2025–26. The emptiest arena, at 79%, belonged to <Hl>Washington</Hl>, a metro area of 6.5 million.</>,
  },
  {
    layout: "rank", mode: "right", kicker: "06 · The ceiling",
    head: ["2025–26 average crowd as a share of arena capacity · all 30 teams", "2025–26 crowd vs. capacity"],
    chartTitle: "13 teams were at the ceiling, whatever their record.",
    title: "Nearly half the league had no room to grow.",
    body: <>In 2025–26, <Hl>13 of 30 teams</Hl> reported crowds at 99% of capacity or more, including the Mavericks, who won 26 games. Over three seasons, 45 of 90 team-seasons reached that mark. Once an arena sells out, its attendance figure stops climbing, however many more games the team wins. “It’s an organizational constraint,” said Galen Trail, who studies sports fans. “Their stadium is not big enough.”</>,
  },
  {
    layout: "seats", mode: "left", kicker: "07 · Golden State",
    head: ["Golden State Warriors at Chase Center · average announced crowd, three seasons", "Warriors crowd, three seasons"],
    chartTitle: "The Warriors’ crowd never moved.",
    title: "Three seasons, one number.", figure: "18,064",
    body: <>The Warriors won 46 games, then 48, then 37. Their announced crowd never changed: <Hl>18,064 a game</Hl>, every seat at Chase Center. That figure counts tickets sold, said Bryce Oberhauser-Lim, who works in the team’s ticket sales; the number scanned at the door changes from game to game.</>,
  },
  {
    layout: "slope", mode: "margin", kicker: "08 · Same team, next season",
    head: ["Change in average home crowd in the 29 seasons a team won more games than the year before", "Crowd change after a better season"],
    chartTitle: "29 better seasons, only 14 bigger crowds.",
    title: "A better record, a coin flip in the stands.",
    body: <>Comparing each team with itself takes city and arena out of the picture. <Hl>29 times</Hl>, a team won more games than the season before. Its average crowd grew 14 times, shrank 13 times and held steady twice. Charlotte added 25 wins and 1,546 fans a game; Philadelphia added 21 wins and lost 848.</>,
  },
  {
    layout: "dim", mode: "spread", variant: "quote", kicker: "09 · Attachment isn’t attendance",
    quote: { text: "The truly loyal fans live and die with the team.", by: "Galen Trail, professor emeritus, Seattle University" },
    body: <>Why would a better record leave so many crowds flat? Trail, a professor emeritus who studies sport consumer behavior, starts with who fills the seats. Loyal fans keep coming through losing seasons. But feeling loyal isn’t the same as buying a ticket: cost, distance and time can keep even devoted fans at home.</>,
  },
  {
    layout: "fans", mode: "margin", kicker: "10 · Who is in the seats",
    head: ["Who keeps coming when a team wins or loses · illustration from Galen Trail’s interview", "Who keeps coming · illustration"],
    chartTitle: "Winning moves some of the crowd, not all of it.",
    title: "Only part of a crowd follows the scoreboard.",
    body: <>Trail sorts the people in an arena by what brings them there. Loyal fans <Hl>stick with the team</Hl> whether it wins or loses. Casual fans swing: when the team loses, “they go to fewer games,” he said, and when it wins they may come as often as loyal fans. Some people in the seats aren’t fans at all, like clients and coworkers invited to a suite. Only the middle group follows the record, which helps explain why winning moves the count at the margins.</>,
  },
  {
    layout: "calendar", mode: "band-bottom", kicker: "11 · One season, night by night",
    head: ["Detroit Pistons home games, 2025–26 · sold-out games grouped first in each row", "Pistons home games, 2025–26"],
    chartTitle: "In Detroit, the crowd rose and fell with the weekend, not the record.",
    title: "A 60-win season, sold out mostly on weekends.",
    body: <>The Pistons won 60 games in 2025–26, yet sold out only 18 of 40 home games in Detroit. Friday-to-Sunday games sold out <Hl>12 of 17 times</Hl>; Monday-to-Thursday games, 6 of 23. Giveaways didn’t change the odds: 6 of 14 giveaway nights sold out, and so did 6 of 12 nights with no promotion. For fans who would come anyway, Trail said, a giveaway is a reward, not a reason to buy.</>,
  },
  {
    layout: "timeline", mode: "band-top", kicker: "12 · When fans decide",
    head: ["When tickets are bought before a game · illustration from team interviews, not to scale", "When tickets are bought"],
    chartTitle: "Many tickets are bought before the record is clear.",
    title: "Much of a crowd is decided early.",
    body: <>Timing matters as much as the day of the week. Groups often book <Hl>weeks or months ahead</Hl>, said Christina Seppala, senior director of group ticket sales for the Denver Nuggets. Single-game buyers in Golden State often wait until the <Hl>final 10 to 14 days</Hl>, Oberhauser-Lim said. Part of any crowd is committed before a team’s record takes shape.</>,
  },
  {
    layout: "demand", mode: "left", kicker: "13 · Above the ceiling",
    head: ["2025–26 average crowd as a share of arena capacity · a sellout hides any extra demand", "2025–26 crowd vs. capacity"],
    chartTitle: "Demand above a sellout stays invisible.",
    title: "When the arena is full, winning shows up elsewhere.",
    body: <>Once every seat is sold, extra demand goes somewhere the attendance figure can’t see. After the Nuggets’ 2023 title, season memberships sold out and groups found fewer seats, Seppala said. In Golden State, a weaker season cooled demand without emptying the arena: “we still saw … a very strong demand for tickets, but not as much, so we … kept our ticket pricing flat,” Oberhauser-Lim said.</>,
  },
  {
    layout: "end", variant: "closing",
    title: "So, how much does winning matter?",
    body: <>Some. Ten more wins meant about 345 more fans a game, and winning teams sold out far more often. But announced attendance counts tickets, not people, and it stops at the arena walls. Winning’s bigger payoff may be slower. Asked what turns a casual fan into a loyal one, Trail said, “If I had to pick one, I’d probably say success.”</>,
  },
];

/* Standings columns for the records step: the 2025–26 table stood on its side. Each team is a column
   whose track is the 82-game season and whose fill is its wins, best on the left. */
const SEASONS = ["2023-24", "2024-25", "2025-26"] as const;
const LATEST = "2025-26";
const ST_X0 = 124, ST_STEP = 24.6, ST_W = 16, ST_TOP = 150;
const stY = (wins: number) => B - wins / 82 * (B - ST_TOP);
const stOrder = teamSeasons.map((t, i) => ({ t, i })).filter(d => d.t.season === LATEST)
  .sort((a, b) => b.t.wins - a.t.wins || a.t.team.localeCompare(b.t.team));
const stCol = new Map(stOrder.map((d, k) => [d.t.team, k]));
const stX = (k: number) => ST_X0 + k * ST_STEP;
const stBest = stOrder[0], stWorst = stOrder[stOrder.length - 1];
const seasonGap = (season: string) => { const ws = teamSeasons.filter(t => t.season === season).map(t => t.wins); return Math.max(...ws) - Math.min(...ws); };
const swarm = (() => {
  const pos = new Map<number, { x: number; y: number }>();
  teamSeasons.forEach((t, i) => pos.set(i, { x: stX(stCol.get(t.team)!), y: t.season === LATEST ? stY(t.wins) : B }));
  return pos;
})();
const find = (team: string, season: string) => teamSeasons.findIndex(t => t.team === team && t.season === season);
const share = (t: { attendance: number; capacity: number }) => t.attendance / t.capacity;

/* Win groups for steps 2 and 3. Step 2: one column per group, dots raised by attendance, the group average as a line.
   Step 3: the same dots line up in rows, arenas at 99% of capacity or more first. */
const TIERS = [
  { label: "Under 30 wins", short: "Under 30", lo: 0, hi: 29 },
  { label: "30 to 40 wins", short: "30–40", lo: 30, hi: 40 },
  { label: "41 to 49 wins", short: "41–49", lo: 41, hi: 49 },
  { label: "50 wins or more", short: "50+", lo: 50, hi: 82 },
];
const tierOf = (wins: number) => TIERS.findIndex(g => wins >= g.lo && wins <= g.hi);
const ROWS_Y = [180, 276, 372, 468];
const tierStats = TIERS.map((_, k) => {
  const rows = teamSeasons.map((t, i) => ({ t, i })).filter(d => tierOf(d.t.wins) === k);
  const mean = Math.round(rows.reduce((sum, d) => sum + d.t.attendance, 0) / rows.length);
  const full = rows.filter(d => share(d.t) >= 0.99).length;
  return { rows, mean, full, n: rows.length };
});
/* Steps 2–3: the reader tilts a line through the league average (41 wins, 18,192 fans); then the real fit appears.
   Least-squares fit across all 90 team-seasons: 34.46 more fans per win, r = 0.37. */
const PIVOT_W = 41, PIVOT_A = 18192, FIT_SLOPE = 34.46;
const lineAt = (slope: number, wins: number) => PIVOT_A + slope * (wins - PIVOT_W);
/* Steps 2–3 use their own frame: a scoreboard on the left, the plot on the right. */
const GX0 = 150, GX1 = 860;
const xG = (wins: number) => GX0 + (wins - 10) / (70 - 10) * (GX1 - GX0);
const G_LO = 14, G_HI = 68;
const lineD = (slope: number) => `M${xG(G_LO)} ${yAtt(lineAt(slope, G_LO))}L${xG(G_HI)} ${yAtt(lineAt(slope, G_HI))}`;
/* The wedge between the reader's line and the real one, on both sides of the pivot. */
const gapD = (a: number, b: number) => [G_LO, G_HI].map(w =>
  `M${xG(PIVOT_W)} ${yAtt(PIVOT_A)}L${xG(w)} ${yAtt(lineAt(a, w))}L${xG(w)} ${yAtt(lineAt(b, w))}Z`).join("");
const per10 = (slope: number) => `${slope >= 0 ? "+" : "−"}${fmt(Math.abs(Math.round(slope * 10 / 5) * 5))}`;
const PHI = find("PHI", "2024-25"), LAC = find("LAC", "2024-25");
const UNIT_X = 300, UNIT_STEP = 22;
const unitPos = (() => {
  const pos = new Map<number, { x: number; y: number }>();
  tierStats.forEach(({ rows }, k) => {
    [...rows].sort((a, b) => Number(share(b.t) >= 0.99) - Number(share(a.t) >= 0.99) || b.t.wins - a.t.wins || share(b.t) - share(a.t))
      .forEach(({ i }, n) => pos.set(i, { x: UNIT_X + n * UNIT_STEP, y: ROWS_Y[k] }));
  });
  return pos;
})();
/* Step 4 callouts: the teams that break the pattern in each row. */
const UNIT_CALLOUTS: { team: string; season: string; text: string; short?: string; above?: boolean; end?: boolean; wide?: boolean }[] = [
  { team: "UTA", season: "2024-25", text: "Jazz · 17 wins · 99% full" },
  { team: "GSW", season: "2025-26", text: "Warriors · 37 wins · 100% full", wide: true },
  { team: "MEM", season: "2024-25", text: "Grizzlies · 48 wins · 94% full", wide: true },
  { team: "OKC", season: "2024-25", text: "Thunder · 68 wins, the NBA’s best · 98.7%", short: "Thunder · 68 wins · 98.7%", end: true },
  { team: "DET", season: "2025-26", text: "Pistons · 60 wins · 96.7%", above: true, wide: true },
];
const unitCallouts = UNIT_CALLOUTS.map(c => ({ ...c, i: find(c.team, c.season) }));
const unitHot = new Set(unitCallouts.map(c => c.i));

/* Hover details: each team-season's rank within its season and its change from the season before. */
const ordinal = (n: number) => `${n}${n % 10 === 1 && n % 100 !== 11 ? "st" : n % 10 === 2 && n % 100 !== 12 ? "nd" : n % 10 === 3 && n % 100 !== 13 ? "rd" : "th"}`;
const details = teamSeasons.map((t, i) => {
  const peers = teamSeasons.filter(o => o.season === t.season);
  const winRank = 1 + peers.filter(o => o.wins > t.wins).length;
  const crowdRank = 1 + peers.filter(o => o.attendance > t.attendance).length;
  const prevSeason = SEASONS[SEASONS.indexOf(t.season as typeof SEASONS[number]) - 1];
  const prev = prevSeason ? teamSeasons[find(t.team, prevSeason)] : undefined;
  return { i, winRank, crowdRank, prev };
});

/* Map and ranking use 2025–26. Color bins: full (99%+), nearly full (95–99%), under 95%. */
const shareTone = (s: number) => (s >= 0.99 ? "acc" : s >= 0.95 ? "ink" : "mut");
const rankPos = (() => {
  const pos = new Map<number, { x: number; y: number; k: number }>();
  teamSeasons.map((t, i) => ({ t, i })).filter(d => d.t.season === LATEST)
    .sort((a, b) => share(b.t) - share(a.t))
    .forEach(({ t, i }, k) => pos.set(i, { x: L + (k + 0.5) * (R - L) / 30, y: yOcc(share(t)), k }));
  return pos;
})();
const latestOf = (team: string) => rankPos.get(find(team, LATEST))!;

/* Plus-minus board: each of the 29 seasons in which a team won more games than the year before, one row each,
   sorted from the biggest crowd gain to the biggest loss. Red bars grow right (more fans), blue bars grow left (fewer). */
const PM_X0 = 470, PM_K = 0.235, PM_Y0 = 92, PM_Y1 = 522;
const pmRows = [
  ...improvements.filter(item => item.direction === "up"),
  ...improvements.filter(item => item.direction === "flat"),
  ...improvements.filter(item => item.direction === "down").reverse(),
].map(item => ({ item, change: item.attendanceAfter - item.attendanceBefore, won: item.winsAfter - item.winsBefore }));
const pmStep = (PM_Y1 - PM_Y0) / (pmRows.length - 1);
const pmY = (k: number) => PM_Y0 + k * pmStep;
const pmEnd = (change: number) => PM_X0 + change * PM_K;
const slopeEnd = new Map<number, { i: number; dir: string; row: number }>();
pmRows.forEach(({ item }, row) => slopeEnd.set(find(item.team, item.to), { i: improvements.indexOf(item), dir: item.direction, row }));
const slopeCount = (dir: string) => improvements.filter(item => item.direction === dir).length;
const yr = (season: string) => `’${season.slice(-2)}`;
const signed = (n: number) => (n > 0 ? `+${fmt(n)}` : n < 0 ? `−${fmt(-n)}` : "0");

/* Step 10: Galen Trail's fan segments. Seats filled out of ten are illustrative, not measured. */
const FAN_X = [330, 590];
const FAN_ROWS = [
  { name: "Loyal fans", who: "Attached to the team", tone: "ink", lose: 10, win: 10, loseNote: "Keep coming, and yell at the refs", winNote: "Keep coming" },
  { name: "Casual fans", who: "Follow a team, or the winner", tone: "acc", lose: 3, win: 9, loseNote: "“They go to fewer games”", winNote: "May come as often as loyal fans", shortLose: "Fewer games", shortWin: "As often as loyal fans" },
  { name: "Not fans", who: "Clients, coworkers, guests", tone: "mut", lose: 6, win: 6, loseNote: "Come for the suite or the client", winNote: "Same as when it loses" },
];

/* Countdown (step 11): seat blocks for groups [center x, columns, rows] and single-game buyers [x, how many]. */
const CD_Y = 330;
const CD_BLOCKS: [number, number, number][] = [[190, 7, 5], [300, 6, 4], [395, 5, 3], [478, 4, 3], [535, 3, 2], [605, 2, 2]];
const CD_FANS: [number, number][] = [
  [170, 1], [230, 1], [320, 1], [390, 1], [450, 1], [500, 1], [560, 1], [610, 2], [660, 1], [700, 2],
  ...[2, 3, 3, 4, 5, 5, 6, 7, 8, 9, 10, 11].map((n, k) => [747 + k * 11, n] as [number, number]),
];

/* Step 11: a grouped icon array. One tile per Pistons home game at Little Caesars Arena, one row for
   Friday–Sunday and one for Monday–Thursday. Sold-out games are grouped at the left of each row, so the red run
   reads as a length on a shared starting line and can still be counted tile by tile. */
const weekend = (dow: number) => dow >= 4;
const IA_X0 = 318, IA_STEP = 22, IA_TW = 17, IA_TH = 30;
const IA_ROWS = [
  { key: "weekend", name: "Friday–Sunday", short: "Fri–Sun", y: 176, tone: "acc", games: pistonsGames.map((g, k) => ({ g, k })).filter(d => weekend(d.g.dow)) },
  { key: "weekday", name: "Monday–Thursday", short: "Mon–Thu", y: 306, tone: "ink", games: pistonsGames.map((g, k) => ({ g, k })).filter(d => !weekend(d.g.dow)) },
].map(row => ({ ...row, games: [...row.games].sort((a, b) => Number(b.g.sellout) - Number(a.g.sellout) || a.g.date.localeCompare(b.g.date)) }));
const iaPos = new Map<number, { x: number; y: number }>();
IA_ROWS.forEach(row => row.games.forEach(({ k }, j) => iaPos.set(k, { x: IA_X0 + j * IA_STEP, y: row.y })));
const IA_STAT_X = IA_X0 + 23 * IA_STEP + 30;
const DAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const longDate = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });

/* Seats: Chase Center, one square for every 100 seats. */
const SEAT_CX = 500, SEAT_CY = 316;
const queue = Array.from({ length: 26 }, (_, n) => ({ x: 718 + (n % 9) * 22 + (Math.floor(n / 9) % 2) * 11, y: 286 + Math.floor(n / 9) * 22 }));

/* A full NBA court drawn to the rulebook (94 × 50 ft): 16-ft lane 19 ft deep, 6-ft free-throw and centre circles,
   rim 5.25 ft from the baseline, backboard at 4 ft, 4-ft restricted arc, 3-point line 22 ft in the corners and 23.75 ft at the top. */
function NbaCourt({ cx, cy, length }: { cx: number; cy: number; length: number }) {
  const s = length / 94, w = 50 * s, x0 = cx - length / 2, y0 = cy - w / 2;
  const end = (dir: 1 | -1) => {
    const base = dir === 1 ? x0 : x0 + length, rim = base + dir * 5.25 * s, arcX = rim + dir * Math.sqrt(23.75 ** 2 - 22 ** 2) * s;
    const sweep = dir === 1 ? 1 : 0;
    return <g key={dir}>
      <rect x={dir === 1 ? base : base - 19 * s} y={cy - 8 * s} width={19 * s} height={16 * s} className="nba-court-key" />
      <circle cx={base + dir * 19 * s} cy={cy} r={6 * s} className="nba-court-line" />
      <path d={`M${base} ${cy - 22 * s}H${arcX}A${23.75 * s} ${23.75 * s} 0 0 ${sweep} ${arcX} ${cy + 22 * s}H${base}`} className="nba-court-line" />
      <path d={`M${rim} ${cy - 4 * s}A${4 * s} ${4 * s} 0 0 ${sweep} ${rim} ${cy + 4 * s}`} className="nba-court-line" />
      <path d={`M${base + dir * 4 * s} ${cy - 3 * s}V${cy + 3 * s}`} className="nba-court-board" />
      <circle cx={rim} cy={cy} r={0.75 * s} className="nba-court-rim" />
    </g>;
  };
  return <g className="nba-court-full" aria-hidden="true">
    <rect x={x0} y={y0} width={length} height={w} className="nba-court-floor" />
    {end(1)}{end(-1)}
    <path d={`M${cx} ${y0}V${y0 + w}`} className="nba-court-line" />
    <circle cx={cx} cy={cy} r={6 * s} className="nba-court-line" />
    <rect x={x0} y={y0} width={length} height={w} className="nba-court-line" />
  </g>;
}

/* The page is the floor: a full NBA court drawn to the rulebook, in feet, running down the screen.
   Scrolling through the story travels it baseline to baseline: tip-off under one basket, the answer under the other.
   94 × 50 ft; lane 16 × 19; free-throw and center circles r 6 (center inner r 2); rim 5.25 ft from the baseline;
   backboard 4 ft; restricted arc r 4; three-point line 22 ft in the corners (14.2 ft deep) and 23.75 ft at the top. */
const COURT_L = 94, COURT_W = 50, PAD_X = 1.8, PAD_Y = 4;
function CourtEnd({ flip }: { flip: boolean }) {
  const y = (v: number) => (flip ? COURT_L - v : v), sgn = flip ? -1 : 1;
  const rim = y(5.25), arcY = y(5.25 + Math.sqrt(23.75 ** 2 - 22 ** 2)), sweep = flip ? 1 : 0;
  const three = `M3 ${y(0)}V${arcY}A23.75 23.75 0 0 ${sweep} 47 ${arcY}V${y(0)}`;
  const laneY = flip ? COURT_L - 19 : 0;
  return <g>
    <path d={`${three}Z`} className="nba-floor-stain" />
    <rect x={17} y={laneY} width={16} height={19} className="nba-floor-lane" />
    <path d={`M19 ${y(19)}A6 6 0 0 ${sweep} 31 ${y(19)}`} className="nba-floor-line" />
    <path d={`M19 ${y(19)}A6 6 0 0 ${1 - sweep} 31 ${y(19)}`} className="nba-floor-line is-dash" />
    <rect x={17} y={laneY} width={16} height={19} className="nba-floor-line" />
    <path d={three} className="nba-floor-line" />
    <path d={`M21 ${y(4)}V${y(5.25)}A4 4 0 0 ${sweep} 29 ${y(5.25)}V${y(4)}`} className="nba-floor-line" />
    <path d={`M22 ${y(4)}H28`} className="nba-floor-line is-board" />
    <path d={`M25 ${y(4)}V${rim - 0.75 * sgn}`} className="nba-floor-line" />
    <circle cx={25} cy={rim} r={0.75} className="nba-floor-rim" />
    {[7, 8, 11, 14].map(d => <path key={d} d={`M16.4 ${y(d)}H17M33 ${y(d)}H33.6`} className="nba-floor-line" />)}
    <path d={`M0 ${y(28)}H${-PAD_X}M50 ${y(28)}H${50 + PAD_X}`} className="nba-floor-line" />
  </g>;
}
/* League colors on a maple floor: blue apron with the story's name along both sidelines, stained lanes, a red center circle.
   No league or team logos: the court itself carries the identity. */
function CourtFloor() {
  const X0 = -PAD_X, Y0 = -PAD_Y, FW = COURT_W + 2 * PAD_X, FL = COURT_L + 2 * PAD_Y;
  return <svg className="nba-floor-court" viewBox={`${X0} ${Y0} ${FW} ${FL}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path d={`M${X0} ${Y0}h${FW}v${FL}h${-FW}Z M0 0V${COURT_L}H${COURT_W}V0Z`} fillRule="evenodd" className="nba-floor-apron" />
    <CourtEnd flip={false} />
    <CourtEnd flip={true} />
    <circle cx={25} cy={47} r={6} className="nba-floor-center" />
    <rect x={0} y={0} width={COURT_W} height={COURT_L} className="nba-floor-line is-bound" />
    <path d={`M0 47H50`} className="nba-floor-line" />
    <circle cx={25} cy={47} r={6} className="nba-floor-line" />
    <circle cx={25} cy={47} r={2} className="nba-floor-line" />
    <text transform={`translate(${-PAD_X / 2} 47) rotate(-90)`} className="nba-floor-word">How much does winning matter?</text>
    <text transform={`translate(${COURT_W + PAD_X / 2} 47) rotate(90)`} className="nba-floor-word">NBA attendance · 2023–24 to 2025–26</text>
  </svg>;
}

const modeOf = (i: number): Mode => (i <= 0 || i >= steps.length ? "center" : steps[i].mode ?? (steps[i].variant ? "center" : "left"));
const docked = (i: number) => modeOf(i) === "dock";

/* How the chart makes room for the words, at full strength (e = 1). On phones every mode becomes a bottom panel. */
function chartMove(mode: Mode, e: number, narrow: boolean): { t: string; o: number } {
  if (mode === "center") return { t: "none", o: 1 - 0.85 * e };
  if (mode === "spread") return { t: `scale(${1 + 0.04 * e})`, o: 1 - 0.94 * e };
  if (narrow) return { t: `translateY(${-15 * e}svh) scale(${1 - 0.12 * e})`, o: 1 };
  const t = ({
    "band-top": `translateY(${12 * e}svh) scale(${1 - 0.13 * e})`,
    "band-bottom": `translateY(${-7 * e}svh) scale(${1 + 0.04 * e})`,
    dock: `translateX(${15 * e}vw) scale(${1 - 0.24 * e})`,
    margin: `translateX(${-11 * e}vw) scale(${1 - 0.12 * e})`,
    "margin-low": `translateX(${-16 * e}vw) translateY(${-3 * e}svh) scale(${1 - 0.12 * e})`,
    bleed: `translateX(${7 * e}vw) scale(${1 + 0.03 * e})`,
    left: `translateX(${20 * e}vw) scale(${1 - 0.34 * e})`,
    right: `translateX(${-20 * e}vw) scale(${1 - 0.34 * e})`,
  } as Record<string, string>)[mode];
  return { t, o: 1 };
}
/* Where the words come from as they arrive: the direction of the space they fill. */
function textFrom(mode: Mode, shift: number, narrow: boolean) {
  if (mode === "center" || mode === "spread") return `translateY(${shift * 0.25}px)`;
  if (narrow) return `translateY(${shift}px)`;
  if (mode === "band-top") return `translateY(${-shift * 0.6}px)`;
  if (mode === "band-bottom" || mode === "margin-low") return `translateY(${shift * 0.6}px)`;
  return `translateX(${mode === "left" || mode === "dock" || mode === "bleed" ? -shift : shift}px)`;
}

/* One step's scroll distance (0 → 1): the text slides in beside the chart and holds for reading,
   then slides away while the chart returns to the center at full size and stays there on its own.
   The intro only fades out; the closing only fades in. */
const ramp = (x: number, a: number, b: number) => Math.min(1, Math.max(0, (x - a) / (b - a)));
function textLevel(step: number, p: number) {
  if (step === 0) return 1 - ramp(p, 0.3, 0.7);
  if (step === steps.length - 1) return ramp(p, 0.05, 0.3);
  /* Docked steps hand over to each other: the words stay until the next docked step's words arrive. */
  const fromDock = docked(step) && docked(step - 1), toDock = docked(step) && docked(step + 1);
  return (fromDock ? ramp(p, 0, 0.06) : ramp(p, 0.02, 0.12)) * (1 - (toDock ? ramp(p, 0.92, 1) : ramp(p, 0.42, 0.54)));
}
/* The chart's own level: in a run of docked steps it stays docked, so it never moves while the reader draws. */
function chartLevel(step: number, p: number) {
  if (!docked(step)) return textLevel(step, p);
  return (docked(step - 1) ? 1 : ramp(p, 0.02, 0.12)) * (1 - (docked(step + 1) ? 0 : ramp(p, 0.42, 0.54)));
}
const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);

export function NbaScrolly() {
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [hoverGame, setHoverGame] = useState<number | null>(null);
  /* The reader's guess, as fans per extra win; null until they draw. */
  const [guess, setGuess] = useState<number | null>(null);
  const [guessEnd, setGuessEnd] = useState(66);
  const drawing = useRef(false);
  const spacerRefs = useRef<(HTMLElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const chartWrap = useRef<HTMLDivElement>(null);
  const chartTitle = useRef<HTMLParagraphElement>(null);
  const floor = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);

  /* Scroll drives everything. Each step is a tall invisible spacer; while it passes the middle of the screen,
     its text fades in, holds for reading, then fades out so the chart is left on its own before the next step. */
  useEffect(() => {
    let frame = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const update = () => {
      frame = 0;
      const mid = window.innerHeight * 0.5;
      let current = 0, progress = 0;
      spacerRefs.current.forEach((el, i) => {
        if (!el) return;
        const box = el.getBoundingClientRect();
        if (box.top <= mid) { current = i; progress = Math.min(1, Math.max(0, (mid - box.top) / box.height)); }
      });
      setActive(prev => (prev === current ? prev : current));
      /* Travel the court: the floor is sized so the sidelines sit at the screen edges (phones zoom in on the middle). */
      if (floor.current && section.current) {
        const w = window.innerWidth, h = window.innerHeight;
        const ft = Math.max(w / (COURT_W + 2 * PAD_X), h / 36);
        const len = (COURT_L + 2 * PAD_Y) * ft, wid = (COURT_W + 2 * PAD_X) * ft;
        stage.current?.style.setProperty("--apron", `${Math.max(0, (w - COURT_W * ft) / 2)}px`);
        const box = section.current.getBoundingClientRect(), run = Math.max(1, box.height - h);
        const f = Math.min(1, Math.max(0, -box.top / run));
        floor.current.style.width = `${wid}px`;
        floor.current.style.height = `${len}px`;
        /* Start with the near baseline at the top edge and finish with the far one at the bottom edge. */
        const edgeY = PAD_Y * ft;
        floor.current.style.transform = `translate(${(w - wid) / 2}px, ${-edgeY - Math.max(0, len - 2 * edgeY - h) * f}px)`;
      }
      const level = textLevel(current, progress), cl = chartLevel(current, progress);
      const eased = reduce ? (cl > 0.5 ? 1 : 0) : ease(cl);
      const mode = modeOf(current), narrow = window.innerWidth <= 760;
      const edge = current === 0 || current === steps.length - 1;
      if (chartWrap.current) {
        const { t, o } = edge ? { t: "none", o: 1 } : chartMove(mode, eased, narrow);
        chartWrap.current.style.transform = t;
        chartWrap.current.style.opacity = String(o);
      }
      if (chartTitle.current) chartTitle.current.style.opacity = String(edge ? 0 : 1 - Math.max(level, cl));
      if (stage.current) {
        stage.current.dataset.text = Math.max(level, cl) > 0.1 ? "on" : "off";
        stage.current.dataset.mode = mode;
        /* The floor shows at full strength only for the opening and the ending; under charts and text it steps back. */
        stage.current.dataset.floor = (current === 0 && progress < 0.55) || current === steps.length - 1 ? "full" : "dim";
      }
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const o = i === current ? textLevel(i, progress) : 0;
        el.style.opacity = String(o);
        el.style.visibility = o < 0.02 ? "hidden" : "visible";
        if (!reduce) {
          el.style.transform = i === 0 ? `translateY(${(1 - o) * 12}px)` : textFrom(modeOf(i), (1 - ease(o)) * 48, narrow);
        }
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); };
  }, []);

  const layout = steps[active].layout;

  /* Pointer → chart units → slope of a line through the league-average point. */
  const guessFrom = (e: ReactPointerEvent<SVGRectElement>) => {
    const el = svg.current, m = el?.getScreenCTM();
    if (!el || !m) return;
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    const wins = 10 + (pt.x - GX0) / (GX1 - GX0) * 60, fans = 15000 + (B - pt.y) / (B - T) * 6000;
    const dw = wins - PIVOT_W;
    if (Math.abs(dw) < 4) return;
    const slope = Math.max(-150, Math.min(250, (fans - PIVOT_A) / dw));
    setGuess(Math.round(slope * 2) / 2);
    setGuessEnd(dw > 0 ? 66 : 16);
  };
  const startGuess = (e: ReactPointerEvent<SVGRectElement>) => {
    if (layout !== "guess") return;
    drawing.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    guessFrom(e);
  };
  const moveGuess = (e: ReactPointerEvent<SVGRectElement>) => { if (drawing.current && layout === "guess") guessFrom(e); };
  const endGuess = () => { drawing.current = false; };
  const keyGuess = (e: { key: string; preventDefault: () => void }) => {
    if (layout !== "guess" || (e.key !== "ArrowUp" && e.key !== "ArrowDown")) return;
    e.preventDefault();
    setGuess(g => Math.max(-150, Math.min(250, (g ?? 0) + (e.key === "ArrowUp" ? 10 : -10))));
  };
  const on = (...names: Layout[]) => (names.includes(layout) ? 1 : 0);

  const dots = useMemo(() => teamSeasons.map((t, i) => {
    const occ = share(t), latest = t.season === LATEST;
    let x = xW(t.wins), y = yOcc(occ), r = 5.5, opacity = 0.55, tone = "ink";
    switch (layout) {
      case "intro": opacity = 0.13; break;
      case "records": {
        const p = swarm.get(i)!, key = i === stBest.i || i === stWorst.i;
        x = p.x; y = p.y; r = ST_W / 2; tone = key ? "acc" : t.wins >= 41 ? "ink" : "soft";
        opacity = t.season !== LATEST ? 0 : 1; break;
      }
      case "guess": x = xG(t.wins); y = yAtt(t.attendance); r = 4.5; opacity = 0; break;
      case "reveal": { const key = i === PHI || i === LAC; x = xG(t.wins); y = yAtt(t.attendance); r = key ? 6.5 : 4.5; tone = key ? "acc" : "ink"; opacity = key ? 1 : 0.32; break; }
      case "full": { const p = unitPos.get(i)!; x = p.x; y = p.y; r = 7; tone = occ >= 0.99 ? "acc" : "ink"; opacity = occ >= 0.99 ? 1 : 0.22; break; }
      case "map": { const g = geo[t.team]; x = g.x; y = g.y; r = g.r; tone = shareTone(occ); opacity = latest ? 0.8 : 0; break; }
      case "rank": case "demand": case "seats": case "end": {
        const p = latest ? rankPos.get(i)! : latestOf(t.team); x = p.x; y = latest ? p.y : yOcc(1); r = 6.5;
        tone = occ >= 0.99 ? "acc" : "ink";
        opacity = !latest || layout === "seats" || layout === "end" ? 0 : layout === "demand" ? (occ >= 0.99 ? 0.95 : 0.18) : (occ >= 0.99 ? 1 : 0.55);
        break;
      }
      case "slope": {
        const end = slopeEnd.get(i);
        if (end) {
          const row = pmRows[end.row];
          x = pmEnd(row.change); y = pmY(end.row); r = 5.5;
          tone = end.dir === "up" ? "acc" : end.dir === "down" ? "ink" : "mut"; opacity = 1;
        } else { x = PM_X0; y = (PM_Y0 + PM_Y1) / 2; r = 2; opacity = 0; }
        break;
      }
      case "dim": opacity = 0.07; break;
      case "fans": case "calendar": case "timeline": opacity = 0; break;
    }
    return { x, y, r, opacity, tone };
  }), [layout]);

  const interactive = ["records", "reveal", "full", "map", "rank", "slope", "demand"].includes(layout);
  const showAtt = false;
  const showOcc = layout === "rank" || layout === "demand";

  /* SVG units → stage pixels, for the hover cards. */
  const toStage = (x: number, y: number) => {
    if (!svg.current || !stage.current) return null;
    const box = svg.current.getBoundingClientRect(), host = stage.current.getBoundingClientRect();
    const s = Math.min(box.width / W, box.height / H);
    return { left: box.left - host.left + (box.width - W * s) / 2 + x * s, top: box.top - host.top + (box.height - H * s) / 2 + y * s, s };
  };
  const tip = (() => {
    if (hover === null || !interactive || dots[hover].opacity < 0.05) return null;
    const at = toStage(dots[hover].x, dots[hover].y - (layout === "map" ? dots[hover].r : 0));
    if (!at) return null;
    const end = layout === "slope" ? slopeEnd.get(hover) : undefined;
    return { ...at, t: teamSeasons[hover], change: end ? improvements[end.i] : undefined, i: hover };
  })();
  const gameTip = (() => {
    if (hoverGame === null || layout !== "calendar") return null;
    const g = pistonsGames[hoverGame], p = iaPos.get(hoverGame)!, at = toStage(p.x + IA_TW / 2, p.y - IA_TH / 2 - 4);
    return at ? { ...at, g } : null;
  })();
  const hoveredSlope = layout === "slope" && hover !== null ? slopeEnd.get(hover)?.i : undefined;

  const hint = ({
    records: "Hover over a column to see the team’s record.",
    guess: "Drag on the chart, or focus it and use the arrow keys. Then keep scrolling.",
    reveal: "Hover over any dot to see the team; its other seasons light up.",
    full: "Hover over a dot to see the team and how full its arena was.",
    map: "Hover over a circle to see the arena, its market and its crowd.",
    rank: "Hover over a dot to see the team’s record and crowd.",
    demand: "Hover over a dot to see the team’s record and crowd.",
    slope: "Hover over the end of a bar to see the team and both seasons.",
    calendar: "Hover over a tile to see the date, the opponent, the crowd and any promotion.",
  } as Partial<Record<Layout, string>>)[layout];

  const mavs = latestOf("DAL"), pistons = latestOf("DET"), wizards = latestOf("WAS");

  return (
    <section className="nba-scrolly" aria-label="Scroll-driven data story" ref={section}>
      <div className="nba-stage" ref={stage}>
        <div className="nba-floor" ref={floor}><CourtFloor /></div>
        <div className="nba-floor-veil" aria-hidden="true" />
        <div className="nba-chart-wrap" ref={chartWrap}>
        <svg ref={svg} className={`nba-chart nba-layout-${layout}`} viewBox={`0 0 ${W} ${H}`} role="img" shapeRendering="geometricPrecision" textRendering="geometricPrecision"
          aria-label="NBA home attendance, 2023–24 to 2025–26: wins and crowds, a map of arenas, a ranking by capacity, the Warriors’ arena, season-to-season changes, the Pistons’ home calendar and a ticket-buying timeline. The chart changes as you scroll.">
          <defs>
            <clipPath id="nba-frame"><rect x={0} y={0} width={W} height={H} /></clipPath>
            <linearGradient id="nba-fade-y" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".14" stopColor="#fff" stopOpacity="1" />
              <stop offset=".93" stopColor="#fff" stopOpacity="1" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <mask id="nba-map-mask"><rect x={0} y={0} width={W} height={H} fill="url(#nba-fade-y)" /></mask>
          </defs>

          {/* Base map for the map step */}
          <g className="nba-layer nba-map" style={{ opacity: on("map") }} clipPath="url(#nba-frame)">
            <g mask="url(#nba-map-mask)">
              {mapNeighbors.map((d, k) => <path key={k} d={d} className="nba-map-neighbor" />)}
              {mapStates.map(st => <path key={st.abbr} d={st.d} className="nba-map-state" />)}
              {mapStates.filter(st => st.label).map(st => <text key={st.abbr} x={st.x} y={st.y + 3.5} textAnchor="middle" className="nba-map-abbr">{st.abbr}</text>)}
            </g>
          </g>

          <g className="nba-axis" style={{ opacity: showAtt ? 1 : 0 }}>
            {[16000, 17000, 18000, 19000, 20000, 21000].map(v => <g key={v}>
              <path d={`M${L} ${yAtt(v)}H${R}`} className="nba-grid" />
              <text x={L - 12} y={yAtt(v) + 4} textAnchor="end">{fmt(v)}</text>
            </g>)}
            <text x={L - 12} y={T - 30} className="nba-axis-title nba-wide-only">Average announced home attendance</text>
            <text x={L - 12} y={B + 52} className="nba-axis-title nba-narrow-only">↑ Average home crowd</text>
          </g>
          <g className="nba-axis" style={{ opacity: showOcc ? 1 : 0 }}>
            {[0.8, 0.9].map(v => <g key={v}>
              <path d={`M${L} ${yOcc(v)}H${R}`} className="nba-grid" />
              <text x={L - 12} y={yOcc(v) + 4} textAnchor="end">{`${Math.round(v * 100)}%`}</text>
            </g>)}
            <text x={L - 12} y={yOcc(1) + 4} textAnchor="end">100%</text>
          </g>
          <g className="nba-standings" style={{ opacity: layout === "records" ? 1 : 0 }}>
            <text x={stX(0) - 16} y={stY(82) + 4} textAnchor="end" className="nba-st-scale">82</text>
            <text x={stX(0) - 16} y={stY(41) + 4} textAnchor="end" className="nba-st-scale">41</text>
            <text x={stX(0) - 16} y={B + 4} textAnchor="end" className="nba-st-scale">0</text>
            {stOrder.map(({ t, i }, k) => {
              const key = i === stBest.i || i === stWorst.i;
              return <g key={t.team} className={`nba-st-col${key ? " is-key" : t.wins >= 41 ? " is-win" : " is-lose"}`}>
                <rect x={stX(k) - ST_W / 2} y={stY(82) - ST_W / 2} width={ST_W} height={B - stY(82) + ST_W / 2} rx={ST_W / 2} className="nba-st-track" />
                <path d={`M${stX(k)} ${B}V${stY(t.wins)}`} className="nba-st-fill" />
                <text x={stX(k)} y={B + 20} textAnchor="middle" className="nba-st-abbr nba-wide-only">{t.team}</text>
              </g>;
            })}
            <path d={`M${stX(0) - 12} ${stY(41)}H${stX(29) + 12}`} className="nba-st-half" />
            <text x={stX(29) + 12} y={stY(41) - 8} textAnchor="end" className="nba-st-half-label nba-wide-only">.500</text>
            {/* The gap: from the best team's win total down to the worst team's */}
            <path d={`M${stX(0) + 12} ${stY(stBest.t.wins)}H${stX(29) + 46}M${stX(29) + 12} ${stY(stWorst.t.wins)}H${stX(29) + 46}`} className="nba-st-guide" />
            <path d={`M${stX(29) + 46} ${stY(stBest.t.wins)}V${stY(stWorst.t.wins)}`} className="nba-st-bracket" />
            <text x={stX(29) + 60} y={(stY(stBest.t.wins) + stY(stWorst.t.wins)) / 2 + 6} className="nba-st-gap">{stBest.t.wins - stWorst.t.wins}</text>
            <text x={stX(29) + 60} y={(stY(stBest.t.wins) + stY(stWorst.t.wins)) / 2 + 28} className="nba-st-gap-label nba-wide-only">wins apart</text>
            <text x={stX(29) + 60} y={(stY(stBest.t.wins) + stY(stWorst.t.wins)) / 2 + 48} className="nba-st-gap-note nba-wide-only">{`${seasonGap("2023-24")} in 2023–24`}</text>
            <text x={stX(29) + 60} y={(stY(stBest.t.wins) + stY(stWorst.t.wins)) / 2 + 64} className="nba-st-gap-note nba-wide-only">{`${seasonGap("2024-25")} in 2024–25`}</text>
          </g>

          {/* Ranking: a stem from the 100% line to each team's dot, team codes along the bottom */}
          <g className="nba-layer" style={{ opacity: showOcc ? 1 : 0 }}>
            {[...rankPos.entries()].map(([i, p]) => (
              <path key={i} d={`M${p.x} ${yOcc(1)}V${p.y}`} className={`nba-stem${share(teamSeasons[i]) >= 0.99 ? " is-acc" : ""}`}
                style={{ opacity: layout === "demand" && share(teamSeasons[i]) < 0.99 ? 0.25 : 1 }} />
            ))}
            {[...rankPos.entries()].map(([i, p]) => (
              <text key={i} x={p.x} y={B + 22} textAnchor="middle" className="nba-abbr">{teamSeasons[i].team}</text>
            ))}
          </g>
          <path className="nba-ceiling" d={`M${L} ${yOcc(1)}H${R}`} style={{ strokeDashoffset: showOcc ? 0 : R - L }} />

          {/* Steps 2–3, editorial: a plain chart; the reader's line and the real line carry their own labels, no panels. */}
          <g className="nba-layer" style={{ opacity: on("guess", "reveal") }}>
            <path d={`M${GX0} ${B}H${GX1}`} className="nba-gaxis" />
            {[20, 30, 40, 50, 60, 70].map(v => <text key={v} x={xG(v)} y={B + 22} textAnchor="middle" className="nba-gtick">{v}</text>)}
            <text x={GX1} y={B + 46} textAnchor="end" className="nba-gtitle">Wins in an 82-game season</text>
            {[16000, 17000, 18000, 19000, 20000, 21000].map(v => <g key={v}>
              <path d={`M${GX0} ${yAtt(v)}H${GX1}`} className="nba-ggrid" />
              <text x={GX0 - 10} y={yAtt(v) + 4} textAnchor="end" className="nba-gtick">{fmt(v)}</text>
            </g>)}
            <text x={GX0 - 10} y={T - 12} className="nba-gtitle nba-wide-only">Average home crowd</text>
          </g>

          <g className="nba-layer" style={{ opacity: on("reveal") }}>
            {guess !== null && <path d={gapD(guess, FIT_SLOPE)} className="nba-gap" />}
            <path d={lineD(FIT_SLOPE)} className="nba-fit-line" />
          </g>
          <g className="nba-layer" style={{ opacity: on("guess", "reveal") }}>
            {guess !== null && <path d={lineD(guess)} className="nba-guess-line" />}
            <circle cx={xG(PIVOT_W)} cy={yAtt(PIVOT_A)} r={5} className="nba-guess-pivot" />
          </g>
          {/* Labels at the right end of each line, like a newspaper chart */}
          <g className="nba-layer" style={{ opacity: on("guess", "reveal") }}>
            {guess !== null && (() => {
              const y = yAtt(Math.max(15000, Math.min(21000, lineAt(guess, G_HI))));
              const fitY = yAtt(lineAt(FIT_SLOPE, G_HI));
              const ly = layout === "reveal" && Math.abs(y - fitY) < 46 ? (y < fitY ? fitY - 46 : fitY + 46) : y;
              return <text key={`guess-${per10(guess)}`} x={xG(G_HI) + 14} y={ly - 4} className="nba-endlabel"><tspan x={xG(G_HI) + 14} className="nba-endlabel-num">{per10(guess)}</tspan><tspan x={xG(G_HI) + 14} dy="1.35em" className="nba-wide-only">fans a game</tspan><tspan x={xG(G_HI) + 14} dy="1.2em" className="nba-wide-only">per 10 more wins</tspan><tspan x={xG(G_HI) + 14} dy="1.35em" className="nba-narrow-only">per 10 wins</tspan><tspan x={xG(G_HI) + 14} dy="1.2em" className="nba-endlabel-who">your guess</tspan></text>;
            })()}
          </g>
          <g className="nba-layer" style={{ opacity: on("reveal") }}>
            <text x={xG(G_HI) + 14} y={yAtt(lineAt(FIT_SLOPE, G_HI)) - 4} className="nba-endlabel is-acc"><tspan x={xG(G_HI) + 14} className="nba-endlabel-num">{per10(FIT_SLOPE)}</tspan><tspan x={xG(G_HI) + 14} dy="1.35em" className="nba-wide-only">fans a game</tspan><tspan x={xG(G_HI) + 14} dy="1.2em" className="nba-wide-only">per 10 more wins</tspan><tspan x={xG(G_HI) + 14} dy="1.35em" className="nba-narrow-only">per 10 wins</tspan><tspan x={xG(G_HI) + 14} dy="1.2em" className="nba-endlabel-who">actual</tspan></text>
          </g>
          <g className="nba-layer" style={{ opacity: on("guess") }}>
            <g transform={`translate(${xG(guessEnd)} ${yAtt(guess === null ? PIVOT_A : lineAt(guess, guessEnd))})`} className="nba-handle">
              {guess === null && <circle r={18} className="nba-handle-pulse" />}
              <circle r={9} className="nba-handle-knob" />
            </g>
            {guess === null && <text x={xG(guessEnd)} y={yAtt(PIVOT_A) - 26} textAnchor="middle" className="nba-gnote is-strong">Drag up or down</text>}
            <text x={xG(PIVOT_W)} y={yAtt(PIVOT_A) + 26} textAnchor="middle" className="nba-gnote">League average: 41 wins, 18,192 a game</text>
          </g>
          <rect x={GX0} y={T - 12} width={GX1 - GX0} height={B - T + 12} className="nba-guess-hit" tabIndex={layout === "guess" ? 0 : -1}
            aria-label="Draw your guess: drag up or down, or use the arrow keys, to tilt a line through the league average"
            onPointerDown={startGuess} onPointerMove={moveGuess} onPointerUp={endGuess} onPointerCancel={endGuess} onKeyDown={keyGuess} />
          <g className="nba-annot nba-labels" style={{ opacity: on("reveal") }}>
            <text x={xG(24) + 12} y={yAtt(teamSeasons[PHI].attendance) + 5} className="is-acc">76ers, 24 wins</text>
            <text x={xG(50) + 12} y={yAtt(teamSeasons[LAC].attendance) + 5} className="is-acc">Clippers, 50 wins</text>
          </g>

          {/* Step 4: the same dots in four rows, one per win group */}
          <g className="nba-layer" style={{ opacity: on("full") }}>
            {TIERS.map((g, k) => <text key={k} x={L} y={ROWS_Y[k] - 4} className="nba-unit-name">{g.label}</text>)}
          </g>

          {/* Step 3: the same dots in rows, one row per win group */}
          <g className="nba-layer nba-units" style={{ opacity: on("full") }}>
            {tierStats.map((g, k) => (
              <g key={k}>
                <text x={L} y={ROWS_Y[k] + 27} className="nba-unit-pct">{`${Math.round(g.full / g.n * 100)}%`}</text>
                <text x={L} y={ROWS_Y[k] + 45} className="nba-unit-share nba-wide-only">{`${g.full} of ${g.n} seasons full`}</text>
              </g>
            ))}
            {/* Every dot is a team-season: its team's abbreviation sits underneath. */}
            <g className="nba-wide-only-g">
              {teamSeasons.map((t, i) => {
                const p = unitPos.get(i)!;
                return <text key={i} x={p.x} y={p.y + 21} textAnchor="middle" className={`nba-unit-abbr${unitHot.has(i) ? " is-hot" : ""}`}>{t.team}</text>;
              })}
            </g>
            {unitCallouts.map(c => {
              const p = unitPos.get(c.i)!, full = share(teamSeasons[c.i]) >= 0.99;
              const y = c.above ? p.y - 16 : p.y + 46;
              return <g key={c.i} className={`nba-unit-call${full ? " is-acc" : ""}${c.wide ? " nba-wide-only-g" : ""}`}>
                <path d={c.above ? `M${p.x} ${p.y - 9}V${p.y - 12}` : `M${p.x} ${p.y + 26}V${p.y + 34}`} />
                <text x={c.end ? p.x + 6 : p.x - 6} y={y} textAnchor={c.end ? "end" : "start"}>
                  {c.short ? <><tspan className="nba-wide-only">{c.text}</tspan><tspan className="nba-narrow-only">{c.short}</tspan></> : c.text}
                </text>
              </g>;
            })}
            <text x={UNIT_X - 7} y={ROWS_Y[0] - 44} className="nba-unit-key"><tspan className="is-acc">●</tspan> 99% of capacity or more  <tspan className="is-mut">●</tspan> less than 99%</text>
          </g>

          {/* Plus-minus board: bars under the dots, so each bar's end stays hoverable */}
          <g className="nba-layer nba-pm" style={{ opacity: on("slope") }}>
            <text x={PM_X0 - 12} y={PM_Y0 - 22} textAnchor="end" className="nba-pm-head">← Fewer fans</text>
            <text x={PM_X0 + 12} y={PM_Y0 - 22} className="nba-pm-head">More fans →</text>
            {[-800, -400, 400, 800, 1200].map(v => <path key={v} d={`M${pmEnd(v)} ${PM_Y0 - 10}V${PM_Y1 + 10}`} className="nba-pm-grid" />)}
            {pmRows.map(({ item, change, won }, k) => {
              const y = pmY(k), end = pmEnd(change), up = change > 0, flat = change === 0;
              const ends = k === 0 || k === pmRows.length - 1 ? "" : " nba-wide-only";
              const hot = hoveredSlope === improvements.indexOf(item);
              return <g key={k} className={`nba-pm-row is-${item.direction}${hot ? " is-hover" : ""}`}>
                {!flat && <path d={`M${PM_X0} ${y}H${end}`} className="nba-pm-bar" />}
                <text x={up ? PM_X0 - 12 : PM_X0 + 12} y={y + 4} textAnchor={up ? "end" : "start"} className={`nba-pm-team${ends}`}>
                  <tspan className="nba-pm-abbr">{item.team}</tspan><tspan className="nba-pm-yr">{` ${yr(item.to)}`}</tspan><tspan className="nba-pm-won">{` +${won} W`}</tspan>
                </text>
                {!flat && <text x={up ? end + 10 : end - 10} y={y + 4} textAnchor={up ? "start" : "end"} className={`nba-pm-val${ends}`}>{signed(change)}</text>}
                {flat && <text x={PM_X0 + 112} y={y + 4} className="nba-pm-flat nba-wide-only">no change</text>}
              </g>;
            })}
            <path d={`M${PM_X0} ${PM_Y0 - 12}V${PM_Y1 + 12}`} className="nba-pm-zero" />
            <g className="nba-pm-big is-up">
              <text x={L + 4} y={PM_Y0 + 70} className="nba-pm-num">{slopeCount("up")}</text>
              <text x={L + 6} y={PM_Y0 + 98} className="nba-pm-cap">crowds grew</text>
            </g>
            <g className="nba-pm-big is-down">
              <text x={PM_X0 + 230} y={PM_Y1 - 26} className="nba-pm-num">{slopeCount("down")}</text>
              <text x={PM_X0 + 232} y={PM_Y1 + 2} className="nba-pm-cap">crowds shrank</text>
            </g>
            <text x={L + 6} y={B + 58} className="nba-axis-title nba-wide-only">Change in average announced home attendance in a season the team won more games · W = wins gained</text>
          </g>

          {/* Seats: Chase Center, one square per 100 seats */}
          <g className="nba-layer nba-seats" style={{ opacity: on("seats") }}>
            {seatCells.map(([x, y], k) => (
              <rect key={k} x={x - 5.5} y={y - 5.5} width={11} height={11} rx={2} className="nba-seat"
                style={{ transitionDelay: layout === "seats" ? `${300 + k * 7}ms` : "0ms" }} />
            ))}
            <NbaCourt cx={SEAT_CX} cy={SEAT_CY} length={176} />
            <text x={SEAT_CX} y={490} textAnchor="middle" className="nba-seat-figure">18,064 seats</text>
            {[["2023–24", 46], ["2024–25", 48], ["2025–26", 37]].map(([season, wins], k) => (
              <g key={season}>
                <text x={120} y={250 + k * 56} className="nba-seat-season">{season}</text>
                <text x={120} y={272 + k * 56} className="nba-seat-sub">{wins} wins<tspan className="nba-wide-only"> · 18,064 a game</tspan></text>
              </g>
            ))}
            {queue.map((q, k) => <circle key={k} cx={q.x} cy={q.y} r={5} className="nba-queue" />)}
            <text x={718} y={256} className="nba-seat-sub"><tspan x={718}>Anyone else who wanted in</tspan><tspan x={718} dy="1.25em" className="nba-wide-only">never shows up in the number</tspan><tspan x={718} dy="1.25em" className="nba-narrow-only">isn’t counted</tspan></text>
            <text x={718} y={372} className="nba-seat-note">Illustration, not data</text>
            <rect x={SEAT_CX - 92} y={508} width={11} height={11} rx={2} className="nba-seat is-key" />
            <text x={SEAT_CX - 74} y={518} className="nba-seat-sub">= 100 seats; 181 squares, the last holds 64</text>
          </g>

          {/* Icon array: Pistons home games, 2025–26 */}
          <g className="nba-layer nba-ia" style={{ opacity: on("calendar") }}>
            <g className="nba-ia-key nba-wide-only-g">
              <rect x={IA_X0} y={88} width={13} height={22} rx={3} className="is-on" /><text x={IA_X0 + 22} y={104}>Sold out</text>
              <rect x={IA_X0 + 110} y={88} width={13} height={22} rx={3} className="is-off" /><text x={IA_X0 + 132} y={104}>Not sold out</text>
              <text x={IA_X0 + 250} y={104} className="nba-wide-only">One tile per home game</text>
            </g>
            {IA_ROWS.map(row => {
              const sold = row.games.filter(d => d.g.sellout).length, n = row.games.length;
              return <g key={row.key} className={`nba-ia-row is-${row.tone}`}>
                <text x={L - 12} y={row.y - 6} className="nba-ia-name nba-wide-only">{row.name}</text>
                <text x={IA_X0} y={row.y - IA_TH / 2 - 14} className="nba-ia-name nba-narrow-only">{`${row.short} · ${sold} of ${n} sold out`}</text>
                <text x={L - 12} y={row.y + 18} className="nba-ia-count nba-wide-only">{`${n} home games`}</text>
                {row.games.map(({ g, k }, j) => (
                  <rect key={g.date} x={IA_X0 + j * IA_STEP} y={row.y - IA_TH / 2} width={IA_TW} height={IA_TH} rx={3.5}
                    className={`nba-ia-tile ${g.sellout ? "is-on" : "is-off"}${hoverGame === k ? " is-hover" : ""}`}
                    onPointerEnter={() => setHoverGame(k)} onPointerLeave={() => setHoverGame(null)} />
                ))}
                <path d={`M${IA_X0 - 2} ${row.y + IA_TH / 2 + 10}H${IA_X0 + sold * IA_STEP - IA_STEP + IA_TW + 2}`} className="nba-ia-run" />
                <text x={IA_STAT_X} y={row.y + 8} className="nba-ia-stat nba-wide-only">{`${sold} of ${n}`}</text>
                <text x={IA_STAT_X} y={row.y + 30} className="nba-ia-pct nba-wide-only">{`sold out · ${Math.round(sold / n * 100)}%`}</text>
              </g>;
            })}
          </g>

          {dots.map((d, i) => (
            <circle key={i} r={d.r} className={`nba-dot is-${d.tone}`}
              style={{ ...({ r: d.r } as object), transform: `translate(${d.x}px, ${d.y}px)`, opacity: d.opacity, transitionDelay: layout === "reveal" || layout === "full" || layout === "records" || layout === "map" ? `${(i % 30) * 14}ms` : "0ms" }}
              onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)} />
          ))}

          {hover !== null && ["records", "reveal"].includes(layout) && dots[hover].opacity > 0.05 && (() => {
            const team = teamSeasons[hover].team;
            const mine = teamSeasons.map((t, i) => ({ t, i })).filter(d => d.t.team === team);
            const pts = mine.map(d => dots[d.i]);
            return <g className="nba-hover" aria-hidden="true">
              {layout === "records" && (() => { const t = teamSeasons[hover], p = dots[hover]; return <g>
                <circle cx={p.x} cy={p.y} r={12} />
                <text x={p.x} y={p.y - 20} textAnchor="middle">{`${t.team} ${t.wins}–${82 - t.wins}`}</text>
              </g>; })()}
              {layout !== "records" && <path d={`M${pts.map(p => `${p.x} ${p.y}`).join("L")}`} />}
              {layout !== "records" && mine.map(({ t, i }) => <g key={i}>
                <circle cx={dots[i].x} cy={dots[i].y} r={10} />
                <text x={dots[i].x + 13} y={dots[i].y - 9}>{seasonLabel(t.season).slice(2)}</text>
              </g>)}
            </g>;
          })()}
          {hover !== null && ["map", "rank", "demand", "slope", "full"].includes(layout) && dots[hover].opacity > 0.05 && (
            <circle className="nba-hover-ring" cx={dots[hover].x} cy={dots[hover].y} r={dots[hover].r + 4} aria-hidden="true" />
          )}

          {/* What each chart shows: one quiet line at the top left, there for the whole step */}
          {steps[active].head && (
            <text key={`head-${active}`} x={L - 12} y={40} className="nba-chart-head">
              <tspan className="nba-wide-only">{steps[active].head![0]}</tspan><tspan className="nba-narrow-only">{steps[active].head![1]}</tspan>
            </text>
          )}

          {/* Annotations, one group per step */}
          <g className="nba-annot nba-labels" style={{ opacity: on("records") }}>
            {/* Best and worst records as solid tags lifted clear of the neighbouring columns, with a short leader down to the bar */}
            {[stBest, stWorst].flatMap(d => [{ ...d, big: false }, { ...d, big: true }]).map(({ t, i, big }, n) => {
              const cx = stX(stCol.get(t.team)!), top = stY(t.wins) - ST_W / 2, w = big ? 158 : 86, h = big ? 44 : 24;
              const first = i === stBest.i, left = first ? cx - ST_W / 2 - 2 : cx + ST_W / 2 + 2 - w, y = top - (big ? 34 : 22) - h;
              return <g key={n} className={`nba-st-tag${big ? " is-big nba-narrow-only-g" : " nba-wide-only-g"}`}>
                <path d={`M${cx} ${y + h}V${top - 3}`} />
                <rect x={left} y={y} width={w} height={h} rx={h / 2} />
                <text x={left + w / 2} y={y + h / 2 + (big ? 9 : 5)} textAnchor="middle">{`${t.team} ${t.wins}–${82 - t.wins}`}</text>
              </g>;
            })}
          </g>
          <g className="nba-annot nba-labels" style={{ opacity: on("map") }}>
            <text x={geo.NOP.x - 50} y={geo.NOP.y + 40} className="is-acc"><tspan x={geo.NOP.x - 50}>New Orleans · 0.97 million</tspan><tspan x={geo.NOP.x - 50} dy="1.2em">98% full</tspan></text>
            <text x={geo.WAS.x + 24} y={geo.WAS.y + 22} className="is-acc"><tspan x={geo.WAS.x + 24}>Washington<tspan className="nba-wide-only"> · 6.5 million</tspan></tspan><tspan x={geo.WAS.x + 24} dy="1.2em">79% full</tspan></text>
            <text x={geo.NYK.x + 34} y={geo.NYK.y + 18} className="nba-wide-only">New York · 20.1 million</text>
          </g>
          <g className="nba-map-legend" style={{ opacity: on("map") }}>
            <text x={96} y={418} className="nba-legend-head">2025–26 crowd vs. capacity</text>
            {[["acc", "99% or more"], ["ink", "95–99%"], ["mut", "Under 95%"]].map(([tone, label], k) => (
              <g key={tone}>
                <circle cx={104} cy={438 + k * 24} r={7} className={`nba-legend-dot is-${tone}`} />
                <text x={118} y={443 + k * 24}>{label}</text>
              </g>
            ))}
            <g className="nba-wide-only">
              <text x={96} y={516} className="nba-legend-head">Metro population</text>
              {mapLegend.map((m, k) => (
                <g key={m.pop}>
                  <circle cx={110 + [0, 40, 104][k]} cy={578 - m.r} r={m.r} className="nba-legend-size" />
                  <text x={110 + [0, 40, 104][k]} y={596} textAnchor="middle">{m.pop >= 1e7 ? "20M" : `${m.pop / 1e6}M`}</text>
                </g>
              ))}
            </g>
          </g>
          <g className="nba-annot nba-labels" style={{ opacity: on("rank") }}>
            <text x={L + 8} y={T + 6} className="is-acc">13 of 30 teams at 99% of capacity or more</text>
            <path d={`M${mavs.x} ${mavs.y - 10}V${mavs.y - 34}`} className="nba-leader" />
            <text x={mavs.x} y={mavs.y - 42} textAnchor="middle">Mavericks · 26 wins · 100.5%</text>
            <path d={`M${pistons.x} ${pistons.y + 10}V${pistons.y + 30}`} className="nba-leader" />
            <text x={pistons.x + 6} y={pistons.y + 46} textAnchor="end"><tspan x={pistons.x + 6}>Pistons · 60 wins · 97%</tspan><tspan x={pistons.x + 6} dy="1.25em" className="nba-label-sub nba-wide-only">sellouts announced at 20,062 of 20,332 listed seats</tspan></text>
            <text x={wizards.x - 14} y={wizards.y + 5} textAnchor="end">Wizards · 17 wins · 79%</text>
          </g>

          {/* Who is in the seats (step 10): Galen Trail's fan segments, as an illustration, not data.
              Each strip is ten seats; filled seats show who keeps coming when the team loses and when it wins. */}
          <g className="nba-layer nba-fans" style={{ opacity: on("fans") }}>
            <text x={FAN_X[0]} y={118} className="nba-fans-head"><tspan className="nba-wide-only">When the team loses</tspan><tspan className="nba-narrow-only">Team loses</tspan></text>
            <text x={FAN_X[1]} y={118} className="nba-fans-head"><tspan className="nba-wide-only">When the team wins</tspan><tspan className="nba-narrow-only">Team wins</tspan></text>
            {FAN_ROWS.map((row, k) => {
              const y = 172 + k * 128;
              return <g key={row.name} className={`nba-fans-row is-${row.tone}`}>
                <text x={L} y={y + 4} className="nba-fans-name">{row.name}</text>
                <text x={L} y={y + 26} className="nba-fans-who">{row.who}</text>
                {[row.lose, row.win].map((n, side) => <g key={side}>
                  {Array.from({ length: 10 }, (_, j) => (
                    <rect key={j} x={FAN_X[side] + j * 19} y={y - 10} width={15} height={15} rx={3} className={j < n ? "is-on" : "is-off"} />
                  ))}
                  <text x={FAN_X[side]} y={y + 30} className="nba-fans-note">
                    <tspan className="nba-wide-only">{side ? row.winNote : row.loseNote}</tspan>
                    {"shortLose" in row && <tspan className="nba-narrow-only">{side ? row.shortWin : row.shortLose}</tspan>}
                  </text>
                </g>)}
              </g>;
            })}
            <path d={`M${FAN_X[0] - 14} ${172 + 128 - 30}H${FAN_X[1] + 196}`} className="nba-fans-rule" />
            <text x={L} y={556} className="nba-fans-src"><tspan className="nba-wide-only">Illustration based on an interview with Galen Trail, not data</tspan><tspan className="nba-narrow-only">Illustration, not data</tspan></text>
          </g>

          {/* Countdown to tip-off, not to scale: groups are blocks of seats (bigger groups book earlier),
              single-game buyers are one dot each, piling up in the final two weeks. From interviews, not data. */}
          <g className="nba-layer nba-cd" style={{ opacity: on("timeline") }}>
            <text x={120} y={150} className="nba-cd-who is-acc">Groups</text>
            <text x={120} y={176} className="nba-cd-note">Book weeks to months ahead. Bigger groups plan earlier.</text>
            <text x={120} y={196} className="nba-cd-src">Denver Nuggets, group sales</text>
            {CD_BLOCKS.map(([cx, cols, rows], k) => (
              <g key={k} className={cx > 560 ? "nba-cd-block is-late" : "nba-cd-block"}>
                {Array.from({ length: cols * rows }, (_, j) => (
                  <rect key={j} x={cx - cols * 7 + (j % cols) * 14 + 1.5} y={CD_Y - 30 - (Math.floor(j / cols) + 1) * 14 + 1.5} width={11} height={11} rx={2} />
                ))}
              </g>
            ))}
            {[[560, "Cutoff · popular games", "end"], [650, "Cutoff · other games", "start"]].map(([x, label, anchor]) => (
              <g key={x as number} className="nba-cd-flag">
                <path d={`M${x} ${CD_Y}V210`} />
                <path d={`M${x} 210l12 6l-12 6Z`} className="nba-cd-pennant" />
                <text x={(x as number) + (anchor === "end" ? -6 : 16)} y={220} textAnchor={anchor as "end" | "start"}>{label}</text>
              </g>
            ))}

            <path d={`M120 ${CD_Y}H870`} className="nba-cd-track" />
            <circle cx={120} cy={CD_Y} r={5} className="nba-cd-start" />
            {[[120, "Mar–Apr"], [300, "Months out"], [560, "~1 month"], [650, "~3 weeks"], [745, "~2 weeks"]].map(([x, label]) => (
              <g key={label as string}>
                <path d={`M${x} ${CD_Y - 6}V${CD_Y + 6}`} className="nba-cd-tickmark" />
                <text x={x as number} y={CD_Y + 28} textAnchor={x === 120 ? "start" : "middle"} className={`nba-cd-tick${x === 120 ? "" : " nba-wide-only"}`}>{label}</text>
              </g>
            ))}
            <circle cx={880} cy={CD_Y} r={9} className="nba-cd-rim" />
            <path d={`M894 ${CD_Y - 16}V${CD_Y + 16}`} className="nba-cd-board" />
            <text x={884} y={CD_Y + 28} textAnchor="middle" className="nba-cd-tick is-strong">Tip-off</text>

            {CD_FANS.map(([x, n], k) => Array.from({ length: n }, (_, j) => (
              <circle key={`${k}-${j}`} cx={x} cy={CD_Y + 52 + j * 11} r={4.2} className="nba-cd-fan" />
            )))}
            <path d={`M741 ${CD_Y + 184}H870`} className="nba-cd-bracket" />
            <text x={805} y={CD_Y + 206} textAnchor="middle" className="nba-cd-tick is-strong">Final 10–14 days</text>
            <text x={120} y={CD_Y + 140} className="nba-cd-who">Single-game buyers</text>
            <text x={120} y={CD_Y + 166} className="nba-cd-note">Next season goes on sale in March or April; many wait.</text>
            <text x={120} y={CD_Y + 186} className="nba-cd-src">Golden State Warriors, ticket sales</text>
            <text x={120} y={572} className="nba-cd-src"><tspan className="nba-wide-only">Illustration, not data · not to scale · from interviews with the Nuggets and the Warriors</tspan><tspan className="nba-narrow-only">Illustration · not to scale</tspan></text>
          </g>

          <g className="nba-annot" style={{ opacity: on("demand") }}>
            <rect x={L} y={T - 40} width={R - L} height={yOcc(1) - T + 40} className="nba-hidden-band" />
            <text x={R - 10} y={T - 14} textAnchor="end"><tspan x={R - 10}>Demand above a sellout</tspan><tspan x={R - 10} dy="1.2em">never reaches the attendance number</tspan></text>
          </g>
        </svg>
        </div>


        {tip && <div className="nba-tip" style={{ left: tip.left, top: tip.top }} role="status">
          {tip.change ? <>
            <strong>{tip.change.name}</strong>
            <span className="nba-tip-sub">{seasonLabel(tip.change.from)} → {seasonLabel(tip.change.to)}</span>
            <span><b>{tip.change.winsBefore} → {tip.change.winsAfter}</b> wins</span>
            <span><b>{fmt(tip.change.attendanceBefore)} → {fmt(tip.change.attendanceAfter)}</b> a game ({tip.change.attendanceAfter - tip.change.attendanceBefore >= 0 ? "+" : "−"}{fmt(Math.abs(tip.change.attendanceAfter - tip.change.attendanceBefore))})</span>
          </> : layout === "map" ? <>
            <strong>{tip.t.name}</strong>
            <span className="nba-tip-sub">{geo[tip.t.team].arena} · {seasonLabel(tip.t.season)}</span>
            <span><b>{millions(geo[tip.t.team].pop)}</b> people in the {geo[tip.t.team].metro} area</span>
            <span><b>{fmt(tip.t.attendance)}</b> a game · <b>{Math.round(share(tip.t) * 100)}%</b> of capacity</span>
            <span><b>{tip.t.wins}–{82 - tip.t.wins}</b> record</span>
          </> : <>
            <strong>{tip.t.name}</strong>
            <span className="nba-tip-sub">{seasonLabel(tip.t.season)} regular season</span>
            <span><b>{tip.t.wins}–{82 - tip.t.wins}</b> · {ordinal(details[tip.i].winRank)} in wins</span>
            <span><b>{fmt(tip.t.attendance)}</b> a game · {ordinal(details[tip.i].crowdRank)} in crowds</span>
            <span><b>{Math.round(share(tip.t) * 100)}%</b> of a {fmt(tip.t.capacity)}-seat arena</span>
            {details[tip.i].prev && (() => { const prev = details[tip.i].prev!; const dw = tip.t.wins - prev.wins, da = tip.t.attendance - prev.attendance;
              return <span className="nba-tip-sub">vs. season before: {dw >= 0 ? "+" : "−"}{Math.abs(dw)} wins, {da >= 0 ? "+" : "−"}{fmt(Math.abs(da))} fans</span>; })()}
          </>}
        </div>}
        {gameTip && <div className="nba-tip" style={{ left: gameTip.left, top: gameTip.top }} role="status">
          <strong>vs. {gameTip.g.opp}</strong>
          <span className="nba-tip-sub">{longDate(gameTip.g.date)}{gameTip.g.opener ? " · home opener" : ""}</span>
          <span><b>{fmt(gameTip.g.att)}</b>{gameTip.g.sellout ? " · sold out" : ""}</span>
          <span>Record before the game: <b>{gameTip.g.pre}</b> · {gameTip.g.res === "W" ? "won" : "lost"}</span>
          {(gameTip.g.gift || gameTip.g.theme) && <span className="nba-tip-sub">{[gameTip.g.gift && `Giveaway: ${gameTip.g.gift}`, gameTip.g.theme].filter(Boolean).join(" · ")}</span>}
        </div>}
        <p className="nba-hint" style={{ opacity: hint ? 1 : 0 }}>{hint ?? ""}</p>

        {steps.map((step, i) => i === 0 ? (
          <header key={i} className="nba-slot is-center nba-intro" ref={el => { cardRefs.current[i] = el; }} aria-hidden={active !== 0}>
            <p className="nba-kicker">A data story · NBA · 2023–24 to 2025–26</p>
            <h1>How much does winning matter for <em>NBA attendance?</em></h1>
            <p className="nba-dek">Winning teams are supposed to pack their arenas. Three seasons of home crowds, and the people who sell the tickets, tell a more complicated story.</p>
            <p className="nba-byline">By Suowei Wu · December 2026</p>
            <p className="nba-scroll-cue">Scroll to begin <span aria-hidden="true">↓</span></p>
          </header>
        ) : (
          <div key={i} className={`nba-slot is-${modeOf(i)}`} ref={el => { cardRefs.current[i] = el; }}
            aria-hidden={active !== i} style={{ opacity: 0, visibility: "hidden" }}>
            <div className={`nba-text${step.variant ? ` nba-text-${step.variant}` : ""}`}>
              {step.kicker && <p className="nba-kicker">{step.kicker}</p>}
              {step.title && <h2>{step.title}</h2>}
              {step.quote && <blockquote><p>“{step.quote.text}”</p><cite>{step.quote.by}</cite></blockquote>}
              {step.figure && <p className="nba-figure">{step.figure}</p>}
              {step.body && <p className="nba-body">{step.body}</p>}
            </div>
          </div>
        ))}

        <ol className="nba-progress" aria-hidden="true">
          {steps.slice(1).map((_, i) => <li key={i} className={active === i + 1 ? "is-active" : active > i + 1 ? "is-done" : ""} />)}
        </ol>
      </div>

      <div className="nba-steps" aria-hidden="true">
        {steps.map((_, i) => (
          <div key={i} className={`nba-spacer${i === 0 ? " is-intro" : i === steps.length - 1 ? " is-last" : ""}`} ref={el => { spacerRefs.current[i] = el; }} />
        ))}
      </div>
    </section>
  );
}
