import React, { useMemo, useState } from "react";
import { Car, Heart, ArrowLeftRight, Gauge } from "lucide-react";
import { CARS } from "./data/cars";
import CarCard from "./components/CarCard";
import FilterBar from "./components/FilterBar";
import CarDetailsModal from "./components/CarDetailsModal";
import CompareView from "./components/CompareView";

const MAX_COMPARE = 3;

export default function App() {
  const [view, setView] = useState("browse"); // browse | favourites | compare
  const [filters, setFilters] = useState({
    type: "All",
    brand: "All",
    transmission: "All",
    maxPrice: 10000,
    sort: "popular",
    search: "",
  });
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [favourites, setFavourites] = useState([]);
  const [compareIds, setCompareIds] = useState([]);
  const [selectedCarId, setSelectedCarId] = useState(null);

  const toggleFavourite = (id) => setFavourites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  const toggleCompare = (id) =>
    setCompareIds((c) => {
      if (c.includes(id)) return c.filter((x) => x !== id);
      if (c.length >= MAX_COMPARE) return c;
      return [...c, id];
    });

  const filteredCars = useMemo(() => {
    let list = CARS.filter((c) => {
      if (filters.type !== "All" && c.type !== filters.type) return false;
      if (filters.brand !== "All" && c.brand !== filters.brand) return false;
      if (filters.transmission !== "All" && c.transmission !== filters.transmission) return false;
      if (c.pricePerDay > filters.maxPrice) return false;
      if (filters.search) {
        const q = filters.search.toLowerCase();
        if (!c.brand.toLowerCase().includes(q) && !c.model.toLowerCase().includes(q)) return false;
      }
      return true;
    });
    switch (filters.sort) {
      case "price-low":
        list = [...list].sort((a, b) => a.pricePerDay - b.pricePerDay);
        break;
      case "price-high":
        list = [...list].sort((a, b) => b.pricePerDay - a.pricePerDay);
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      default:
        list = [...list].sort((a, b) => b.rating - a.rating || a.pricePerDay - b.pricePerDay);
    }
    return list;
  }, [filters]);

  const favouriteCars = CARS.filter((c) => favourites.includes(c.id));
  const compareCars = compareIds.map((id) => CARS.find((c) => c.id === id)).filter(Boolean);
  const selectedCar = CARS.find((c) => c.id === selectedCarId) || null;

  const NavTab = ({ id, icon: Icon, label, count }) => (
    <button
      onClick={() => setView(id)}
      className={`relative flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
        view === id ? "bg-amber-signal text-asphalt" : "text-[#8B939B] hover:text-[#F5F4EF]"
      }`}
    >
      <Icon size={16} />
      <span className="hidden sm:inline">{label}</span>
      {count > 0 && (
        <span
          className={`text-[11px] font-mono rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 ${
            view === id ? "bg-asphalt text-amber-signal" : "bg-asphalt-elevated text-[#F5F4EF]"
          }`}
        >
          {count}
        </span>
      )}
    </button>
  );

  return (
    <div className="min-h-screen bg-asphalt font-body">
      {/* header */}
      <header className="sticky top-0 z-30 bg-asphalt/95 backdrop-blur border-b border-asphalt-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-amber-signal flex items-center justify-center">
              <Car size={18} className="text-asphalt" />
            </div>
            <span className="font-display text-xl tracking-wide text-[#F5F4EF]">
              REV<span className="text-amber-signal">UP</span>
            </span>
          </div>
          <nav className="flex items-center gap-1 bg-asphalt-surface border border-asphalt-border rounded-xl p-1">
            <NavTab id="browse" icon={Gauge} label="Browse" count={0} />
            <NavTab id="favourites" icon={Heart} label="Favourites" count={favourites.length} />
            <NavTab id="compare" icon={ArrowLeftRight} label="Compare" count={compareIds.length} />
          </nav>
        </div>
      </header>

      {/* hero */}
      {view === "browse" && (
        <div className="max-w-7xl mx-auto px-4 md:px-6 pt-8 pb-2">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-amber-signal mb-2">Self-drive & chauffeur rentals</p>
          <h1 className="font-display text-3xl md:text-4xl text-[#F5F4EF] leading-tight max-w-xl">
            Find your next ride. Compare specs like a mechanic, book like a passenger.
          </h1>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 flex flex-col gap-6">
        {view === "browse" && (
          <>
            <FilterBar
              filters={filters}
              setFilters={setFilters}
              resultCount={filteredCars.length}
              mobileOpen={mobileFiltersOpen}
              setMobileOpen={setMobileFiltersOpen}
            />
            {filteredCars.length === 0 ? (
              <EmptyState text="No cars match those filters. Try widening your search." />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredCars.map((car) => (
                  <CarCard
                    key={car.id}
                    car={car}
                    isFavourite={favourites.includes(car.id)}
                    onToggleFavourite={toggleFavourite}
                    isComparing={compareIds.includes(car.id)}
                    compareDisabled={compareIds.length >= MAX_COMPARE}
                    onToggleCompare={toggleCompare}
                    onViewDetails={setSelectedCarId}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {view === "favourites" && (
          <>
            <h2 className="font-display text-2xl text-[#F5F4EF]">Your favourites</h2>
            {favouriteCars.length === 0 ? (
              <EmptyState text="No favourites yet. Tap the heart on any car to save it here." />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {favouriteCars.map((car) => (
                  <CarCard
                    key={car.id}
                    car={car}
                    isFavourite
                    onToggleFavourite={toggleFavourite}
                    isComparing={compareIds.includes(car.id)}
                    compareDisabled={compareIds.length >= MAX_COMPARE}
                    onToggleCompare={toggleCompare}
                    onViewDetails={setSelectedCarId}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {view === "compare" && (
          <>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl text-[#F5F4EF]">Compare cars</h2>
              <span className="text-xs font-mono text-[#8B939B]">{compareCars.length}/{MAX_COMPARE} selected</span>
            </div>
            <CompareView cars={compareCars} onRemove={toggleCompare} onViewDetails={setSelectedCarId} />
          </>
        )}
      </main>

      {selectedCar && (
        <CarDetailsModal
          car={selectedCar}
          isFavourite={favourites.includes(selectedCar.id)}
          onToggleFavourite={toggleFavourite}
          onClose={() => setSelectedCarId(null)}
        />
      )}

      <footer className="max-w-7xl mx-auto px-4 md:px-6 py-8 text-center text-xs text-[#5A6169] font-mono">
        Demo project — car data is static, no real bookings are made.
      </footer>
    </div>
  );
}

function EmptyState({ text }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 gap-3 border border-dashed border-asphalt-border rounded-xl">
      <Car size={28} className="text-[#4A5560]" />
      <p className="text-[#8B939B] max-w-xs">{text}</p>
    </div>
  );
}
