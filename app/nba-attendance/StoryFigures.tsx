import { useState } from "react";
import { improvements, teamSeasons } from "./data";
import { pistonsGames } from "./story-extra";

const fmt = (n: number) => n.toLocaleString("en-US");
const warriors = teamSeasons.filter(t => t.team === "GSW");
const shapes = {
  jersey: "M11 4 4 7 2 18l6 2v14h22V20l6-2-2-11-7-3c-1 9-15 9-16 0ZM8 20V11m22 9v-9M8 30h22M16 16h6l-5 10",
  ticket: "M3 10h32v6a4 4 0 0 0 0 8v6H3v-6a4 4 0 0 0 0-8ZM25 10v4m0 4v4m0 4v4M10 17h9m-9 5h6",
  badge: "m10 2 7 12M28 2l-7 12M7 14h24v20H7ZM15 18h8M12 24h14m-14 5h8",
  group: "M8 8V4h27v20h-3M3 10h26v6a4 4 0 0 0 0 8v6H3v-6a4 4 0 0 0 0-8ZM20 10v20",
  seat: "M7 19V8q0-4 4-4h16q4 0 4 4v11M3 16v11h32V16M9 27v7m20-7v7M3 22h32",
};
function Icon({kind}: {kind: keyof typeof shapes}) {
  return <svg viewBox="0 0 38 38" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"><path d={shapes[kind]}/></svg>;
}

// Keep details in a reserved line so a long team name cannot move the targets.
function useInspection<T>() {
  const [active, set] = useState<T | null>(null);
  const bind = (item: T, label: string) => ({
    "aria-label": label,
    "aria-pressed": active === item,
    onFocus: () => set(item),
    onBlur: () => set(null),
    onPointerEnter: () => set(item),
    onPointerLeave: (event: React.PointerEvent) => {
      if (event.pointerType === "mouse") set(null);
    },
    onClick: () => set(item),
    onKeyDown: (event: React.KeyboardEvent) => {
      if (event.key === "Escape") set(null);
    }
  });
  return { active, bind };
}

function Detail({text, hint}: {text?: string; hint:string}) {
  return <div className="sf-detail" role="status">
    <span key={text || hint}>{text || hint}</span>
  </div>;
}

type Team = typeof teamSeasons[number];
const ratio = (t:Team) => t.attendance / t.capacity;
const league = teamSeasons.filter(t=>t.season==="2025-26").sort((a,b)=>ratio(b)-ratio(a));
const teamInfo = (t:Team) => `${t.name} · ${t.wins} wins · ${fmt(t.attendance)} per game / ${fmt(t.capacity)} seats · ${(ratio(t)*100).toFixed(1)}%`;

const standings = ["2023-24", "2024-25", "2025-26"].map(season => ({
  season,
  teams: teamSeasons.filter(t => t.season === season)
    .sort((a,b) => a.wins - b.wins || a.name.localeCompare(b.name))
}));

function Records() {
  const [year, setYear] = useState(standings.length - 1);
  return <section className="sf-records" aria-label="NBA regular season standings">
    <div className="sr-nav">
      <span>Regular season wins</span>
      <div role="group" aria-label="Season">
        {standings.map(({season},i)=><button key={season} aria-pressed={year===i}
          onClick={()=>setYear(i)}>{season.replace("-","–")}</button>)}
      </div>
    </div>
    <RecordPlot key={year} teams={standings[year].teams}/>
  </section>;
}

function RecordPlot({teams}: {teams:Team[]}) {
  const {active,bind} = useInspection<Team>();
  const low = teams[0], high = teams[teams.length-1];
  const record = (t:Team) => `${t.wins}–${82-t.wins}`;
  const stats = (t:Team) => `${t.wins} wins, ${82-t.wins} losses · ${(t.wins/82*100).toFixed(1)}% won`;
  return <>
    <div className="sr-match">
      <div>{low.name}<strong>{record(low)}</strong></div>
      <div className="sr-distance"><b>{high.wins-low.wins}</b> wins apart</div>
      <div>{high.name}<strong>{record(high)}</strong></div>
    </div>
    <div className="sr-bars">
      {[0, 41, 82].map(w=><div key={w} className="sr-tick" style={{bottom:w/82*100+"%"}}><span>{w}</span></div>)}
      {teams.map((t,i)=><button key={t.team} {...bind(t,`${t.name} · ${stats(t)}`)}>
        <i data-wins={t.wins} aria-hidden="true" style={{height:t.wins/82*100+"%",animationDelay:i*12+"ms"}}/>
        <span>{t.team}</span>
      </button>)}
    </div>
    <div className="sf-detail" role="status">
      <span key={active?.team ?? "hint"}>{active ? <>
        <b>{active.name}</b> · {stats(active)}
      </> : "One bar per team · Hover or tap to see the record."}</span>
    </div>
  </>;
}

const winBands = [
  {label:"Under 30", min:0, max:29}, {label:"30–40", min:30, max:40},
  {label:"41–49", min:41, max:49}, {label:"50+", min:50, max:82}
].map(({label,min,max}) => {
  const teams = teamSeasons.filter(t=>t.wins>=min && t.wins<=max).sort((a,b)=>ratio(b)-ratio(a));
  const count = teams.filter(t=>ratio(t)>=.99).length;
  return {label,teams,count,percent:Math.round(100*count/teams.length)};
});

function FullHouses({exceptions}: {exceptions:boolean}) {
  const {active,bind} = useInspection<Team>();
  return <section className="sf-houses" data-split={exceptions}>
    <div className="sf-houses-title">How often did teams reach 99% of capacity?</div>
    <div className="sf-houses-period">90 team-seasons · 2023–24 to 2025–26</div>
    {winBands.map(({label,teams,count,percent})=>
      <div className="sf-band" key={label}>
        <span>{label} wins</span>
        <div className="sf-track">
          {teams.map(t=>{
            const tag = t.season==="2024-25" && (t.team==="UTA"?"Jazz":t.team==="OKC"?"Thunder":null);
            return <button key={t.team+t.season} className={ratio(t)>=.99?"met":""}
              {...bind(t,t.season+" "+teamInfo(t))}>
              {exceptions && tag && <span>{tag} · {(100*ratio(t)).toFixed(1)}%</span>}
            </button>;
          })}
        </div>
        <b>{percent}%</b>
        <small>{count} of {teams.length}</small>
      </div>)}
    <Detail text={active ? active.season.replace("-","–")+" · "+teamInfo(active) : undefined}
      hint={exceptions ? "Each segment is one team-season. Hover or tap for the record and crowd." : "Gold shows the share of seasons at 99% capacity or higher. Hover or tap to explore."}/>
  </section>;
}

function Capacity() {
  const {active,bind} = useInspection<Team>();
  return <section className="sf-cap">
    <div className="sf-label">Average home crowd · 2025–26</div>
    <div className="sf-lead"><b>{league.filter(t=>ratio(t)>=.99).length}</b> of 30 teams averaged at least 99% of capacity</div>
    <div className="sf-stands">{league.map(t=>
      <button key={t.team} className={ratio(t)>=.99?"filled":""} {...bind(t,teamInfo(t))}>
        <Icon kind="seat"/>{t.team==="DAL" && <small>DAL</small>}
      </button>)}</div>
    <Detail text={active ? teamInfo(active) : undefined} hint="One seat per team. Hover or tap to see its record and crowd."/>
  </section>;
}

function Seasons() {
  const {active,bind} = useInspection<Team>();
  const info = (t:Team) => `${t.season.replace("-","–")} · ${t.wins} wins, ${82-t.wins} losses · ${fmt(t.attendance)} per game · ${Math.round(ratio(t)*100)}% of capacity`;
  return <section className="sf-seasons" aria-label="Golden State Warriors wins and announced attendance">
    <div className="gs-heading"><strong>Golden State Warriors</strong><span>Chase Center</span></div>
    <div className="gs-plot">
      <div className="gs-key">
        <span>Avg. crowd<small>per home game</small></span>
        <span>Wins<small>out of 82</small></span>
      </div>
      {warriors.map((t,i)=>{
        const drop = i ? warriors[i-1].wins - t.wins : 0;
        return <button key={t.season} {...bind(t,info(t))}>
          <span className="gs-crowd">
            <svg viewBox="0 0 140 54" aria-hidden="true">
              {[0,1,2,3,4].map(k=><path key={k} d={`M${4+k*7} 6 Q70 ${92-k*10} ${136-k*7} 6`}
                fill="none" stroke="currentColor" strokeWidth="5" strokeDasharray="3 1.8"/>)}
            </svg>
            <b>{fmt(t.attendance)}</b>
          </span>
          <span className="gs-wins">
            <span className="gs-column" style={{height:t.wins/60*100+"%"}}>{t.wins}</span>
            {drop>0 && <span className="gs-gap" style={{bottom:t.wins/60*100+"%",height:drop/60*100+"%"}}>−{drop}</span>}
          </span>
          <span className="gs-year">{t.season.replace("-","–")}</span>
        </button>;
      })}
    </div>
    <Detail text={active ? info(active) : undefined} hint="11 fewer wins in 2025–26. No change in announced attendance."/>
  </section>;
}

const changes = improvements.map(t=>({...t,delta:t.attendanceAfter-t.attendanceBefore})).sort((a,b)=>Math.abs(b.delta)-Math.abs(a.delta));
const changeInfo = (t:typeof changes[number]) =>
  `${t.name} · ${t.to.replace("-","–")} · +${t.winsAfter-t.winsBefore} wins · ${t.delta>0?"+":""}${fmt(t.delta)} fans per game (${fmt(t.attendanceBefore)} → ${fmt(t.attendanceAfter)})`;

function Changes() {
  const {active,bind} = useInspection<typeof changes[number]>();
  return <section className="sf-changes">
    <div className="sf-label">Home attendance after a better season · 2024–25 and 2025–26</div>
    {([["up","Bigger crowds"],["down","Smaller crowds"],["flat","No change"]] as const).map(([dir,name])=>{
      const rows = changes.filter(t=>t.direction===dir);
      return <div className={"sf-strip "+dir} key={dir}>
        <b>{rows.length}</b><span>{name}</span>
        <div>{rows.map((t,i)=><button key={t.team+t.to} {...bind(t,changeInfo(t))}>
          <i/>{i===0 && t.delta!==0 && <small>{t.team}</small>}
        </button>)}</div>
      </div>;
    })}
    <Detail text={active ? changeInfo(active) : undefined} hint="Each mark is one team’s season with more wins than the year before."/>
  </section>;
}

function Detroit() {
  const {active:game,bind} = useInspection<typeof pistonsGames[number]>();
  const info = (g:typeof pistonsGames[number]) => [
    new Date(g.date+"T12:00:00").toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}),
    "vs. "+g.opp, fmt(g.att)+" announced", g.sellout?"Sold out":"Not sold out", g.pre+" entering game", g.res, g.theme, g.gift
  ].filter(Boolean).join(" · ");
  return <section className="sf-det">
    <div className="sf-label">Detroit Pistons · 2025–26 home games in Detroit</div>
    <div className="sf-key"><i/> Sold out <i/> Not sold out <span>One mark per game, in date order</span></div>
    {[true,false].map(weekend=>{
      const games = pistonsGames.filter(g=>(g.dow>=4)===weekend);
      const sold = games.filter(g=>g.sellout).length;
      return <div className="sf-days" key={String(weekend)}>
        <div>{weekend?"Fri–Sun":"Mon–Thu"}<small>{sold} of {games.length} sold out</small></div>
        <strong>{Math.round(100*sold/games.length)}%</strong>
        <div className="sf-games">{games.map(g=><button key={g.date} className={g.sellout?"sold":""} {...bind(g,info(g))}/>)}</div>
      </div>;
    })}
    <Detail text={game ? info(game) : undefined} hint="Hover or tap a game for the opponent, crowd and promotion."/>
  </section>;
}

// The ribbons describe direction only. Trail did not assign attendance rates.
const fanGroups = [
  { kind: "jersey", name: "Loyal fans", start: 18, end: 18, path: "M0 11 H100 V25 H0 Z", outcome: "Keep coming",
    note: "A losing streak doesn’t break the connection to the team. Cost, distance and time can still keep a regular at home." },
  { kind: "ticket", name: "Casual fans", start: 82, end: 46, outcome: "Come more often",
    path: "M0 80 C44 80 54 39 100 39 V53 C54 53 44 84 0 84 Z",
    note: "When the team is winning, a casual fan may attend as often as a loyal one, Trail said." }
] as const;

function Fans() {
  const {active,bind} = useInspection<typeof fanGroups[number]>();
  return <section className="sf-fans" aria-label="How often fans attend when a team loses or wins">
    <div className="sf-ribbon-axis"><span>When losing</span><span>When winning</span></div>
    <div className="sf-ribbons">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {fanGroups.map(group=>{
          const {kind, path} = group;
          const events = bind(group, group.name);
          return <g key={kind} className={kind} opacity={active && active!==group ? .28 : 1}>
            <path d={path} fill="currentColor" stroke="transparent" strokeWidth="12" vectorEffect="non-scaling-stroke"
              onPointerEnter={events.onPointerEnter} onPointerLeave={events.onPointerLeave} onClick={events.onClick}/>
          </g>;
        })}
      </svg>
      {fanGroups.map(group=><div className={group.kind} key={group.kind}>
        <button style={{top:group.start+"%"}} {...bind(group,group.name+". "+group.note)}>
          <Icon kind={group.kind}/>{group.name}
        </button>
        <span style={{top:group.end+"%"}}>{group.outcome}</span>
      </div>)}
    </div>
    <div className="sf-guest"><Icon kind="badge"/><span><b>Invited guests</b> may come for a client or coworker, whatever the team’s record.</span></div>
    <div className="sf-source">Interview illustration · Band width suggests frequency. Trail did not estimate attendance rates.</div>
    <Detail text={active?.note} hint="Hover or tap a ribbon to see what brings each group back."/>
  </section>;
}

// Interview sketches. The paths show the contrast in timing, not measured sales.
const booking = [
  {
    kind: "group", name: "Group tickets", club: "Denver Nuggets",
    path: "M0 300 C105 288 164 94 330 35 C440 0 560 2 1000 0",
    note: "Christina Seppala · Denver Nuggets — Groups often commit weeks or months before the game."
  },
  {
    kind: "ticket", name: "Single-game buyers", club: "Golden State Warriors",
    path: "M0 300 L570 292 C680 290 750 276 822 245 S955 115 1000 0",
    note: "Bryce Oberhauser-Lim · Golden State Warriors — Many single-game buyers wait until the final 10–14 days."
  }
] as const;

function Timing() {
  const {active,bind} = useInspection<typeof booking[number]>();
  return <section className="sf-timing" aria-label="When fans buy tickets">
    <div className="sf-timing-head">Share of each group’s tickets already bought</div>
    <div className="sf-plot">
      <span className="sf-all">All</span><span className="sf-none">None</span>
      <svg className="sf-curves" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">
        <path d="M822 0H1000V300H822Z" fill="currentColor" opacity=".04"/>
        <path d="M822 0V300" stroke="currentColor" strokeDasharray="4 6" opacity=".55"/>
        {booking.map(row=>{
          const handlers = bind(row,row.note);
          return <g key={row.kind} className={row.kind} opacity={active && active!==row ? .35 : 1}>
            <path d={row.path+" V300H0Z"} fill="currentColor" opacity=".08" pointerEvents="none"/>
            <path className="sf-line" d={row.path} pathLength="1" fill="none" stroke="currentColor" strokeWidth={active===row?5:3} vectorEffect="non-scaling-stroke"/>
            <path d={row.path} fill="none" stroke="transparent" strokeWidth="28" vectorEffect="non-scaling-stroke"
              onPointerEnter={handlers.onPointerEnter} onPointerLeave={handlers.onPointerLeave} onClick={handlers.onClick}/>
          </g>;
        })}
      </svg>
      {booking.map(row=><button key={row.kind} className={row.kind} {...bind(row,row.note)}>
        <Icon kind={row.kind}/><span>{row.name}<small>{row.club}</small></span>
      </button>)}
      <div className="sf-axis"><span>Months out</span><span>~1 month</span><span>Tip-off</span></div>
      <div className="sf-window">Final 10–14 days</div>
    </div>
    <div className="sf-source">Interview illustration · No sales data · Time axis not to scale</div>
    <Detail text={active?.note} hint="Hover or tap either curve for the ticket office’s account."/>
  </section>;
}

function Demand() {
  return <section className="sf-demand">
    <div className="sf-label">Golden State · reported attendance, 2025–26</div>
    <div className="sf-bowl">
      <svg viewBox="0 0 400 140" aria-hidden="true">
        {[0,1,2,3,4,5].map(k=><path key={k} d="M18 9 Q200 218 382 9" transform={`translate(200 0) scale(${1-k*.097}) translate(-200 0)`} stroke="currentColor" strokeWidth="8" strokeDasharray="2 1" pathLength="120" fill="none"/>)}
      </svg>
      <strong>18,064</strong><span>per game · 100% of capacity</span>
    </div>
    <div className="sf-demand-notes">
      <div><Icon kind="group"/><span><b>Denver</b> After the title, groups had fewer seats to choose from.</span></div>
      <div><Icon kind="ticket"/><span><b>Golden State</b> As demand eased, the team held ticket prices flat.</span></div>
    </div>
  </section>;
}

export const figures: Record<string, React.ComponentType<{exceptions:boolean}> | undefined> = {
  records: Records, share: FullHouses, full: FullHouses,
  rank: Capacity, seats: Seasons, slope: Changes, fans: Fans, calendar: Detroit, timeline: Timing, demand: Demand,
};
