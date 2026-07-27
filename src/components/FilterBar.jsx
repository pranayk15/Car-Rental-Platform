import React from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { TYPES, TRANSMISSIONS, BRANDS } from "../data/cars";

export default function FilterBar({ filters, setFilters, resultCount, mobileOpen, setMobileOpen }) {
  const update = (key, value) => setFilters((f) => ({ ...f, [key]: value }));

  const reset = () =>
    setFilters({ type: "All", transmission: "All", brand: "All", maxPrice: 10000, sort: "popular", search: "" });

  const Select = ({ label, value, options, onChange }) => (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="text-[#8B939B] font-mono text-xs uppercase tracking-wide">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-asphalt-elevated border border-asphalt-border rounded-lg px-3 py-2 text-[#F5F4EF] focus:outline-none focus:ring-2 focus:ring-amber-signal/60"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <div className="bg-asphalt-surface border border-asphalt-border rounded-xl p-4 md:p-5">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8B939B]" />
          <input
            value={filters.search}
            onChange={(e) => update("search", e.target.value)}
            placeholder="Search brand or model..."
            className="w-full bg-asphalt-elevated border border-asphalt-border rounded-lg pl-9 pr-3 py-2 text-sm text-[#F5F4EF] placeholder:text-[#5A6169] focus:outline-none focus:ring-2 focus:ring-amber-signal/60"
          />
        </div>
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden flex items-center gap-2 text-sm text-[#F5F4EF] border border-asphalt-border rounded-lg px-3 py-2"
        >
          <SlidersHorizontal size={15} /> Filters
        </button>
        <span className="hidden md:block text-sm text-[#8B939B] font-mono whitespace-nowrap">
          {resultCount} car{resultCount !== 1 ? "s" : ""}
        </span>
      </div>

      <div className={`${mobileOpen ? "grid" : "hidden"} md:grid grid-cols-2 md:grid-cols-5 gap-3 items-end`}>
        <Select label="Type" value={filters.type} options={TYPES} onChange={(v) => update("type", v)} />
        <Select label="Brand" value={filters.brand} options={BRANDS} onChange={(v) => update("brand", v)} />
        <Select label="Transmission" value={filters.transmission} options={TRANSMISSIONS} onChange={(v) => update("transmission", v)} />
        <label className="flex flex-col gap-1.5 text-sm col-span-2 md:col-span-1">
          <span className="text-[#8B939B] font-mono text-xs uppercase tracking-wide">Max ₹{filters.maxPrice.toLocaleString("en-IN")}/day</span>
          <input
            type="range"
            min="1000"
            max="10000"
            step="200"
            value={filters.maxPrice}
            onChange={(e) => update("maxPrice", Number(e.target.value))}
            className="accent-amber-signal h-9"
          />
        </label>
        <Select
          label="Sort by"
          value={filters.sort}
          options={["popular", "price-low", "price-high", "rating"]}
          onChange={(v) => update("sort", v)}
        />
      </div>

      <div className="flex justify-end mt-3 md:hidden">
        <button onClick={reset} className="flex items-center gap-1 text-xs text-[#8B939B]">
          <X size={12} /> Reset filters
        </button>
      </div>
      <div className="hidden md:flex justify-end mt-3">
        <button onClick={reset} className="flex items-center gap-1 text-xs text-[#8B939B] hover:text-[#F5F4EF]">
          <X size={12} /> Reset filters
        </button>
      </div>
    </div>
  );
}
