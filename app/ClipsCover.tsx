import Image from "next/image";

import { clipsLogo, originalSeconds, redesignedSeconds, videos } from "./clipsinsight/preview";

// An abridged preview of the engagement-rate ranking in the case study.
const leaders = videos.slice(0, 4);

function Ribbon() {
  return (
    <svg className="work-ribbon" viewBox="0 0 1440 510" fill="none" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="work-violet" x1="740" y1="516" x2="1092" y2="-56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f0ecff" />
          <stop offset=".22" stopColor="#b698fb" />
          <stop offset=".48" stopColor="#8456ea" />
          <stop offset=".78" stopColor="#9b79ff" />
          <stop offset="1" stopColor="#d0c4ff" />
        </linearGradient>
        <linearGradient id="work-silk" x1="865" y1="193" x2="1027" y2="544" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fafaff" />
          <stop offset=".29" stopColor="#ded3ff" />
          <stop offset=".5" stopColor="#a28bf8" />
          <stop offset=".82" stopColor="#754adf" />
          <stop offset="1" stopColor="#5335bd" />
        </linearGradient>
        <linearGradient id="work-shine">
          <stop stopColor="#fff" stopOpacity="0" />
          <stop offset=".3" stopColor="#fff" />
          <stop offset=".74" stopColor="#eeeaff" stopOpacity=".28" />
          <stop offset="1" stopColor="#fff" />
        </linearGradient>
      </defs>
      <path d="M388 582C924 630 633 -62 1502 -98L1502 586Z" fill="url(#work-violet)" />
      <path d="M546 561C870 382 801 -34 1502 134V582H546Z" fill="url(#work-silk)" />
      <path d="M505 529C752 478 810 280 1087 342Q1329 400 1480 161V544Z" fill="url(#work-violet)" />
      {Array.from({ length: 29 }, (_, i) =>
        <path key={i} d={`M${392+i*12} 548C${823+i*10} ${518-i*11} ${691+i*21} ${35+i*30} 1524 ${-95+i*12}`}
          stroke="url(#work-shine)" strokeWidth="1.5" opacity={.64-i*.011} />)}
    </svg>
  );
}

export function ClipsCover() {
  return (
    <span className="work-feature">
      <Ribbon />
      <span className="work-feature-copy">
        <span className="work-brand">
          <Image alt="" src={clipsLogo} width={407} height={409} unoptimized />
          ClipsInsight
        </span>
        <span className="work-pitch">I redesigned how TikTok creators find their most engaging video.</span>
        <span className="work-timing">
          <strong>{originalSeconds}s <span aria-hidden="true">→</span><span className="sr-only">to</span> {redesignedSeconds}s</strong>
          <span>Average search time<br/>Tested with ~20 creators</span>
        </span>
      </span>
      <span className="work-rank" aria-hidden="true">
        <span className="work-rank-header">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <rect x="1" y="13" width="5" height="9" rx="1.6"/>
            <rect x="9" y="7" width="5" height="15" rx="1.6"/>
            <rect x="17" y="2" width="5" height="20" rx="1.6"/>
          </svg>
          Ranked view <span>Engagement rate ↓</span>
        </span>
        {leaders.map(({handle, er}, index) => (
          <span key={handle} className="work-rank-row">
            <span>{index + 1}</span>
            <span>@{handle}</span>
            <span className="work-score"><span style={{width: `${100 * er / leaders[0].er}%`}} /></span>
            <strong>{`${er.toFixed(2)}%`}</strong>
          </span>
        ))}
      </span>
    </span>
  );
}
