import type { Motif } from '../../lib/currency';

/**
 * Simple line drawings inspired by the heritage sites on the back of Indian notes
 * (sun-temple wheel, rock-cut caves, stone chariot, stepwell, stupa, fort).
 * Drawn on a 24×24 grid.
 */
const ART: Record<Motif, React.ReactNode> = {
  wheel: (
    <>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="7.5" strokeWidth="0.6" />
      <circle cx="12" cy="12" r="2.2" />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return <line key={i} x1={12 + Math.cos(a) * 2.2} y1={12 + Math.sin(a) * 2.2} x2={12 + Math.cos(a) * 10} y2={12 + Math.sin(a) * 10} />;
      })}
    </>
  ),
  caves: (
    <>
      <path d="M1.5 6.5 Q12 2.5 22.5 6.5" />
      <path d="M1.5 21 H22.5" />
      <path d="M2.5 21 V12 a2.75 2.75 0 0 1 5.5 0 V21" />
      <path d="M9.25 21 V11 a2.75 2.75 0 0 1 5.5 0 V21" />
      <path d="M16 21 V12 a2.75 2.75 0 0 1 5.5 0 V21" />
    </>
  ),
  chariot: (
    <>
      <path d="M5 13 H20 V8 H5 Z" />
      <path d="M6 8 L12.5 3 L19 8" />
      <circle cx="9" cy="17" r="4.5" />
      <circle cx="9" cy="17" r="1" />
      <path d="M9 12.5 V21.5 M4.5 17 H13.5" strokeWidth="0.6" />
      <path d="M20 13 L23 16" />
    </>
  ),
  stepwell: (
    <>
      <path d="M2 21 H22" />
      <path d="M4 17 H20" />
      <path d="M6 13 H18" />
      <path d="M8 9 H16" />
      <path d="M2 21 L8 9 M22 21 L16 9" />
      <path d="M8 9 V5 M16 9 V5 M7 5 H17" />
    </>
  ),
  stupa: (
    <>
      <path d="M4 18 A8 8 0 0 1 20 18 Z" />
      <path d="M2 18 H22 V21 H2 Z" />
      <path d="M10.5 10 V7 H13.5 V10" />
      <path d="M12 7 V2.5 M9.5 4.5 H14.5 M10.5 3 H13.5" />
    </>
  ),
  fort: (
    <>
      <path d="M1.5 21 V9 H5.5 V21" />
      <path d="M18.5 21 V9 H22.5 V21" />
      <path d="M1.5 9 a2 2 0 0 1 4 0 M18.5 9 a2 2 0 0 1 4 0" />
      <path d="M5.5 21 V12 H7.5 V10.5 H9.5 V12 H11 V10.5 H13 V12 H14.5 V10.5 H16.5 V12 H18.5" />
      <path d="M10 21 V17 a2 2 0 0 1 4 0 V21" />
      <path d="M1 21 H23" />
    </>
  ),
};

export function MotifArt({ motif, cx, cy, size, color }: { motif: Motif; cx: number; cy: number; size: number; color: string }) {
  const s = size / 24;
  return (
    <g
      transform={`translate(${cx - size / 2} ${cy - size / 2}) scale(${s})`}
      fill="none"
      stroke={color}
      strokeOpacity={0.75}
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ART[motif]}
    </g>
  );
}
