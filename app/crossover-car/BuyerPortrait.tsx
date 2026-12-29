type Buyer = "student" | "commuter" | "parent";

const ink = "#102f30";
const ivory = "#fffaf2";
const orange = "#f1763c";
const mint = "#acd5c9";

// Reuse each outer contour so the paper edge follows the hair and clothing.
function StickerRim({ shapes }: { shapes: string[] }) {
  return (
    <g stroke="white" strokeWidth="11" fill="white">
      {shapes.map(d => <path key={d} d={d}/>)}
    </g>
  );
}

function Student() {
  const hoodie = "M13 121Q15 108 30 103C20 92 26 80 46 81L91 84Q111 85 107 101Q125 107 127 121C111 141 39 146 13 121Z";
  const face = "M44 47Q59 21 96 32Q108 37 108 58L111 66 107 69C107 90 90 99 73 95Q55 92 45 78Z";
  const hair = "M36 80Q24 78 23 63Q12 55 21 41Q15 25 35 23Q39 9 57 16Q71 5 85 17Q104 12 105 27Q121 35 108 47Q98 51 89 40Q84 51 68 52L72 44Q61 45 57 63L48 61 47 82Z";
  const headphones = "M31 58Q29 15 70 14Q102 12 111 44Q121 47 118 65L109 73 100 41 76 27 42 51Z";
  const leftPad = "M28 55Q29 51 36 51L46 50Q55 50 57 58L60 74Q60 83 51 84L42 86Q33 87 31 80Z";
  return (
    <>
      <StickerRim shapes={[hoodie, face, hair, headphones, leftPad]}/>
      <path d={hoodie} fill={orange}/>
      <path fill="#cd5227" stroke="none" d="M30 96Q57 90 71 105Q78 93 104 91L80 110 72 118 53 105Z"/>
      <path d="M31 103Q48 99 71 115Q83 101 106 101M33 118l-2 12m78-13 2 13"/>
      <path fill="#20695e" d="M35 103Q43 100 48 104Q41 119 44 134L32 131Q29 118 35 103Z"/>
      <path stroke={mint} d="M39 110q-3 8-2 14"/>
      <path d="M65 117v13m13-14 1 10" stroke={ivory} strokeWidth="3"/>
      <path fill="#ffbc87" d="M57 76 55 96Q57 103 72 108L85 97V79Z"/>
      <path fill="#db7949" stroke="none" d="M57 92 58 80 84 88V98L79 102Q67 101 57 92Z"/>
      <path d={headphones} fill="#34736a"/>
      <path d={face} fill="#ffbc87"/>
      <path d={hair} fill={ink}/>
      <path d="M26 41q0-9 8-10m25-8q7-6 14-2" stroke="#41766d"/>
      <path d="M36 55Q29 24 62 15Q97 10 108 38" strokeWidth="10"/>
      <path d="M36 55Q29 24 62 15Q97 10 108 38" stroke={mint} strokeWidth="5"/>
      <path d={leftPad} fill="#33786b"/>
      <rect x="30" y="52" width="21" height="33" rx="9" fill={mint} transform="rotate(-10 40 69)"/>
      <path d="M36 62q-2 9 3 15" stroke={ivory} strokeWidth="3"/>
      <path d="M70 57q5-3 10-2m14-3q5-2 8 1"/>
      <path d="M77 62v4m23-7v4" strokeWidth="5"/>
      <path d="m89 63 2 5-3 1" stroke="#b35b32" strokeWidth="1.8"/>
      <path d="m65 74 6-1m30-3 3-1" stroke="#f48955" strokeWidth="5"/>
      <path d="M78 77Q88 79 96 74Q96 85 89 86Q81 87 78 77Z" fill={ivory}/>
    </>
  );
}

function Commuter() {
  const jacket = "M13 120Q14 103 43 98L51 90H89L101 96Q123 100 127 122C108 144 32 143 13 120Z";
  const face = "M35 38Q28 47 31 62L27 71 32 74Q34 95 54 97Q79 99 94 79C112 81 117 58 101 58L97 33Z";
  const hair = "M32 53Q22 52 24 40Q16 31 28 25Q28 14 42 17Q48 6 61 14Q69 6 80 14Q94 9 99 21Q113 20 111 35Q120 48 106 59Q98 57 94 68L88 67 84 43Q74 34 67 39Q61 45 51 40Q44 46 36 43Z";
  return (
    <>
      <StickerRim shapes={[jacket, face, hair, "M24 57Q34 53 46 57L44 70Q28 78 25 67Z"]}/>
      <path d={jacket} fill="#4e76b9"/>
      <path d="M47 102 59 97 88 99 78 137Q66 138 54 136Z" fill={ivory}/>
      <path d="M56 85 52 102Q58 114 79 106L88 98 86 72Z" fill="#a65b38"/>
      <path d="M54 101 57 92 84 81Q78 96 63 102Z" fill="#773924" stroke="none"/>
      <path d="M50 111Q68 122 85 107" stroke="#d3c9b5" strokeWidth="2"/>
      <path d="M43 98 36 115 45 117 39 123 50 135 59 136 50 92ZM84 103 91 90 108 106 95 115 99 121 83 137 73 138Z" fill="#83aae3"/>
      <path d="M25 119 28 130m85-12-3 14M96 127l11-4"/>
      <path d={face} fill="#a65b38"/>
      <path d={hair} fill={ink}/>
      <path d="M33 31q0-5 7-5m14-4q5-4 10 0m27 5q6-1 7 5" stroke="#397369"/>
      <path d="M99 69q2-6 6-4" stroke="#6e3628" strokeWidth="2.2"/>
      <path d="M32 51q4-4 11-2m16 1q7-3 13 1" strokeWidth="3"/>
      <path d="M36 62v4m29-3v4" strokeWidth="5"/>
      <path d="m50 66-3 7 5 1" stroke="#652e21" strokeWidth="2"/>
      <path fill={ivory} d="M45 81Q55 84 65 78Q64 87 56 88Q49 89 45 81Z"/>
      <path d="M25 57h6q-2 7 0 14l-6-3Z" fill="#baded7" stroke="none"/>
      <path d="m24 57q8-4 22 0l-1 9q-1 7-10 7t-10-7ZM56 57q10-3 24 1l-1 9q-1 8-12 8t-11-9Zm-10 4q4-3 10 0m24 0 17-2" fill="#9eeeed" fillOpacity=".13" strokeWidth="3"/>
      <path d="m28 63 2-3m42 6 3-4" stroke={ivory} strokeWidth="1.8"/>
      <circle cx="99" cy="75" r="2.6" fill={mint} strokeWidth="1.5"/>
    </>
  );
}

function Parent() {
  const top = "M14 121Q16 104 48 98L56 94H83L92 98Q121 102 126 122C107 144 34 143 14 121Z";
  const bun = "M52 35C39 30 45 12 58 14Q70 5 79 16C93 13 99 33 84 39Z";
  const hair = "M37 85Q22 72 29 53Q30 35 48 31Q59 21 81 30Q112 28 110 60Q116 78 97 91L79 95 50 95Z";
  const face = "M39 63Q42 46 64 43Q91 39 101 66Q114 63 110 75Q108 81 100 81Q96 98 74 100Q47 101 42 82Q28 82 30 71Q31 65 39 67Z";
  return (
    <>
      <StickerRim shapes={[top, bun, hair, face]}/>
      <g fill="white" stroke="white" strokeWidth="13">
        <ellipse cx="36" cy="85" rx="5" ry="7.5"/>
        <ellipse cx="105" cy="85" rx="5" ry="7.5"/>
      </g>
      <path d={bun} fill="#92442e"/>
      <path d="M54 28q1-9 9-10m11 2q7 1 8 8" stroke="#d27c50"/>
      <path d="M51 32Q66 25 84 33" stroke={ink} strokeWidth="8"/>
      <path d="M51 32Q66 25 84 33" stroke={orange} strokeWidth="4"/>
      <path d={hair} fill="#803c2a"/>
      <path d={top} fill={mint}/>
      <path d="M49 99Q60 95 57 85L84 86Q81 96 94 99L73 124Z" fill="#ffd0a2"/>
      <path d="M57 97 59 92 83 94 84 100Q72 109 57 97Z" stroke="none" fill="#e89367"/>
      <path d="M43 99 52 96 73 122 90 96 99 100 75 134Z" fill={ivory}/>
      <path d="m31 118-1 12m79-12 3 12m-73-18 14 15m50-14-13 14" stroke="#418879"/>
      <path d="M57 103Q70 115 85 103" stroke="#bf7f20" strokeWidth="1.8"/>
      <circle cx="71" cy="111" r="3.1" strokeWidth="1.5" fill="#ffc553"/>
      <path d={face} fill="#ffd0a2"/>
      <path fill="#92442e" d="M36 66Q28 37 57 32Q83 21 99 41Q109 50 102 65Q84 55 76 42Q66 56 36 66Z"/>
      <path d="M44 54Q48 43 60 40M84 39q8 4 10 12" stroke="#d47d4a"/>
      <path d="M51 65q5-4 10-2m17-2q5-3 10 0" stroke="#803c2a"/>
      <path d="m48 71 3 2q4-7 11-1m18-2q6-6 11 0l3-2" strokeWidth="2.8"/>
      <path d="M70 71v6l3 1" stroke="#c7724a" strokeWidth="1.7"/>
      <path d="m50 81 6-1m32-2 5-1" stroke="#f69b77" strokeWidth="5"/>
      <path d="M62 84Q72 86 82 81Q80 92 73 92Q65 93 62 84Z" fill="#ab5138"/>
      <path d="M68 87q5 0 9-2" stroke={ivory} strokeWidth="2"/>
      {[36, 105].map(x => (
        <g key={x} transform={`translate(${x} 85)`}>
          <ellipse rx="5" ry="7.5" strokeWidth="5"/>
          <ellipse rx="5" ry="7.5" stroke="#ffbd43" strokeWidth="2.7"/>
        </g>
      ))}
    </>
  );
}

export function BuyerPortrait({ kind }: { kind: Buyer }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 140 150" fill="none" stroke={ink} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      {kind === "student" ? <Student/> : kind === "commuter" ? <Commuter/> : <Parent/>}
    </svg>
  );
}
