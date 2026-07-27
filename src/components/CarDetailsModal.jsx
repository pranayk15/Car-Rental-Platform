import React, { useState } from "react";
import { X, Heart, Users, Fuel, Gauge, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import RatingDial from "./RatingDial";
import { LOCATIONS } from "../data/cars";

export default function CarDetailsModal({ car, isFavourite, onToggleFavourite, onClose }) {
  const [step, setStep] = useState("details"); // details -> booking -> confirmed
  const [form, setForm] = useState({ name: "", email: "", phone: "", pickup: "", dropoff: "", location: LOCATIONS[0] });
  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState(null);

  if (!car) return null;

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email";
    if (!/^\d{10}$/.test(form.phone)) e.phone = "Enter a 10-digit number";
    if (!form.pickup) e.pickup = "Required";
    if (!form.dropoff) e.dropoff = "Required";
    if (form.pickup && form.dropoff && form.dropoff <= form.pickup) e.dropoff = "Must be after pickup";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const days = (() => {
    if (!form.pickup || !form.dropoff) return 0;
    const d = (new Date(form.dropoff) - new Date(form.pickup)) / (1000 * 60 * 60 * 24);
    return d > 0 ? Math.ceil(d) : 0;
  })();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setConfirmation({
      id: `RV-${Math.floor(100000 + Math.random() * 900000)}`,
      ...form,
      days,
      total: days * car.pricePerDay,
    });
    setStep("confirmed");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-asphalt-surface border border-asphalt-border rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-asphalt-surface border-b border-asphalt-border flex items-center justify-between px-5 py-4 z-10">
          <p className="font-display text-lg text-[#F5F4EF] tracking-wide">
            {step === "confirmed" ? "Booking confirmed" : `${car.brand} ${car.model}`}
          </p>
          <button onClick={onClose} className="text-[#8B939B] hover:text-[#F5F4EF]">
            <X size={20} />
          </button>
        </div>

        {step === "details" && (
          <div className="p-5 flex flex-col gap-5">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <RatingDial rating={car.rating} size={64} />
                <div>
                  <p className="text-xs uppercase tracking-wide text-[#8B939B] font-mono">
                    {car.year} · {car.type}
                  </p>
                  <p className="font-mono text-2xl font-semibold text-[#F5F4EF]">
                    ₹{car.pricePerDay.toLocaleString("en-IN")}
                    <span className="text-sm text-[#8B939B] font-normal"> /day</span>
                  </p>
                </div>
              </div>
              <button
                onClick={() => onToggleFavourite(car.id)}
                className="w-10 h-10 rounded-full border border-asphalt-border flex items-center justify-center"
              >
                <Heart size={18} className={isFavourite ? "fill-brake text-brake" : "text-[#F5F4EF]"} />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { icon: Users, label: "Seats", value: car.seats },
                { icon: Fuel, label: "Fuel", value: car.fuel },
                { icon: Gauge, label: "Gearbox", value: car.transmission },
                { icon: Gauge, label: car.fuel === "Electric" ? "Range (km)" : "Mileage (km/l)", value: car.mileage },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-asphalt-elevated border border-asphalt-border rounded-lg p-3">
                  <Icon size={15} className="text-amber-signal mb-1.5" />
                  <p className="text-[11px] text-[#8B939B] font-mono uppercase">{label}</p>
                  <p className="text-sm text-[#F5F4EF] font-medium">{value}</p>
                </div>
              ))}
            </div>

            <p className="text-sm text-[#8B939B] leading-relaxed">
              A well-maintained {car.year} {car.brand} {car.model}, ready for self-drive or chauffeur-driven rental.
              Comes with a full tank, standard insurance cover, and 24/7 roadside assistance.
            </p>

            <button
              onClick={() => setStep("booking")}
              className="w-full bg-amber-signal text-asphalt font-semibold rounded-lg py-3 hover:brightness-110 transition"
            >
              Book this car
            </button>
          </div>
        )}

        {step === "booking" && (
          <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Full name" error={errors.name}>
                <input
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  className={inputClass(errors.name)}
                  placeholder="Pranay Kale"
                />
              </Field>
              <Field label="Phone" error={errors.phone}>
                <input
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value.replace(/\D/g, "").slice(0, 10))}
                  className={inputClass(errors.phone)}
                  placeholder="9691093205"
                />
              </Field>
            </div>
            <Field label="Email" error={errors.email}>
              <input
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                className={inputClass(errors.email)}
                placeholder="you@example.com"
              />
            </Field>
            <Field label="Pickup city">
              <div className="relative">
                <MapPin size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8B939B]" />
                <select value={form.location} onChange={(e) => update("location", e.target.value)} className={`${inputClass()} pl-9`}>
                  {LOCATIONS.map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>
              </div>
            </Field>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Pickup date" error={errors.pickup}>
                <div className="relative">
                  <Calendar size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8B939B]" />
                  <input
                    type="date"
                    value={form.pickup}
                    onChange={(e) => update("pickup", e.target.value)}
                    className={`${inputClass(errors.pickup)} pl-9`}
                  />
                </div>
              </Field>
              <Field label="Return date" error={errors.dropoff}>
                <div className="relative">
                  <Calendar size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8B939B]" />
                  <input
                    type="date"
                    value={form.dropoff}
                    onChange={(e) => update("dropoff", e.target.value)}
                    className={`${inputClass(errors.dropoff)} pl-9`}
                  />
                </div>
              </Field>
            </div>

            {days > 0 && (
              <div className="flex items-center justify-between bg-asphalt-elevated border border-asphalt-border rounded-lg px-4 py-3 text-sm">
                <span className="text-[#8B939B]">
                  {days} day{days > 1 ? "s" : ""} × ₹{car.pricePerDay.toLocaleString("en-IN")}
                </span>
                <span className="font-mono font-semibold text-[#F5F4EF]">₹{(days * car.pricePerDay).toLocaleString("en-IN")}</span>
              </div>
            )}

            <div className="flex gap-3">
              <button type="button" onClick={() => setStep("details")} className="flex-1 border border-asphalt-border rounded-lg py-3 text-[#F5F4EF] text-sm">
                Back
              </button>
              <button type="submit" className="flex-[2] bg-amber-signal text-asphalt font-semibold rounded-lg py-3 hover:brightness-110 transition">
                Confirm booking
              </button>
            </div>
          </form>
        )}

        {step === "confirmed" && confirmation && (
          <div className="p-6 flex flex-col items-center text-center gap-3">
            <CheckCircle2 size={44} className="text-[#4CAF6D]" />
            <p className="font-display text-2xl text-[#F5F4EF]">You're booked!</p>
            <p className="text-sm text-[#8B939B]">
              Booking reference <span className="font-mono text-amber-signal">{confirmation.id}</span>
            </p>
            <div className="w-full bg-asphalt-elevated border border-asphalt-border rounded-lg p-4 mt-2 text-sm text-left flex flex-col gap-2">
              <Row label="Car" value={`${car.brand} ${car.model}`} />
              <Row label="Pickup" value={`${confirmation.location}, ${confirmation.pickup}`} />
              <Row label="Return" value={confirmation.dropoff} />
              <Row label="Duration" value={`${confirmation.days} day${confirmation.days > 1 ? "s" : ""}`} />
              <Row label="Total" value={`₹${confirmation.total.toLocaleString("en-IN")}`} bold />
            </div>
            <button onClick={onClose} className="w-full bg-amber-signal text-asphalt font-semibold rounded-lg py-3 mt-2 hover:brightness-110 transition">
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const inputClass = (error) =>
  `w-full bg-asphalt-elevated border rounded-lg px-3 py-2.5 text-sm text-[#F5F4EF] focus:outline-none focus:ring-2 focus:ring-amber-signal/60 ${
    error ? "border-brake" : "border-asphalt-border"
  }`;

function Field({ label, error, children }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs text-[#8B939B] font-mono uppercase tracking-wide">{label}</span>
      {children}
      {error && <span className="text-xs text-brake">{error}</span>}
    </label>
  );
}

function Row({ label, value, bold }) {
  return (
    <div className="flex justify-between">
      <span className="text-[#8B939B]">{label}</span>
      <span className={`text-[#F5F4EF] font-mono ${bold ? "font-semibold text-amber-signal" : ""}`}>{value}</span>
    </div>
  );
}
