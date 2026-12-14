"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { figures } from "./StoryFigures";
import { teamSeasons } from "./data";
import { geo, mapLegend, mapNeighbors, mapStates } from "./story-extra";

/* Chart frame: one SVG, 1000 × 600 units, pinned while the story scrolls. Each step either moves the
   90 team-season dots (records, scatter, map, ranking, slope) or fades in a chart of its own. */
const W = 1000, H = 600, L = 104, R = 930, T = 78, B = 516;
const xW = (wins: number) => L + (wins - 10) / (70 - 10) * (R - L);
const yAtt = (fans: number) => B - (fans - 15000) / (21000 - 15000) * (B - T);
const yOcc = (share: number) => B - (share - 0.78) / (1.06 - 0.78) * (B - T);
const fmt = (n: number) => n.toLocaleString("en-US");
const seasonLabel = (s: string) => s.replace("-", "–");
const millions = (n: number) => `${(n / 1e6).toFixed(n < 1e6 ? 2 : 1)} million`;

type Layout = "intro" | "records" | "guess" | "reveal" | "share" | "full" | "map" | "rank" | "seats" | "slope" | "dim" | "fans" | "calendar" | "timeline" | "demand" | "end";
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
    body: <>Across all 90 team-seasons, ten more wins went with <Hl>about 345 more fans</Hl> a game, roughly 2% of a typical crowd. The dots scatter widely around that line. In 2024–25 the <Hl>24-win 76ers</Hl> outdrew the <Hl>50-win Clippers</Hl> by more than 3,000 a game. One reason the line stays so flat is that a crowd can grow only as far as its arena allows.</>,
  },
  {
    layout: "share", mode: "margin", kicker: "04 · Full houses",
    title: "Winning teams get closer to capacity.",
    body: <>Arenas hold anywhere from under 17,000 fans to nearly 21,000, so a raw crowd says as much about the building as the team. Count how often a team averaged at least 99% of capacity instead. Teams under 30 wins managed it in <Hl>24%</Hl> of their seasons. Teams with 50 or more managed it in <Hl>72%</Hl>.</>,
  },
  {
    layout: "full", mode: "margin", kicker: "04 · Team by team",
    chartTitle: "The more a team won, the more often its arena was full.",
    title: "The exceptions cut both ways.",
    body: <>In 2024–25, the <Hl>17-win Jazz</Hl> averaged 99.3% of capacity. The <Hl>68-win Thunder</Hl>, the league’s best team that season, fell just short of the same 99% mark at 98.7%.</>,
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
    chartTitle: "13 teams were at the ceiling, whatever their record.",
    title: "Nearly half the league had no room to grow.",
    body: <>In 2025–26, <Hl>13 of 30 teams</Hl> reported crowds at 99% of capacity or more, including the Mavericks, who won 26 games. Over three seasons, 45 of 90 team-seasons reached that mark. Once an arena sells out, its attendance figure stops climbing, however many more games the team wins. “It’s an organizational constraint,” said Galen Trail, who studies sports fans. “Their stadium is not big enough.”</>,
  },
  {
    layout: "seats", mode: "left", kicker: "07 · Golden State",
    chartTitle: "The Warriors’ crowd never moved.",
    title: "Three seasons, one number.", figure: "18,064",
    body: <>The Warriors won 46 games, then 48, then 37. Their announced crowd never changed: <Hl>18,064 a game</Hl>, every seat at Chase Center. That figure counts tickets sold, said Bryce Oberhauser-Lim, who works in the team’s ticket sales; the number scanned at the door changes from game to game.</>,
  },
  {
    layout: "slope", mode: "margin", kicker: "08 · Same team, next season",
    chartTitle: "29 better seasons, only 14 bigger crowds.",
    title: "A better record, a coin flip in the stands.",
    body: <>What happens when you compare a team with itself, one season to the next? In <Hl>29 cases</Hl>, a team won more games than the season before. Its average home crowd grew 14 times, shrank 13 times and held steady twice. In 2025–26, Charlotte added 25 wins and 1,546 fans a game. Philadelphia added 21 wins and lost 848 fans a game.</>,
  },
  {
    layout: "dim", mode: "spread", variant: "quote", kicker: "09 · Attachment isn’t attendance",
    quote: { text: "The truly loyal fans live and die with the team.", by: "Galen Trail, professor emeritus, Seattle University" },
    body: <>Why would a better record leave so many crowds flat? Trail, a professor emeritus who studies sport consumer behavior, starts with who fills the seats. Loyal fans keep coming through losing seasons. But feeling loyal isn’t the same as buying a ticket: cost, distance and time can keep even devoted fans at home.</>,
  },
  {
    layout: "fans", mode: "margin", kicker: "10 · Who is in the seats",
    chartTitle: "Winning moves some of the crowd, not all of it.",
    title: "Only part of a crowd follows the scoreboard.",
    body: <>Trail sorts the people in an arena by what brings them there. Loyal fans stick with the team whether it wins or loses. Some guests are there because a client or coworker invited them to a suite. Then there are the <Hl>casual fans</Hl>. When the team loses, “they go to fewer games,” he said. When it wins, they may come as often as the regulars. That leaves just part of the crowd likely to change its plans with the standings.</>,
  },
  {
    layout: "calendar", mode: "band-bottom", kicker: "11 · One season, night by night",
    chartTitle: "Detroit sold out more often on weekends.",
    title: "A 60-win season, sold out mostly on weekends.",
    body: <>The Pistons won 60 games in 2025–26, yet sold out only 18 of 40 home games in Detroit. Friday through Sunday, <Hl>12 of 17 games</Hl> sold out. Monday through Thursday, just 6 of 23 did. Seven of 15 giveaway nights sold out, compared with six of 12 nights without a promotion. For fans who would come anyway, Trail said, a giveaway is a reward, not a reason to buy.</>,
  },
  {
    layout: "timeline", mode: "band-top", kicker: "12 · When fans decide",
    chartTitle: "Many tickets are bought before the record is clear.",
    title: "Much of a crowd is decided early.",
    body: <>How much can last night’s win matter to someone who bought a ticket months ago? Groups often book <Hl>weeks or months ahead</Hl>, said Christina Seppala, senior director of group ticket sales for the Denver Nuggets. Single-game buyers in Golden State often wait until the <Hl>final 10 to 14 days</Hl>, Oberhauser-Lim said. Part of the crowd has committed before the team’s record takes shape.</>,
  },
  {
    layout: "demand", mode: "left", kicker: "13 · Above the ceiling",
    chartTitle: "Demand above a sellout stays invisible.",
    title: "When the arena is full, winning shows up elsewhere.",
    body: <>Once every seat is sold, extra demand goes somewhere the attendance figure can’t see. After the Nuggets’ 2023 title, season memberships sold out and groups found fewer seats, Seppala said. In Golden State, a weaker season cooled demand without emptying the arena: “we still saw … a very strong demand for tickets, but not as much, so we … kept our ticket pricing flat,” Oberhauser-Lim said.</>,
  },
  {
    layout: "end", variant: "closing",
    title: "So, how much does winning matter?",
    body: <>Some. Ten more wins went with about 345 more fans a game. Winning teams were also far more likely to average at least 99% of capacity. But a ticket sold doesn’t tell us who walked through the door, or who still wanted a seat after the last one sold. Winning’s bigger payoff may be slower. Asked what turns a casual fan into a loyal one, Trail said, “If I had to pick one, I’d probably say success.”</>,
  },
];

const SEASONS = ["2023-24", "2024-25", "2025-26"] as const;
const LATEST = "2025-26";
const find = (team: string, season: string) => teamSeasons.findIndex(t => t.team === team && t.season === season);
const share = (t: { attendance: number; capacity: number }) => t.attendance / t.capacity;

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

/* Map and ranking use 2025–26. Color bins: full (99%+), nearly full (95% to under 99%), under 95%. */
// Separate neighbouring metro circles while keeping their areas proportional.
const mapShift: Record<string, [number, number]> = {
  BKN: [-15, -22], NYK: [13, 6], PHI: [0, 7], LAC: [-11, 8], LAL: [9, -7], MIL: [0, -6],
};
const shareTone = (s: number) => (s >= 0.99 ? "acc" : s >= 0.95 ? "ink" : "mut");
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
  if (steps[step].layout === "share") return ramp(p, .02, .12) * (1 - ramp(p, .91, 1));
  if (steps[step].layout === "full") return ramp(p, 0, .08) * (1 - ramp(p, .8, .96));
  if (step === 0) return 1 - ramp(p, 0.3, 0.7);
  if (step === steps.length - 1) return ramp(p, 0.05, 0.3);
  /* Docked steps hand over to each other: the words stay until the next docked step's words arrive. */
  const fromDock = docked(step) && docked(step - 1), toDock = docked(step) && docked(step + 1);
  return (fromDock ? ramp(p, 0, 0.06) : ramp(p, 0.02, 0.12)) * (1 - (toDock ? ramp(p, 0.92, 1) : ramp(p, 0.42, 0.54)));
}
/* The chart's own level: in a run of docked steps it stays docked, so it never moves while the reader draws. */
function chartLevel(step: number, p: number) {
  if (steps[step].layout === "share" || steps[step].layout === "full") return 1;
  if (!docked(step)) return textLevel(step, p);
  return (docked(step - 1) ? 1 : ramp(p, 0.02, 0.12)) * (1 - (docked(step + 1) ? 0 : ramp(p, 0.42, 0.54)));
}
const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);

export function NbaScrolly() {
  const [wide, setWide] = useState(false);
  const [active, setActive] = useState(0);
  const [point, setPoint] = useState<{left:number; top:number; s:number; i:number; layout:Layout} | null>(null);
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
      const narrow = window.innerWidth <= 760;
      setWide(!narrow);
      // On desktop trim the pause after the caption, keeping more time for reading.
      if (!narrow && !docked(current) && current > 0 && current < steps.length - 1 &&
          !["share", "full"].includes(steps[current].layout)) {
        progress = progress < .64 ? progress * .42 / .64 : .42 + (progress - .64) * .58 / .36;
      }
      const level = textLevel(current, progress), cl = chartLevel(current, progress);
      const eased = reduce ? (cl > 0.5 ? 1 : 0) : ease(cl);
      const mode = modeOf(current);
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
        if (figures[steps[current].layout]) {
          stage.current.style.setProperty("--read", String(eased));
          stage.current.style.setProperty("--copy-height", (cardRefs.current[current]?.offsetHeight ?? 0) + "px");
        }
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

  function jumpTo(i: number) {
    const el = spacerRefs.current[i];
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (i === 0 ? 0 : el.offsetHeight * .32 - innerHeight / 2), behavior: "instant" });
  }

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

  const mapScale = wide ? .74 : 1;
  const dots = useMemo(() => teamSeasons.map((t, i) => {
    const occ = share(t), latest = t.season === LATEST;
    let x = xW(t.wins), y = yOcc(occ), r = 5.5, opacity = 0.55, tone = "ink";
    switch (layout) {
      case "intro": opacity = 0.13; break;
      case "records": opacity = 0; break;
      case "guess": x = xG(t.wins); y = yAtt(t.attendance); r = 4.5; opacity = 0; break;
      case "reveal": { const key = i === PHI || i === LAC; x = xG(t.wins); y = yAtt(t.attendance); r = key ? 6.5 : 4.5; tone = key ? "acc" : "ink"; opacity = key ? 1 : wide ? .64 : .32; break; }
      case "full": case "share": opacity = 0; break;
      case "map": {
        const g = geo[t.team], shift = wide ? mapShift[t.team] : undefined;
        x = g.x + (shift?.[0] ?? 0); y = g.y + (shift?.[1] ?? 0); r = g.r * mapScale;
        tone = shareTone(occ); opacity = latest ? (wide ? .96 : .8) : 0;
        break;
      }
      case "rank": case "demand": case "seats": case "end":
      case "slope": opacity = 0; break;
      case "dim": opacity = 0.07; break;
      case "fans": case "calendar": case "timeline": opacity = 0; break;
    }
    return { x, y, r, opacity, tone };
  }), [layout, wide, mapScale]);

  const interactive = ["reveal", "map"].includes(layout);
  const showAtt = false;
  const Figure = figures[layout];
  /* SVG units → stage pixels, for the hover cards. */
  const toStage = (x: number, y: number) => {
    if (!svg.current || !stage.current) return null;
    const box = svg.current.getBoundingClientRect(), host = stage.current.getBoundingClientRect();
    const s = Math.min(box.width / W, box.height / H);
    return { left: box.left - host.left + (box.width - W * s) / 2 + x * s, top: box.top - host.top + (box.height - H * s) / 2 + y * s, s };
  };
  const showTeam = (i: number) => {
    const d = dots[i];
    if (!interactive || d.opacity < 0.05) return;
    const at = toStage(d.x, d.y - (layout === "map" ? d.r : 0));
    if (at) setPoint({ ...at, i, layout });
  };
  const tip = point && point.layout === layout ? { ...point, t: teamSeasons[point.i] } : null;
  const hover = tip?.i ?? null;
  const mapTip = tip && wide && layout === "map";
  const placeBelow = mapTip && tip.top < 210;
  const hint = ({
    guess: "Drag on the chart, or focus it and use the arrow keys. Then keep scrolling.",
    reveal: "Hover over any dot to see the team; its other seasons light up.",
    map: "Hover over a circle to see the arena, its market and its crowd.",
  } as Partial<Record<Layout, string>>)[layout];


  return (
    <section className="nba-scrolly" aria-label="Scroll-driven data story" ref={section}>
      <div className="nba-stage" ref={stage} data-figure={Figure ? layout : undefined}>
        <div className="nba-floor" ref={floor}><CourtFloor /></div>
        <div className="nba-floor-veil" aria-hidden="true" />
        {Figure && <div className="sf"><Figure exceptions={layout === "full"} /></div>}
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
              <g className="nba-ball">
                <circle r={14} className="nba-ball-skin" />
                <path d="M-14 0H14M0-14V14M-9.5-10.3Q-3 0-9.5 10.3M9.5-10.3Q3 0 9.5 10.3" className="nba-ball-seam" />
              </g>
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

          {wide && layout === "map" && [["LAL", "LAC"], ["NYK", "BKN"]].map(([a, b]) => (
            <line key={a} className="nba-metro-link" stroke="var(--sub)" strokeWidth={1.5} pointerEvents="none"
              x1={geo[a].x + mapShift[a][0]} y1={geo[a].y + mapShift[a][1]}
              x2={geo[b].x + mapShift[b][0]} y2={geo[b].y + mapShift[b][1]} />
          ))}
          {dots.map((d, i) => (
            <circle key={i} r={d.r} className={`nba-dot is-${d.tone}${layout === "map" && wide && d.opacity ? " nba-bubble" : ""}`}
              style={{ ...({ r: d.r } as object), pointerEvents: !d.opacity ? "none" : undefined, transform: `translate(${d.x}px, ${d.y}px)`, opacity: d.opacity, animationDelay: layout === "map" && wide ? `${Math.round(90 + d.x * .65)}ms` : undefined,
                transitionDelay: layout === "reveal" || (layout === "map" && !wide) ? `${(i % 30) * 14}ms` : "0ms" }}
              onPointerEnter={() => showTeam(i)} onPointerLeave={() => setPoint(null)} />
          ))}

          {hover !== null && layout === "reveal" && dots[hover].opacity > 0.05 && (() => {
            const team = teamSeasons[hover].team;
            const mine = teamSeasons.map((t, i) => ({ t, i })).filter(d => d.t.team === team);
            const pts = mine.map(d => dots[d.i]);
            return <g className="nba-hover" aria-hidden="true">
              {<path d={`M${pts.map(p => `${p.x} ${p.y}`).join("L")}`} />}
              {mine.map(({ t, i }) => <g key={i}>
                <circle cx={dots[i].x} cy={dots[i].y} r={10} />
                <text x={dots[i].x + 13} y={dots[i].y - 9}>{seasonLabel(t.season).slice(2)}</text>
              </g>)}
            </g>;
          })()}
          {hover !== null && layout === "map" && dots[hover].opacity > 0.05 && (
            <circle className="nba-hover-ring" cx={dots[hover].x} cy={dots[hover].y} r={dots[hover].r + 4} aria-hidden="true" />
          )}

          {/* What each chart shows: one quiet line at the top left, there for the whole step */}
          {steps[active].head && (
            <text key={`head-${active}`} x={steps[active].mode === "bleed" ? R + 40 : L - 12} y={40} textAnchor={steps[active].mode === "bleed" ? "end" : "start"} className="nba-chart-head">
              <tspan className="nba-wide-only">{steps[active].head![0]}</tspan><tspan className="nba-narrow-only">{steps[active].head![1]}</tspan>
            </text>
          )}

          {/* Annotations, one group per step */}
          <g className="nba-annot nba-labels" style={{ opacity: on("map") }}>
            {wide ? <>
              <path d="M605 479 v15 l-12 12 M799 285 l22 22 h14" fill="none" stroke="var(--sub)" />
              <text x={543} y={525}>New Orleans<tspan x={543} dy="1.4em">0.97M · <tspan className="map-rate">98% full</tspan></tspan></text>
              <text x={843} y={312}>Washington<tspan x={843} dy="1.4em">6.5M · <tspan className="map-rate">79% full</tspan></tspan></text>
            </> : <>
            <text x={geo.NOP.x - 50} y={geo.NOP.y + 40} className="is-acc"><tspan x={geo.NOP.x - 50}>New Orleans · 0.97 million</tspan><tspan x={geo.NOP.x - 50} dy="1.2em">98% full</tspan></text>
            <text x={geo.WAS.x + 24} y={geo.WAS.y + 22} className="is-acc"><tspan x={geo.WAS.x + 24}>Washington<tspan className="nba-wide-only"> · 6.5 million</tspan></tspan><tspan x={geo.WAS.x + 24} dy="1.2em">79% full</tspan></text>
            </>}
          </g>
          <g className="nba-map-legend" style={{ opacity: on("map") }}>
            <text x={96} y={418} className="nba-legend-head">2025–26 crowd vs. capacity</text>
            {[["acc", "99% or more"], ["ink", "95% to under 99%"], ["mut", "Under 95%"]].map(([tone, label], k) => (
              <g key={tone}>
                <circle cx={104} cy={438 + k * 24} r={7} className={`nba-legend-dot is-${tone}`} />
                <text x={118} y={443 + k * 24}>{label}</text>
              </g>
            ))}
            <g className="nba-wide-only">
              <text x={96} y={516} className="nba-legend-head">Metro population</text>
              {mapLegend.map((m, k) => (
                <g key={m.pop}>
                  <circle cx={110 + [0, 40, 104][k]} cy={578 - m.r * mapScale} r={m.r * mapScale} className="nba-legend-size" />
                  <text x={110 + [0, 40, 104][k]} y={596} textAnchor="middle">{m.pop >= 1e7 ? "20M" : `${m.pop / 1e6}M`}</text>
                </g>
              ))}
            </g>
          </g>
        </svg>
        </div>


        {tip && <div className="nba-tip" data-layout={layout} style={{
          left: mapTip ? `clamp(136px, ${tip.left}px, calc(100% - 136px))` : tip.left,
          top: placeBelow ? tip.top + 2 * dots[tip.i].r * tip.s : tip.top,
          transform: placeBelow ? "translate(-50%, 16px)" : undefined,
        }} role="status">
          {mapTip ? <>
            <strong>{tip.t.name}</strong>
            <span>{geo[tip.t.team].arena} · {seasonLabel(tip.t.season)}</span>
            <dl>
              <dt>Metro population</dt><dd>{millions(geo[tip.t.team].pop)}</dd>
              <dt>Record</dt><dd>{tip.t.wins}–{82 - tip.t.wins}</dd>
              <dt>Avg. crowd</dt><dd>{fmt(tip.t.attendance)}</dd>
              <dt>Capacity filled</dt><dd>{(share(tip.t)*100).toFixed(1)}%</dd>
            </dl>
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
        <p className="nba-hint" style={{ opacity: hint ? 1 : 0 }}>{hint ?? ""}</p>

        {steps.map((step, i) => i === 0 ? (
          <header key={i} className="nba-slot is-center nba-intro" ref={el => { cardRefs.current[i] = el; }} aria-hidden={active !== 0}>
            <p className="nba-kicker">A data story · NBA · 2023–24 to 2025–26</p>
            <h1>How much does winning matter for <em>NBA attendance?</em></h1>
            <p className="nba-dek">Winning teams are supposed to pack their arenas. Three seasons of home crowds, and the people who sell the tickets, tell a more complicated story.</p>
            <p className="nba-scope">30 teams · 3 seasons · 90 team-seasons · 3 interviews</p>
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

        <nav aria-label="Story chapters" className="nba-chapters">
          {steps.map((step, i) => (
            <button key={step.layout} type="button" aria-current={active === i ? "step" : undefined}
              onClick={() => jumpTo(i)}>
              <span>{step.kicker ?? (i === 0 ? "Introduction" : "Conclusion")}</span>
            </button>
          ))}
        </nav>
        <ol className="nba-progress" aria-hidden="true">
          {steps.slice(1).map((_, i) => <li key={i} className={active === i + 1 ? "is-active" : active > i + 1 ? "is-done" : ""} />)}
        </ol>
      </div>

      <div className="nba-steps" aria-hidden="true">
        {steps.map((step, i) => (
          <div key={i} className={`nba-spacer${step.layout === "full" || step.layout === "share" ? " is-houses" : ""}${i === 0 ? " is-intro" : i === steps.length - 1 ? " is-last" : ""}`} ref={el => { spacerRefs.current[i] = el; }} />
        ))}
      </div>
    </section>
  );
}
