/**
 * Clean side-profile illustrations of the white fleet (van / mini-coach / coach),
 * with blank yellow commercial plates and Nandu navy-gold livery.
 * Used until the owner's own fleet photos are added.
 */
type Art = "van" | "minicoach" | "coach";

const spec: Record<Art, { len: number; h: number; windows: number; roofH: number; nose: number }> = {
  van: { len: 330, h: 120, windows: 4, roofH: 14, nose: 46 },
  minicoach: { len: 400, h: 140, windows: 6, roofH: 18, nose: 34 },
  coach: { len: 480, h: 160, windows: 8, roofH: 10, nose: 10 },
};

export function VehicleArt({ art, label, className = "" }: { art: Art; label: string; className?: string }) {
  const s = spec[art];
  const W = 560, H = 300;
  const x0 = (W - s.len) / 2;
  const ground = 238;
  const top = ground - 28 - s.h;
  const x1 = x0 + s.len;
  const winTop = top + s.roofH + 12;
  const winH = s.h * 0.36;
  const winArea = s.len - s.nose - 70;
  const ww = winArea / s.windows;
  const wheel = art === "van" ? 22 : 26;
  const wheels = art === "coach" ? [x0 + 80, x1 - 110, x1 - 70] : [x0 + 70, x1 - 80];
  const id = `g-${art}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} role="img" aria-label={label}>
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".75" stopColor="#f1f3f7" />
          <stop offset="1" stopColor="#dfe3ea" />
        </linearGradient>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1b3378" />
          <stop offset="1" stopColor="#070f2b" />
        </linearGradient>
        <radialGradient id={`${id}-shadow`}>
          <stop offset="0" stopColor="#000" stopOpacity=".28" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={W / 2} cy={ground + 4} rx={s.len * 0.56} ry="14" fill={`url(#${id}-shadow)`} />
      {/* body */}
      <path
        d={`M${x0 + 14} ${ground - 22}
            L${x0 + 6} ${top + 26} Q${x0 + 6} ${top} ${x0 + 30} ${top}
            L${x1 - s.nose - 10} ${top}
            Q${x1 - s.nose + 14} ${top} ${x1 - 8} ${top + s.h * 0.42}
            L${x1} ${ground - 40} Q${x1 + 2} ${ground - 22} ${x1 - 14} ${ground - 22} Z`}
        fill={`url(#${id}-body)`}
        stroke="#c9ced8"
        strokeWidth="1.5"
      />
      {/* windscreen */}
      <path
        d={`M${x1 - s.nose - 6} ${winTop} L${x1 - s.nose + 6} ${winTop}
            Q${x1 - 14} ${winTop + 6} ${x1 - 8} ${winTop + winH + 6} L${x1 - s.nose - 6} ${winTop + winH + 6} Z`}
        fill={`url(#${id}-glass)`}
      />
      {/* side windows */}
      {Array.from({ length: s.windows }).map((_, i) => (
        <rect key={i} x={x0 + 28 + i * ww} y={winTop} width={ww - 8} height={winH} rx="6" fill={`url(#${id}-glass)`} />
      ))}
      {/* door (front) */}
      <rect x={x1 - s.nose - 52} y={winTop} width="40" height={ground - 34 - winTop} rx="5" fill="none" stroke="#c9ced8" strokeWidth="1.5" />
      {/* livery stripes */}
      <path d={`M${x0 + 10} ${winTop + winH + 22} L${x1 - 6} ${winTop + winH + 22}`} stroke="var(--color-navy-800)" strokeWidth="7" />
      <path d={`M${x0 + 10} ${winTop + winH + 33} L${x1 - 4} ${winTop + winH + 33}`} stroke="var(--color-gold-500)" strokeWidth="4" />
      <text x={x0 + 34} y={ground - 40} fontFamily="var(--font-kaushan), cursive" fontSize={art === "van" ? 22 : 26} fill="var(--color-navy-900)">
        Nandu
      </text>
      {/* headlamp */}
      <rect x={x1 - 18} y={ground - 58} width="12" height="9" rx="3" fill="#ffe9a3" stroke="#c9ced8" />
      {/* blank yellow commercial plate */}
      <rect x={x1 - 34} y={ground - 40} width="30" height="12" rx="2" fill="var(--color-plate)" stroke="#1d1d1f" strokeWidth="1.5" />
      {/* bumper */}
      <rect x={x0 + 8} y={ground - 26} width={s.len - 14} height="8" rx="4" fill="#cfd4dd" />
      {/* wheels */}
      {wheels.map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={ground - 12} r={wheel + 4} fill="#fbfbfd" />
          <circle cx={cx} cy={ground - 12} r={wheel} fill="#1d1d1f" />
          <circle cx={cx} cy={ground - 12} r={wheel * 0.5} fill="#c9ced8" />
          <circle cx={cx} cy={ground - 12} r={wheel * 0.16} fill="#515154" />
        </g>
      ))}
    </svg>
  );
}
