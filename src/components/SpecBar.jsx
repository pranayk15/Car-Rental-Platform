import React from "react";

// A fuel-gauge-style segmented bar for comparing one numeric spec across cars.
export default function SpecBar({ value, max, unit, accent = "#F2B705", segments = 10 }) {
  const filled = Math.round((value / max) * segments);
  return (
    <div className="flex items-center gap-3">
      <div className="flex gap-[3px]">
        {Array.from({ length: segments }).map((_, i) => (
          <div
            key={i}
            className="w-2 h-4 rounded-[1px]"
            style={{
              backgroundColor: i < filled ? accent : "#2E353D",
            }}
          />
        ))}
      </div>
      <span className="font-mono text-sm text-[#F5F4EF] whitespace-nowrap">
        {value}
        {unit}
      </span>
    </div>
  );
}
