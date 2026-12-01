import { useId } from "react";

export function DeverisMark({ className = "" }: { className?: string }) {
  return (
    <svg className={`brand-mark ${className}`.trim()} viewBox="0 0 74 64" fill="none" aria-hidden="true">
      <path d="M67 4C67 18 68 30 65 40C62 50 54 57 46 55C48 47 50 40 53 32C56 24 61 12 67 4Z" fill="#F5A21E" />
      <path d="M39 53C37.5 38 41 19 53 6" stroke="#6A2EAA" strokeWidth="9" strokeLinecap="round" />
      <path d="M23 55C21.5 44 24 28 34 16" stroke="#6A2EAA" strokeWidth="8.5" strokeLinecap="round" />
      <path d="M8 58.5C7.5 53 9 47 13.5 41" stroke="#6A2EAA" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

export function DeverisWordmark({ className = "" }: { className?: string }) {
  const sliceId = `deveris-slice-${useId().replace(/:/g, "")}`;
  return (
    <svg className={`brand-wordmark ${className}`.trim()} viewBox="0 0 470 84" role="img" aria-label="DEVERIS">
      <defs>
        <mask id={sliceId} maskUnits="userSpaceOnUse" x="0" y="0" width="470" height="84">
          <rect width="470" height="84" fill="#fff" />
          <rect x="0" y="36" width="470" height="6.5" fill="#000" />
        </mask>
      </defs>
      <g mask={`url(#${sliceId})`}>
        <text
          x="0"
          y="70"
          transform="translate(17 0) skewX(-11)"
          textLength="446"
          lengthAdjust="spacingAndGlyphs"
          fontFamily="var(--font-logo)"
          fontWeight="900"
          fontSize="82"
          fill="currentColor"
        >
          DEVERIS
        </text>
      </g>
    </svg>
  );
}

export function Brand({ className = "" }: { className?: string }) {
  return (
    <a className={`brand ${className}`.trim()} href="#home" aria-label="Deveris Health Care home">
      <DeverisMark />
      <DeverisWordmark />
    </a>
  );
}