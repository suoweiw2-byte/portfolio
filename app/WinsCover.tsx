import { teamSeasons } from "./nba-attendance/data";

// One spoke per team, ordered clockwise from the fewest wins to the most.
const wins = teamSeasons.filter(entry => entry.season === "2025-26")
  .map(entry => entry.wins).sort((a, b) => a - b);

export function WinsCover() {
  return (
    <span className="work-wins" aria-hidden="true">
      <span>NBA</span>
      <svg viewBox="-154 -154 308 308" fill="none">
        <circle r="146" stroke="#e6c385" strokeDasharray="1 6" opacity=".55" />
        <g stroke="#edc879" strokeWidth="10">
          {wins.map((n, i) => <path key={i} transform={`rotate(${i * 360 / wins.length})`} d={`M0 -72v-${n}`} />)}
        </g>
        <g className="work-ball">
          <circle r="60" fill="#f58142" />
          <g stroke="#211e19" strokeWidth="4">
            <path d="M-60 0H60M0-60V60M-40-46C-13-21-13 21-40 46M40-46C13-21 13 21 40 46" />
          </g>
        </g>
      </svg>
      <span>2025–26</span>
    </span>
  );
}
