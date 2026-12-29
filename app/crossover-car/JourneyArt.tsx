type Scene = "search" | "test";

const ink = "#102f30";
const orange = "#f1763c";
const mint = "#acd5c9";
const paper = "#fffaf2";
const skin = "#ffbc87";

function Student({ scene }: { scene: Scene }) {
  const smiling = scene === "test";
  return (
    <g strokeWidth="2.2">
      {/* Backpack, hood and the strap over the nearer shoulder. */}
      <path fill="#24675e" d="M5 139 9 95Q12 80 27 80L50 85 45 143H12Q5 143 5 139Z"/>
      <path fill={mint} d="M6 138 10 99Q11 93 17 93H22L18 141H9Z"/>
      <path d="m9 110 10 1m-10 4 10 1"/>
      <path fill={orange} d="M21 143Q21 114 32 93C10 76 37 65 55 69L78 76Q86 80 95 94L100 106 90 114 86 125 85 143Z"/>
      <path stroke="none" fill="#d85629" d="M27 79Q50 86 64 80L74 92 51 88 44 102 32 94Q23 87 27 79ZM78 142 85 105 87 119 84 142Z"/>
      <path d="M32 93Q41 87 51 87M77 91l-1 20m8-19 2 11"/>
      <path fill="#24675e" d="M21 143Q19 102 36 90Q51 79 67 92L61 103Q49 95 42 104Q34 113 35 143Z"/>
      <path stroke={mint} d="M27 130Q27 110 34 101"/>
      <path fill={skin} d="m55 48-3 26q9 12 26 12l-1-22Z"/>
      <path fill="#dc774a" stroke="none" d="M56 57 76 68 77 82Q65 77 54 67Z"/>

      <g transform={smiling ? "rotate(-6 64 50)" : "rotate(6 64 50)"}>
        <path fill={skin} d="M45 32Q53 7 81 13Q98 16 97 33L96 42 100 49 96 51Q94 69 79 72Q66 73 56 64L45 53Z"/>
        <path fill={ink} d="M47 62Q28 59 29 42Q21 36 30 23Q28 11 45 12Q50-1 68 6Q80-1 92 10Q105 11 102 22Q98 31 87 29L81 23Q75 34 64 36L66 29Q61 32 59 47L53 45 51 61Z"/>
        <path stroke="#39716a" d="M37 27Q37 19 48 20M52 16Q57 10 64 13M88 17Q94 16 95 21"/>
        <path fill={skin} d="M59 47Q51 37 46 45Q42 54 54 57"/>
        <path stroke="#ad522f" strokeWidth="1.7" d="M50 48q3-1 4 3"/>
        <ellipse fill="#f78a5b" stroke="none" cx="66" cy="52" rx="5.7" ry="3.4"/>
        <path d={smiling ? "M69 36q4-4 9-2m10-1q3-2 6 0" : "M69 36q6 0 9-5m9 0q2 4 6 4"}/>
        <path strokeWidth="4.1" d="M75 42v3m15-4v3"/>
        {smiling ? (
          <path fill={paper} d="M73 54Q80 57 87 53Q84 63 78 61Q74 60 73 54Z"/>
        ) : <path d="M78 60q3-4 8-1"/>}
      </g>

      {scene === "search" ? (
        <>
          <path fill={skin} d="m49 89 5-14q1-7 5-13 2-6 7-3l5 3q6 2 2 8l-3 6-7 15Z"/>
          <path d="M60 67q1-4 4-2l5 2m-6 7q2-5 5-4l4 2" strokeWidth="1.6"/>
          <path fill={orange} d="M38 109 48 81 68 88 63 130Q61 143 47 143Q31 143 32 129Z"/>
          <path fill="#df5d2e" d="m44 89 3-11 23 8-3 10Z"/>
          <path d="M46 134q5 1 8-2"/>
        </>
      ) : (
        <>
          <g transform="rotate(12 117 100)">
            <rect x="92" y="67" width="52" height="68" rx="4" fill={mint}/>
            <path fill={paper} d="M97 72h42v57H97Z"/>
            <rect x="109" y="64" width="18" height="10" rx="3" fill={ink}/>
            {[86, 100, 114].map(y => (
              <g key={y} transform={`translate(102 ${y})`}>
                <path d="m0 0 3 3 6-7" stroke="#1a7766" strokeWidth="2.8"/>
                <path d="M14 0h16" strokeWidth="2"/>
              </g>
            ))}
          </g>
          <path fill={skin} d="m80 116 7-14q3-4 5 0l1 6 9-4q7-1 5 4l-3 12-13 7Z"/>
          <path fill={orange} d="M44 105Q52 97 60 106L68 121 81 111 94 128 77 141Q72 145 60 143Q50 142 44 128L37 115"/>
          <path fill="#dd5b2c" d="m75 114 8-6 14 18-8 6Z"/>
          <path d="m68 121-1 6"/>
        </>
      )}
    </g>
  );
}

function Search() {
  return (
    <>
      <path fill="#e4e9db" stroke="none" d="M16 163V78Q37 20 96 25Q146 30 163 90Q170 120 158 163Z"/>
      <g transform="translate(27 20)"><Student scene="search"/></g>
      <path d="M143 44q0-12 12-12t11 11q0 6-7 10-5 3-5 8" stroke={orange} strokeWidth="5"/>
      <circle cx="154" cy="70" r="2.8" fill={orange} stroke="none"/>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${i === 1 ? 175 : 186} ${14+i*38})`}>
          <rect width="110" height="32" rx="7" fill={paper} stroke={i === 1 ? ink : "#83a39c"} strokeWidth="1.6"/>
          <path d="M8 21v-6l8-2 5-6h16l5 7 4 1v6Z" fill={[mint, orange, "#43568b"][i]} strokeWidth="1.5"/>
          <circle cx="16" cy="22" r="2.8" fill={ink}/>
          <circle cx="38" cy="22" r="2.8" fill={ink}/>
          <path d="M55 13h28" strokeWidth="3"/>
          <path d="M55 20h19m6 0h13" stroke="#91b6ab"/>
        </g>
      ))}
      <path d="M106 158H224L237 100Q238 95 232 95H124Q120 95 119 100Z" fill="#74ac9f"/>
      <path d="M128 102h99" stroke={mint}/>
      <path d="M87 156h138v3q0 4-6 4H93q-6 0-6-4Z" fill="#437c76"/>
      <path fill={paper} stroke="none" d="m173 119 2 6 6 2-7 3-4 6-1-6-6-3 7-2Z"/>
      <path d="M252 137h23v20q0 6-6 6h-11q-6 0-6-6Zm23 4q12-1 9 6-1 6-9 6" fill={orange}/>
      <path d="M261 131q-3-3 0-6m7 6q-3-3 0-6" stroke="#86a399" strokeWidth="1.7"/>
    </>
  );
}

function TestDrive() {
  return (
    <>
      <circle cx="139" cy="61" r="35" fill="#ffcf8f" stroke="none"/>
      <path d="M142 127V40H295V127Z" fill="#c8e4d9" stroke="none"/>
      <path d="M142 125V42H295V125M180 42V120M218 42V120M256 42V120" stroke="#80aca3"/>
      <path d="M136 42V25H301V42Z" fill={paper} stroke="#80aca3"/>
      <path d="M143 33h48" stroke={orange} strokeWidth="6"/>
      <path d="m191 71 17-19m-6 19 9-10m65 10 12-13m-22 7 13-14" stroke={paper} strokeWidth="3"/>
      <path d="M15 133h287" stroke="#80aca3"/>
      <g transform="translate(150 75)">
        <ellipse cx="78" cy="62" rx="75" ry="6" fill="#c0d6c8" stroke="none"/>
        <path d="M43 6V2H120V8" strokeWidth="3"/>
        <path d="M3 50V35Q3 28 11 26L31 22 48 7Q53 5 70 5H116Q127 5 131 13L140 30 149 35V51Q149 54 144 54H9Z" fill="#374b7d"/>
        <path d="M35 24 51 11H76V24ZM82 11H104V24H82ZM110 11H121Q125 11 127 17L130 24H110Z" fill={mint}/>
        <path d="M12 29 133 29" stroke="#819bc1"/>
        <path d="M46 29V49H100V29M79 29V49M67 34h5m20 0h5" stroke="#192e4e" strokeWidth="1.6"/>
        <path d="M46 24h8v5h-8Z" fill={ink}/>
        <path d="M4 32h13l-4 7H4Z" fill="#ffda98"/>
        <path d="M135 31h6l7 5v3h-9Z" fill={orange}/>
        <path d="M2 46h9M46 54h59m34-7h11" strokeWidth="4"/>
        {[28, 121].map(x => (
          <g key={x}>
            <circle cx={x} cy="51" r="14" fill={ink}/>
            <circle cx={x} cy="51" r="8" fill={paper}/>
            <circle cx={x} cy="51" r="3" fill={ink}/>
          </g>
        ))}
      </g>
      <path d="m137 69 5 8 9 2-9 3-5 8-3-8-9-3 9-2Z" fill={paper}/>
      <g transform="translate(11 34) scale(.902)"><Student scene="test"/></g>
    </>
  );
}

export function JourneyArt({ scene }: { scene: Scene }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 180" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {scene === "search" ? <Search/> : <TestDrive/>}
      <path d="M12 163h296"/>
    </svg>
  );
}
