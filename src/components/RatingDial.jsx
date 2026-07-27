import React from "react";

// A small semi-circular speedometer used everywhere we show a car's rating.
// Ties the whole app back to a dashboard/instrument-cluster feel.
export default function RatingDial({ rating, size = 56 }) {
  const pct = Math.min(Math.max(rating / 5, 0), 1);
  const angle = -90 + pct * 180; // -90deg (empty) to +90deg (full)
  const radius = size / 2 - 4;
  const cx = size / 2;
  const cy = size / 2;

  const ticks = [0, 1, 2, 3, 4, 5];

  return (
    <div className="relative" style={{ width: size, height: size / 2 + 8 }}>
      <svg width={size} height={size / 2 + 8} viewBox={`0 0 ${size} ${size / 2 + 8}`}>
        {/* track */}
        <path
          d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
          fill="none"
          stroke="#2E353D"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* filled arc */}
        <path
          d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${
            cx + radius * Math.cos(Math.PI - pct * Math.PI)
          } ${cy - radius * Math.sin(Math.PI - pct * Math.PI)}`}
          fill="none"
          stroke="#F2B705"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* ticks */}
        {ticks.map((t) => {
          const a = Math.PI - (t / 5) * Math.PI;
          const x1 = cx + (radius - 6) * Math.cos(a);
          const y1 = cy - (radius - 6) * Math.sin(a);
          const x2 = cx + (radius + 1) * Math.cos(a);
          const y2 = cy - (radius + 1) * Math.sin(a);
          return <line key={t} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#4A5560" strokeWidth="1.5" />;
        })}
        {/* needle */}
        <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: `${cx}px ${cy}px` }}>
          <line x1={cx} y1={cy} x2={cx} y2={cy - radius + 5} stroke="#E8492A" strokeWidth="2" strokeLinecap="round" />
        </g>
        <circle cx={cx} cy={cy} r="3" fill="#E8492A" />
      </svg>
      <div
        className="absolute inset-x-0 bottom-0 text-center font-mono font-semibold text-asphalt-elevated"
        style={{ fontSize: size * 0.22, color: "#F5F4EF" }}
      >
        {rating.toFixed(1)}
      </div>
    </div>
  );
}
