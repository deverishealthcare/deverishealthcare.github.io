import { company } from "@/lib/company";

const brandPurple = "#58128e";
const brandGold = "#f0a21e";

export function Brand({ className = "" }: { className?: string }) {
  return (
    <a className={`brand ${className}`.trim()} href="#home" aria-label={`${company.name} home`}>
      <svg className="brand-logo" viewBox="0 0 900 370" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <g fill={brandPurple}>
          <path d="M325 158c30 5 62-4 86-22 23-18 34-43 55-63 22-21 48-30 75-40-23 15-41 31-57 50-15 18-24 40-44 58-29 26-73 40-115 17Z" />
          <path d="M356 133c15-30 37-54 65-72 26-17 52-24 82-25-30 11-51 26-68 45-22 24-35 47-79 52Z" />
          <path d="M367 149c38-13 63-34 86-61 19-22 39-36 68-49-20 19-35 41-51 60-27 33-58 50-103 50Z" />
          <path d="M346 155c30 6 57 3 82-8-19 17-44 25-76 18l-6-10Z" />
        </g>
        <path d="M383 134c32-11 55-30 77-55 16-18 33-29 53-38-17 19-29 37-46 54-24 24-48 39-84 46Z" fill="#fff" />
        <path d="M393 145c25-24 39-48 61-70 22-22 48-28 76-52-8 37-27 63-54 84-24 19-51 32-83 38Z" fill={brandGold} />
        <text
          x="450"
          y="331"
          textAnchor="middle"
          textLength="815"
          lengthAdjust="spacingAndGlyphs"
          fill={brandPurple}
          fontFamily="var(--font-display)"
          fontSize="154"
          fontWeight="800"
          fontStyle="italic"
          letterSpacing="-6"
        >
          DEVERIS
        </text>
      </svg>
    </a>
  );
}
