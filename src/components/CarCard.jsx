import React from "react";
import { Heart, Users, Fuel, Gauge, ArrowLeftRight, Check } from "lucide-react";
import RatingDial from "./RatingDial";

const TYPE_ICON_BG = {
  SUV: "bg-[#4C7CE0]/15",
  Sedan: "bg-[#8B939B]/15",
  Hatchback: "bg-[#F2B705]/15",
  Electric: "bg-[#4CAF6D]/15",
  Luxury: "bg-[#F2B705]/15",
  Convertible: "bg-[#E8492A]/15",
};

export default function CarCard({ car, isFavourite, onToggleFavourite, isComparing, onToggleCompare, onViewDetails, compareDisabled }) {
  return (
    <div className="group bg-asphalt-surface border border-asphalt-border rounded-xl overflow-hidden hover:border-amber-signal/50 transition-colors flex flex-col">
      {/* visual header */}
      <div className={`relative h-36 flex items-center justify-center ${TYPE_ICON_BG[car.type] || "bg-white/5"}`}>
        <svg width="120" height="60" viewBox="0 0 120 60" className="drop-shadow-lg">
          <rect x="10" y="28" width="100" height="18" rx="6" fill={car.colorHex} />
          <path d="M28 28 L38 12 L82 12 L92 28 Z" fill={car.colorHex} opacity="0.85" />
          <rect x="42" y="16" width="18" height="10" rx="2" fill="#14171A" opacity="0.5" />
          <rect x="62" y="16" width="18" height="10" rx="2" fill="#14171A" opacity="0.5" />
          <circle cx="32" cy="46" r="8" fill="#14171A" />
          <circle cx="32" cy="46" r="3.5" fill="#4A5560" />
          <circle cx="88" cy="46" r="8" fill="#14171A" />
          <circle cx="88" cy="46" r="3.5" fill="#4A5560" />
        </svg>

        {car.tag && (
          <span className="absolute top-3 left-3 text-[11px] font-mono font-semibold uppercase tracking-wide bg-asphalt/80 text-amber-signal px-2 py-1 rounded">
            {car.tag}
          </span>
        )}

        <button
          onClick={() => onToggleFavourite(car.id)}
          aria-label={isFavourite ? "Remove from favourites" : "Add to favourites"}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-asphalt/70 flex items-center justify-center hover:bg-asphalt transition-colors"
        >
          <Heart size={16} className={isFavourite ? "fill-brake text-brake" : "text-[#F5F4EF]"} />
        </button>

        <div className="absolute -bottom-5 right-3 bg-asphalt-elevated border border-asphalt-border rounded-full p-1">
          <RatingDial rating={car.rating} size={48} />
        </div>
      </div>

      {/* body */}
      <div className="p-4 pt-6 flex flex-col gap-3 flex-1">
        <div>
          <p className="text-xs uppercase tracking-wide text-[#8B939B] font-mono">{car.brand}</p>
          <h3 className="font-display text-xl text-[#F5F4EF] leading-tight">{car.model}</h3>
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[#8B939B] text-sm">
          <span className="flex items-center gap-1.5">
            <Users size={14} /> {car.seats}
          </span>
          <span className="flex items-center gap-1.5">
            <Fuel size={14} /> {car.fuel}
          </span>
          <span className="flex items-center gap-1.5">
            <Gauge size={14} /> {car.transmission}
          </span>
        </div>

        <div className="mt-auto pt-2 flex items-end justify-between">
          <div>
            <span className="font-mono text-lg font-semibold text-[#F5F4EF]">₹{car.pricePerDay.toLocaleString("en-IN")}</span>
            <span className="text-[#8B939B] text-sm"> /day</span>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onViewDetails(car.id)}
            className="flex-1 bg-amber-signal text-asphalt font-semibold text-sm rounded-lg py-2 hover:brightness-110 transition"
          >
            View details
          </button>
          <button
            onClick={() => onToggleCompare(car.id)}
            disabled={compareDisabled && !isComparing}
            aria-label={isComparing ? "Remove from compare" : "Add to compare"}
            title={compareDisabled && !isComparing ? "Compare up to 3 cars" : "Add to compare"}
            className={`w-10 h-10 shrink-0 rounded-lg border flex items-center justify-center transition-colors ${
              isComparing
                ? "bg-amber-signal/10 border-amber-signal text-amber-signal"
                : "border-asphalt-border text-[#8B939B] hover:text-[#F5F4EF] hover:border-[#4A5560] disabled:opacity-30 disabled:cursor-not-allowed"
            }`}
          >
            {isComparing ? <Check size={16} /> : <ArrowLeftRight size={16} />}
          </button>
        </div>
      </div>
    </div>
  );
}
