/** Facial features share the original 1024 × 1536 illustration coordinates. */
export function PortraitExpressions() {
  return (
    <svg className="portrait-face" viewBox="0 0 1024 1536" fill="none" aria-hidden="true">
      <defs>
        <g id="bright-eye">
          <ellipse rx="34" ry="44" fill="#251d19" />
          <ellipse cx="-10" cy="-14" rx="11" ry="13" fill="#fff6df" />
          <circle cx="13" cy="13" r="6" fill="#fff6df" />
        </g>
        <g id="glint">
          <path d="M0-54Q6-7 40 0Q6 6 0 54Q-6 6-40 0Q-6-7 0-54Z" fill="#ff9c4d" stroke="#35231d" strokeWidth="6" />
        </g>
      </defs>
      <g fill="#fbc49e">
        <ellipse cx="426" cy="468" rx="25" ry="41" transform="rotate(-7 426 468)" />
        <ellipse cx="596" cy="454" rx="26" ry="42" />
        <path d="M450 518Q520 503 577 513Q582 606 519 607Q461 607 450 518Z" />
      </g>
      <g className="face-surprise">
        <use href="#bright-eye" x="426" y="469" />
        <use href="#bright-eye" x="596" y="454" />
        <ellipse cx="518" cy="552" rx="24" ry="32" fill="#582f29" stroke="#301e19" strokeWidth="8" />
        <path d="M501 564Q517 548 536 561Q519 596 501 564Z" fill="#f78c7c" />
        <g stroke="#38221a" strokeLinecap="round" strokeWidth="32">
          <path d="M215 186l-73-84M296 133l-28-84M158 268l-95-35" />
        </g>
        <path d="M215 186l-73-84M296 133l-28-84M158 268l-95-35" stroke="#ff9960" strokeLinecap="round" strokeWidth="19" />
      </g>
      <g className="face-grin" stroke="#281a16" strokeLinecap="round" strokeLinejoin="round">
        <path className="grin-left" d="M390 483Q417 423 458 472" strokeWidth="16" />
        <path d="M561 463Q590 407 633 454" strokeWidth="16" />
        <path d="M467 531Q521 539 570 522C566 612 489 619 467 531Z" fill="#672e24" strokeWidth="9" />
        <path d="M489 570Q516 547 550 565Q525 606 489 570Z" fill="#fa8876" stroke="none" />
        <g className="grin-wink">
          <use href="#bright-eye" x="426" y="469" stroke="none" />
          <use href="#glint" x="908" y="323" />
          <use href="#glint" transform="translate(851 234) scale(.58)" />
        </g>
      </g>
    </svg>
  );
}
