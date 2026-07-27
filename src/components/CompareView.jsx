import React from "react";
import { X, ArrowLeftRight } from "lucide-react";
import RatingDial from "./RatingDial";
import SpecBar from "./SpecBar";

export default function CompareView({ cars, onRemove, onViewDetails }) {
  if (cars.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20 gap-3">
        <ArrowLeftRight size={32} className="text-[#4A5560]" />
        <p className="text-[#8B939B]">Add up to 3 cars from Browse to compare them here.</p>
      </div>
    );
  }

  const maxPrice = Math.max(...cars.map((c) => c.pricePerDay));
  const maxMileage = Math.max(...cars.map((c) => c.mileage));

  return (
    <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${cars.length}, minmax(0, 1fr))` }}>
      {cars.map((car) => (
        <div key={car.id} className="bg-asphalt-surface border border-asphalt-border rounded-xl p-4 flex flex-col gap-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-[#8B939B] font-mono">{car.brand}</p>
              <p className="font-display text-lg text-[#F5F4EF] leading-tight">{car.model}</p>
            </div>
            <button onClick={() => onRemove(car.id)} className="text-[#8B939B] hover:text-brake">
              <X size={16} />
            </button>
          </div>

          <RatingDial rating={car.rating} size={64} />

          <dl className="flex flex-col gap-3 text-sm">
            <Spec label="Price / day">
              <SpecBar value={car.pricePerDay} max={maxPrice} unit="" accent="#F2B705" />
            </Spec>
            <Spec label={car.fuel === "Electric" ? "Range (km)" : "Mileage (km/l)"}>
              <SpecBar value={car.mileage} max={maxMileage} unit="" accent="#4CAF6D" />
            </Spec>
            <Spec label="Seats">
              <SpecBar value={car.seats} max={7} unit="" accent="#4C7CE0" segments={7} />
            </Spec>
            <PlainSpec label="Transmission" value={car.transmission} />
            <PlainSpec label="Fuel" value={car.fuel} />
            <PlainSpec label="Type" value={car.type} />
            <PlainSpec label="Year" value={car.year} />
          </dl>

          <button
            onClick={() => onViewDetails(car.id)}
            className="mt-auto bg-amber-signal text-asphalt font-semibold text-sm rounded-lg py-2 hover:brightness-110 transition"
          >
            View & book
          </button>
        </div>
      ))}
    </div>
  );
}

function Spec({ label, children }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-[11px] text-[#8B939B] font-mono uppercase tracking-wide">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function PlainSpec({ label, value }) {
  return (
    <div className="flex justify-between border-t border-asphalt-border pt-2">
      <dt className="text-[#8B939B]">{label}</dt>
      <dd className="text-[#F5F4EF] font-medium">{value}</dd>
    </div>
  );
}
