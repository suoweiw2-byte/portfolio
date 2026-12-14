import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { NbaScrolly } from "./NbaScrolly";
import "./nba-attendance.css";

const title = "How Much Does Winning Matter for NBA Attendance?";
const description = "Thirty teams, three seasons and three interviews reveal why a better record doesn’t always bring a bigger crowd.";
const url = "https://www.suoweiwu66.com/nba-attendance";
const cover = { url: url + "-cover.png", width: 1200, height: 630, alt: "NBA attendance and winning, a data story by Suowei Wu" };

export const metadata: Metadata = {
  title: title + " — Suowei Wu",
  description,
  alternates: { canonical: url },
  openGraph: { type: "article", title, description, url, images: [cover] },
  twitter: { card: "summary_large_image", title, description, images: [cover] },
};

const sources = [
  { label: "NBA standings, 2023–24 to 2025–26", href: "https://www.nba.com/standings?Season=2025-26" },
  { label: "ESPN NBA attendance, 2023–24", href: "https://www.espn.com/nba/attendance/_/year/2024" },
  { label: "ESPN NBA attendance, 2024–25", href: "https://www.espn.com/nba/attendance/_/year/2025" },
  { label: "ESPN NBA attendance, 2025–26", href: "https://www.espn.com/nba/attendance/_/year/2026" },
  { label: "Basketball-Reference game logs (cross-check)", href: "https://www.basketball-reference.com/leagues/NBA_2026_games.html" },
  { label: "NBA arenas and capacities (August 2024)", href: "https://www.nba.com/news/all-30-nba-arenas-by-team" },
  { label: "U.S. Census Bureau metro area population estimates, Vintage 2025", href: "https://www.census.gov/data/tables/time-series/demo/popest/2020s-total-metro-and-micro-statistical-areas.html" },
  { label: "Statistics Canada, Table 17-10-0148-01 (Toronto population)", href: "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710014801" },
  { label: "Detroit Pistons 2025–26 schedule and results, Basketball-Reference", href: "https://www.basketball-reference.com/teams/DET/2026_games.html" },
  { label: "Detroit Pistons 2025–26 promotional and theme nights", href: "https://www.nba.com/pistons/news/detroit-pistons-announce-2025-26-home-game-promotionaltheme-night-and-group-night-schedules" },
  { label: "NBA game book · Detroit home opener (example)", href: "https://statsdmz.nba.com/pdfs/20251026/20251026_BOSDET_book.pdf" },
];

export default function NbaAttendancePage() {
  return (
    <main className="page-shell nba-story">
      <div className="site nba-top"><SiteHeader active="work" /></div>

      <NbaScrolly />

      <div className="nba-after">
        <div className="site">
          <div className="nba-after-inner">
            <section aria-labelledby="nba-about">
              <p className="nba-kicker">About this story</p>
              <h2 id="nba-about">Testing an easy assumption with three seasons of data.</h2>
              <p>It is easy to assume a winning team fills its arena. I tested that idea against every NBA team’s record and average home crowd for three full regular seasons, then asked people who study fans and sell tickets why the answer was less tidy than expected.</p>
              <dl className="nba-facts">
                <div><dt>Role</dt><dd>Reporting, data analysis and design</dd></div>
                <div><dt>Context</dt><dd>Course project, UW Communication Leadership</dd></div>
                <div><dt>Timeline</dt><dd>Fall 2026</dd></div>
                <div><dt>Methods</dt><dd>90 team-seasons, 3 interviews</dd></div>
              </dl>
              <div className="nba-stats">
                <p className="nba-stat"><strong>0.37</strong><span>Correlation between winning and average attendance across all 90 team-seasons.</span></p>
                <p className="nba-stat"><strong>45 of 90</strong><span>Team-seasons with crowds at 99% of arena capacity or more.</span></p>
                <p className="nba-stat"><strong>14 of 29</strong><span>Times a team that won more also drew a bigger average crowd.</span></p>
              </div>
            </section>

            <section aria-labelledby="nba-method">
              <p className="nba-kicker">How I built it</p>
              <h2 id="nba-method">One table, two sources, three conversations.</h2>
              <ol className="nba-list">
                <li><span>Data</span><p>Wins from NBA standings, average announced home attendance from ESPN, and each arena’s capacity from the NBA’s August 2024 arena list: 30 teams across the 2023–24, 2024–25 and 2025–26 regular seasons.</p></li>
                <li><span>Cross-check</span><p>I recomputed every correlation from Basketball-Reference game logs. The results differed by no more than 0.005. Where season totals disagreed, I went back to individual games; ESPN had missed one Sacramento home game, on Dec. 30, 2024, against Dallas.</p></li>
                <li><span>Wins and crowds</span><p>Within each season, the correlation between wins and average attendance was 0.32, 0.22 and 0.56; only 2025–26 was statistically significant. Across all three seasons, 10 more wins went with about 345 more fans a game (a least-squares line through all 90 team-seasons). I divided each team’s average announced home crowd by its arena’s listed capacity. A season averaging at least 99% counts as near capacity. That threshold does not tell us how many individual games sold out.</p></li>
                <li><span>Same team, next season</span><p>I compared each team with itself from one season to the next, 60 comparisons in all. A team counts as improved when it won more games than the season before, which happened 29 times.</p></li>
                <li><span>Map and Pistons games</span><p>Metro populations come from the U.S. Census Bureau’s Vintage 2025 estimates (July 1, 2025) and, for Toronto, Statistics Canada. The Pistons game chart uses Basketball-Reference’s game log for crowds and records, the NBA’s official game books for sellouts and the team’s published promotion schedule for giveaways and theme nights.</p></li>
                <li><span>Interviews</span><p>Galen Trail, professor emeritus at Seattle University, on fan loyalty, casual fans and giveaways (Zoom); he also shared slides of his sport consumer behavior models. The fan-segment graphic in step 10 illustrates his account; it is not measured. Christina Seppala, senior director of group ticket sales for the Denver Nuggets (email). Bryce Oberhauser-Lim, ticket sales for the Golden State Warriors (Zoom).</p></li>
              </ol>
            </section>

            <section aria-labelledby="nba-limits">
              <p className="nba-kicker">What the numbers can’t show</p>
              <h2 id="nba-limits">Announced attendance is a team’s count, not a headcount.</h2>
              <ol className="nba-list">
                <li><span>Definition</span><p>Teams report the number. It may count tickets sold or distributed, not people through the gate, and some teams, such as the Celtics and Mavericks, announce more than the NBA’s listed capacity.</p></li>
                <li><span>Capacity</span><p>Each arena has a single capacity figure from the NBA’s list, so seat changes from renovations within a season aren’t reflected.</p></li>
                <li><span>Game counts</span><p>ESPN credits some teams with 40 or 42 home games because of neutral-site and international games. Averages use the games ESPN recorded; Detroit’s 2025–26 figure includes a game in Mexico City.</p></li>
                <li><span>Map</span><p>Arena positions are approximate; the map shows where teams play, not exact locations. State outlines come from U.S. Census Bureau cartographic boundary files (via the us-atlas package), and Canada and Mexico from Natural Earth (via world-atlas). New York and Los Angeles each have two teams sharing one metro population, so their circles are nudged apart.</p></li>
                <li><span>Pistons games</span><p>The Pistons game chart covers the 40 home games in Detroit and leaves out the Nov. 1 game in Mexico City. It counts a sellout only when the official game book says so; Detroit’s sellouts were announced at 20,062, below the NBA’s listed capacity of 20,332. I counted all 15 games with a giveaway, including the sold-out home opener with a T-shirt giveaway. Excluding that game leaves six sellouts in 14. The comparison group excludes both giveaways and theme nights.</p></li>
                <li><span>Correlation</span><p>A correlation describes a pattern, not a cause. The same team appears up to three times, so the 90 points aren’t independent, and only the 2025–26 season’s link was statistically significant.</p></li>
                <li><span>Interviews</span><p>The interviews explain how two teams sell tickets. They suggest reasons for the pattern; they don’t measure fan loyalty across the league.</p></li>
              </ol>
            </section>

            <section aria-labelledby="nba-reflection">
              <p className="nba-kicker">Reflection</p>
              <h2 id="nba-reflection">The better question was what the number measures.</h2>
              <p>I started by asking whether winning raises attendance. The data kept pointing somewhere else: half the team-seasons were already at or above 99% of capacity, and the most stable team in the chart was stable because its arena was full. The interviews turned a weak correlation into a story about ceilings and timing.</p>
              <p>Each step of the story tests one explanation for the gap between the standings and the stands: city size, arena size, the same team from one season to the next, the night of the week and when tickets are bought. Some held up and some didn’t. To go further, I would look at resale prices, season-ticket renewals and scanned attendance, the places where demand above a sellout actually shows up.</p>
            </section>

            <section aria-labelledby="nba-sources">
              <p className="nba-kicker">Sources</p>
              <h2 id="nba-sources" className="sr-only">Sources</h2>
              <ul className="nba-sources">
                {sources.map(source => <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer">{source.label} ↗</a></li>)}
              </ul>
            </section>

            <nav className="nba-ending" aria-label="More work">
              <Link href="/#work-data">← All data stories</Link>
              <Link href="/#work">Back to Selected Work</Link>
            </nav>
          </div>
          <SiteFooter />
        </div>
      </div>
    </main>
  );
}
