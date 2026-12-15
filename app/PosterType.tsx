/** Extra-condensed lettering drawn to fill the opening panel at any viewport ratio. */
export function PosterType() {
  const u = "M0 6H62V383Q62 399 70 399Q78 399 78 383V6H140V384Q140 500 70 500Q0 500 0 384Z";
  const w = "M0 6H56L61 329H65L75 6H120L130 329H134L139 6H195L177 494H112L99 225H96L83 494H18Z";
  return (
    <svg className="poster-type" aria-hidden="true" viewBox="0 0 1187 500" fill="currentColor" preserveAspectRatio="none">
      <path d="M138 181H79V111Q79 95 70 95Q62 95 62 112V146Q62 161 71 174L116 238Q140 273 140 326V389Q140 500 69 500Q0 500 0 391V311H61V389Q61 405 70 405Q79 405 79 389V352Q79 335 69 321L24 257Q1 223 1 172V109Q1 0 70 0Q138 0 138 108Z" />
      <path d={u} transform="translate(146)" />
      <path fillRule="evenodd" transform="translate(292)" d="M0 119Q0 0 71 0Q142 0 142 119V381Q142 500 71 500Q0 500 0 381ZM63 118V382Q63 399 71 399Q79 399 79 382V118Q79 101 71 101Q63 101 63 118Z" />
      <path d={w} transform="translate(440)" />
      <path d="M641 6H749V112H703V198H745V298H703V388H749V494H641Z" />
      <path d="M755 6H817V494H755Z" />
      <path d={w} transform="translate(846)" />
      <path d={u} transform="translate(1047)" />
    </svg>
  );
}

/** Rounded lettering for the small home link. The two u's share a drawing. */
export function NameMark() {
  const u = "M0 6C0-1 10-2 10 5V17Q10 22 14 22C20 22 19 13 19 5C19-2 29-1 29 5V26C29 32 21 33 20 28C12 35 0 31 0 19Z";
  return (
    <svg viewBox="0 0 280 52" width="140" height="26" fill="currentColor" aria-hidden="true">
      <path transform="rotate(-7 16 26)" d="M30 11C33 15 29 20 24 18C19 15 13 15 13 18C13 22 32 21 32 33C32 46 14 51 4 43C-1 39 3 32 9 35C15 38 21 38 21 35C21 30 2 32 2 19C2 7 20 2 30 11Z" />
      <path d={u} transform="translate(36 14) rotate(4 14 15)" />
      <g className="name-smile">
        <path d="M84 11C105 11 107 43 84 44C62 45 61 12 84 11Z" />
        <g transform="rotate(-9 84 27)" fill="var(--fir)">
          <ellipse cx="78" cy="24" rx="2.2" ry="3.3" />
          <ellipse cx="90" cy="24" rx="2.2" ry="3.3" />
          <path d="M78 31Q84 38 90 31" stroke="var(--fir)" fill="none" strokeWidth="3" strokeLinecap="round" />
        </g>
      </g>
      <path d="M102 21C100 14 110 12 112 19L115 33L119 20C120 15 127 15 128 20L132 33L135 18C137 12 146 14 145 20L139 41C137 48 128 49 126 42L123 33L120 43C118 49 109 48 108 42Z" />
      <path fillRule="evenodd" transform="rotate(-8 162 28)" d="M157 32C159 36 164 37 170 35C176 32 179 40 173 43C160 49 146 43 146 29C146 8 176 7 176 27Q176 32 171 32ZM156 26H167C167 20 157 20 156 26Z" />
      <path d="M180 23C180 16 191 16 191 23L190 41C190 48 179 48 179 41Z" />
      <path className="name-spark" fill="var(--tangerine)" d="M184 2Q186-1 188 2L190 6L194 7Q197 9 194 11L190 12L188 16Q186 19 184 16L182 12L178 11Q175 9 178 7L182 6Z" />
      <path transform="rotate(-3 225 26)" d="M203 13C202 6 212 4 214 11L219 31L223 16C225 10 233 10 234 16L238 31L242 11C244 4 254 6 253 13L246 39C244 47 233 48 231 40L228 29L225 40C223 48 212 47 210 40Z" />
      <path d={u} transform="translate(250 17) rotate(5 14 15)" />
    </svg>
  );
}

export function SignatureMark() {
  return (
    <svg viewBox="0 0 108 68" width="64" height="40" fill="currentColor" aria-hidden="true">
      <path d="M38 23C43 17 44 13 40 13C32 13 17 22 17 25C17 29 43 27 43 38C43 49 23 57 11 54C-2 51 2 40 16 38C19 38 19 40 16 41C6 45 6 49 14 48C23 47 34 42 34 39C34 35 8 36 8 26C8 16 30 5 41 5C54 5 53 17 42 25C39 27 36 26 38 23Z" />
      <path d="M56 14C58 8 67 8 65 14C61 23 56 35 56 40C62 34 68 22 72 16C74 13 81 14 80 18C77 27 75 34 76 38C83 31 94 12 97 4C99 0 106 2 104 8C100 20 82 47 74 48C67 49 66 41 68 34C62 43 57 51 52 51C42 51 51 26 56 14Z" />
      <path fill="var(--tangerine)" d="M15 61C30 56 63 51 93 53C96 53 97 55 93 55C69 56 42 60 19 66C15 67 11 63 15 61Z" />
    </svg>
  );
}

export function Skyline() {
  return (
    <svg viewBox="0 0 50 36" width="41" height="30" fill="currentColor" aria-hidden="true">
      <path d="M0 32h49v1H0zM2 31V21h5v10H2Zm6 0V16h4v15Zm8 0 2.6-18h-2v-2.2L13 9.4l4.7-1.6L19 6l.6-6h.7l.7 6 1.7 1.8L27 9.4l-3.6 1.4V13h-2L24 31h-1.5l-2.6-13-2.5 13ZM26 31V18h3v-2h3v15Zm7 0V12h5v19Zm6 0V21h4v10Zm5 0v-7h4v7Z" />
    </svg>
  );
}
