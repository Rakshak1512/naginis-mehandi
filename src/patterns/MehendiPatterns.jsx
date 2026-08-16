import { useMemo } from 'react';

/* Generates a full mandala SVG as a React component */
export function MandalaPattern({ size = 300, color = '#C9A84C', strokeWidth = 0.8, rings = 6, animate = true }) {
  const cx = size / 2;
  const cy = size / 2;
  const petals = 16;
  const baseR  = size * 0.04;

  const paths = useMemo(() => {
    const all = [];
    // Concentric rings
    for (let r = 1; r <= rings; r++) {
      const radius = (size / 2) * (r / rings) * 0.92;
      all.push(
        <circle
          key={`ring-${r}`}
          cx={cx} cy={cy} r={radius}
          fill="none" stroke={color}
          strokeWidth={strokeWidth * (r === 1 ? 1.5 : 0.6)}
          opacity={r === rings ? 0.9 : 0.35}
        />
      );
    }

    // Petals on each ring
    [2, 3, 4, 5].forEach(ringIdx => {
      const radius = (size / 2) * (ringIdx / rings) * 0.92;
      const count  = ringIdx === 2 ? 8 : ringIdx === 3 ? 12 : ringIdx === 4 ? 16 : 24;
      for (let p = 0; p < count; p++) {
        const angle = (p / count) * Math.PI * 2;
        const x1 = cx + Math.cos(angle) * radius;
        const y1 = cy + Math.sin(angle) * radius;
        const petalLen = baseR * (ringIdx * 0.8);
        const x2 = cx + Math.cos(angle) * (radius + petalLen);
        const y2 = cy + Math.sin(angle) * (radius + petalLen);
        const cpx = cx + Math.cos(angle + 0.15) * (radius + petalLen * 0.6);
        const cpy = cy + Math.sin(angle + 0.15) * (radius + petalLen * 0.6);
        all.push(
          <path
            key={`petal-${ringIdx}-${p}`}
            d={`M ${cx} ${cy} Q ${cpx} ${cpy} ${x2} ${y2} Q ${cx + Math.cos(angle - 0.15) * (radius + petalLen * 0.6)} ${cy + Math.sin(angle - 0.15) * (radius + petalLen * 0.6)} ${cx} ${cy}`}
            fill={color}
            fillOpacity={0.06}
            stroke={color}
            strokeWidth={strokeWidth * 0.5}
            opacity={0.6}
          />
        );
        // Dot at tip
        if (ringIdx === 3) {
          all.push(
            <circle key={`dot-${ringIdx}-${p}`} cx={x1} cy={y1} r={strokeWidth * 1.2} fill={color} opacity={0.8} />
          );
        }
      }
    });

    // Center flower
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const petalR = size * 0.06;
      const px = cx + Math.cos(angle) * petalR;
      const py = cy + Math.sin(angle) * petalR;
      all.push(
        <ellipse
          key={`cp-${i}`}
          cx={px} cy={py}
          rx={size * 0.018} ry={size * 0.032}
          fill={color} fillOpacity={0.5}
          stroke={color} strokeWidth={strokeWidth * 0.4}
          transform={`rotate(${(angle * 180) / Math.PI + 90},${px},${py})`}
        />
      );
    }
    all.push(<circle key="center" cx={cx} cy={cy} r={size * 0.02} fill={color} />);

    return all;
  }, [size, color, strokeWidth, rings, cx, cy, baseR, petals]);

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width={size} height={size}
      style={animate ? { animation: 'spin-slow 40s linear infinite' } : {}}
    >
      {paths}
    </svg>
  );
}

/* Paisley / Teardrop SVG pattern */
export function PaisleyPattern({ size = 200, color = '#C9A84C' }) {
  const cx = size / 2, cy = size / 2;
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
      {/* Main paisley teardrop */}
      {[0, 90, 180, 270].map(rot => (
        <g key={rot} transform={`rotate(${rot} ${cx} ${cy})`}>
          <path
            d={`M ${cx} ${cy * 0.35}
                C ${cx + size * 0.12} ${cy * 0.35}, ${cx + size * 0.26} ${cy * 0.55}, ${cx + size * 0.14} ${cy * 0.75}
                C ${cx + size * 0.04} ${cy * 0.9}, ${cx - size * 0.04} ${cy * 0.9}, ${cx - size * 0.14} ${cy * 0.75}
                C ${cx - size * 0.26} ${cy * 0.55}, ${cx - size * 0.12} ${cy * 0.35}, ${cx} ${cy * 0.35} Z`}
            fill={color} fillOpacity={0.12}
            stroke={color} strokeWidth={0.8} opacity={0.8}
          />
          {/* Inner curl */}
          <path
            d={`M ${cx} ${cy * 0.5}
                Q ${cx + size * 0.08} ${cy * 0.6}, ${cx + size * 0.06} ${cy * 0.7}
                Q ${cx + size * 0.02} ${cy * 0.78}, ${cx} ${cy * 0.72}`}
            fill="none" stroke={color} strokeWidth={0.6} opacity={0.7}
          />
        </g>
      ))}
      {/* Center dot */}
      <circle cx={cx} cy={cy} r={size * 0.03} fill={color} opacity={0.9} />
    </svg>
  );
}

/* Floral Motif */
export function FloralPattern({ size = 200, color = '#C9A84C', petals = 12 }) {
  const cx = size / 2, cy = size / 2;
  const r1 = size * 0.3;
  const r2 = size * 0.15;
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
      {Array.from({ length: petals }).map((_, i) => {
        const angle = (i / petals) * Math.PI * 2 - Math.PI / 2;
        const mx = cx + Math.cos(angle) * r1;
        const my = cy + Math.sin(angle) * r1;
        return (
          <ellipse
            key={i}
            cx={(cx + mx) / 2}
            cy={(cy + my) / 2}
            rx={size * 0.055}
            ry={r1 / 2}
            fill={color} fillOpacity={0.15}
            stroke={color} strokeWidth={0.7}
            transform={`rotate(${(angle * 180) / Math.PI + 90} ${(cx + mx) / 2} ${(cy + my) / 2})`}
          />
        );
      })}
      {Array.from({ length: petals }).map((_, i) => {
        const angle = (i / petals) * Math.PI * 2 - Math.PI / 2 + Math.PI / petals;
        const mx = cx + Math.cos(angle) * r2;
        const my = cy + Math.sin(angle) * r2;
        return (
          <ellipse
            key={`i-${i}`}
            cx={(cx + mx) / 2}
            cy={(cy + my) / 2}
            rx={size * 0.025}
            ry={r2 / 2}
            fill={color} fillOpacity={0.3}
            stroke={color} strokeWidth={0.5}
            transform={`rotate(${(angle * 180) / Math.PI + 90} ${(cx + mx) / 2} ${(cy + my) / 2})`}
          />
        );
      })}
      <circle cx={cx} cy={cy} r={size * 0.04} fill={color} opacity={0.9} />
      <circle cx={cx} cy={cy} r={size * 0.25} fill="none" stroke={color} strokeWidth={0.5} opacity={0.4} />
      <circle cx={cx} cy={cy} r={size * 0.4} fill="none" stroke={color} strokeWidth={0.4} opacity={0.25} />
    </svg>
  );
}

/* Leaf Trellis */
export function LeafPattern({ size = 200, color = '#C9A84C' }) {
  const leaves = [];
  const cols = 4, rows = 4;
  const cellW = size / cols;
  const cellH = size / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = c * cellW + cellW / 2;
      const cy = r * cellH + cellH / 2;
      const lw = cellW * 0.35;
      const lh = cellH * 0.55;
      leaves.push(
        <g key={`${r}-${c}`}>
          <path
            d={`M ${cx} ${cy - lh} Q ${cx + lw} ${cy} ${cx} ${cy + lh} Q ${cx - lw} ${cy} ${cx} ${cy - lh} Z`}
            fill={color} fillOpacity={0.12}
            stroke={color} strokeWidth={0.6}
          />
          <line x1={cx} y1={cy - lh} x2={cx} y2={cy + lh} stroke={color} strokeWidth={0.4} opacity={0.6} />
        </g>
      );
    }
  }
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
      {leaves}
    </svg>
  );
}

/* Dots & Rings */
export function DotsRingsPattern({ size = 200, color = '#C9A84C' }) {
  const cx = size / 2, cy = size / 2;
  const items = [];
  for (let ring = 1; ring <= 5; ring++) {
    const r = (size / 2) * (ring / 5) * 0.88;
    items.push(<circle key={`r-${ring}`} cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={0.5} opacity={0.4} />);
    const dotCount = ring * 6;
    for (let d = 0; d < dotCount; d++) {
      const a = (d / dotCount) * Math.PI * 2;
      items.push(
        <circle
          key={`d-${ring}-${d}`}
          cx={cx + Math.cos(a) * r}
          cy={cy + Math.sin(a) * r}
          r={ring === 1 ? 2 : ring === 3 ? 1.5 : 1}
          fill={color}
          opacity={ring % 2 === 0 ? 0.8 : 0.5}
        />
      );
    }
  }
  items.push(<circle key="center" cx={cx} cy={cy} r={4} fill={color} />);
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
      {items}
    </svg>
  );
}

/* Symmetry Bloom */
export function SymmetryBloom({ size = 200, color = '#C9A84C' }) {
  const cx = size / 2, cy = size / 2;
  const arms = 8;
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
      {Array.from({ length: arms }).map((_, i) => {
        const angle = (i / arms) * Math.PI * 2;
        const ex = cx + Math.cos(angle) * size * 0.42;
        const ey = cy + Math.sin(angle) * size * 0.42;
        const mx = cx + Math.cos(angle) * size * 0.22;
        const my = cy + Math.sin(angle) * size * 0.22;
        const cp1x = cx + Math.cos(angle + 0.4) * size * 0.3;
        const cp1y = cy + Math.sin(angle + 0.4) * size * 0.3;
        const cp2x = cx + Math.cos(angle - 0.4) * size * 0.3;
        const cp2y = cy + Math.sin(angle - 0.4) * size * 0.3;
        return (
          <g key={i}>
            <path
              d={`M ${cx} ${cy} Q ${cp1x} ${cp1y} ${ex} ${ey}`}
              fill="none" stroke={color} strokeWidth={0.8} opacity={0.7}
            />
            <path
              d={`M ${cx} ${cy} Q ${cp2x} ${cp2y} ${ex} ${ey}`}
              fill="none" stroke={color} strokeWidth={0.8} opacity={0.7}
            />
            <circle cx={ex} cy={ey} r={3} fill={color} opacity={0.9} />
            <circle cx={mx} cy={my} r={1.5} fill={color} opacity={0.6} />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={size * 0.08} fill="none" stroke={color} strokeWidth={1} opacity={0.6} />
      <circle cx={cx} cy={cy} r={5} fill={color} />
    </svg>
  );
}
