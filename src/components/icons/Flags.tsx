import type { SVGProps } from 'react';

/**
 * Round flag icons for the language switch, drawn as SVG (not emoji: flag emoji show as
 * plain letters "GB" / "RW" on Windows computers). Both are drawn in a square, then shown
 * as circles by the switch.
 */

/** United Kingdom (English): the centre of the Union Flag. */
export function FlagUK(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="15 0 30 30" aria-hidden="true" {...props}>
      <clipPath id="flag-uk-diag">
        <path d="M30 15h30v15zv15H0zH0V0zV0h30z" />
      </clipPath>
      <path d="M0 0v30h60V0z" fill="#012169" />
      <path d="M0 0l60 30m0-30L0 30" stroke="#fff" strokeWidth="6" />
      <path d="M0 0l60 30m0-30L0 30" clipPath="url(#flag-uk-diag)" stroke="#C8102E" strokeWidth="4" />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

/** Rwanda (Kinyarwanda): blue, yellow and green bands with the golden sun of 24 rays. */
export function FlagRwanda(props: SVGProps<SVGSVGElement>) {
  const cx = 27;
  const cy = 10;
  const point = (r: number, a: number) => `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
  const rays = Array.from({ length: 24 }, (_, i) => {
    const a = (i * Math.PI) / 12;
    return `M${point(3.3, a - Math.PI / 24)}L${point(6.6, a)}L${point(3.3, a + Math.PI / 24)}Z`;
  }).join('');
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" {...props}>
      <rect width="40" height="40" fill="#20603D" />
      <rect width="40" height="30" fill="#FAD201" />
      <rect width="40" height="20" fill="#00A1DE" />
      <path d={rays} fill="#FAD201" />
      <circle cx={cx} cy={cy} r="3.5" fill="#00A1DE" />
      <circle cx={cx} cy={cy} r="2.9" fill="#FAD201" />
    </svg>
  );
}
