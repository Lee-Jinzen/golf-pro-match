"use client";

import { useState } from "react";
import { Filter, ChevronDown, X } from "lucide-react";

interface FilterState {
  prefecture: string;
  priceMax: number | null;
  specialty: string;
  rating: number | null;
}

interface CoachFiltersProps {
  onFilterChange: (filters: FilterState) => void;
}

const prefectures = ["All Areas", "東京都", "神奈川県", "大阪府", "愛知県", "福岡県"];
const specialties = ["All", "コースマネジメント", "スイング構築", "ショートゲーム", "競技メンタル", "飛距離アップ"];

const selectClass =
  "text-xs tracking-widest uppercase border border-gray-200 bg-white px-4 py-2.5 focus:outline-none focus:border-golf-gold transition-colors text-gray-500 cursor-pointer";

export default function CoachFilters({ onFilterChange }: CoachFiltersProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    prefecture: "",
    priceMax: null,
    specialty: "",
    rating: null,
  });

  const update = (key: keyof FilterState, value: string | number | null) => {
    const next = { ...filters, [key]: value };
    setFilters(next);
    onFilterChange(next);
  };

  const clear = () => {
    const reset: FilterState = { prefecture: "", priceMax: null, specialty: "", rating: null };
    setFilters(reset);
    onFilterChange(reset);
  };

  const activeCount = Object.values(filters).filter((v) => v !== "" && v !== null).length;

  return (
    <>
      {/* Desktop */}
      <div className="hidden md:flex items-center gap-3 py-5">
        <span className="text-[10px] tracking-widest uppercase text-gray-300 mr-2">Filter</span>

        <select className={selectClass} value={filters.prefecture} onChange={(e) => update("prefecture", e.target.value)}>
          {prefectures.map((p) => (
            <option key={p} value={p === "All Areas" ? "" : p}>{p}</option>
          ))}
        </select>

        <select className={selectClass} value={filters.specialty} onChange={(e) => update("specialty", e.target.value)}>
          {specialties.map((s) => (
            <option key={s} value={s === "All" ? "" : s}>{s}</option>
          ))}
        </select>

        <select
          className={selectClass}
          value={filters.priceMax ?? ""}
          onChange={(e) => update("priceMax", e.target.value ? parseInt(e.target.value) : null)}
        >
          <option value="">Any Price</option>
          <option value="350000">〜¥350,000</option>
          <option value="500000">〜¥500,000</option>
          <option value="800000">〜¥800,000</option>
        </select>

        {activeCount > 0 && (
          <button onClick={clear} className="flex items-center gap-1 text-[10px] tracking-widest uppercase text-gray-300 hover:text-gray-500 ml-auto">
            <X className="h-3 w-3" /> Clear
          </button>
        )}
      </div>

      {/* Mobile */}
      <div className="md:hidden py-4">
        <button
          onClick={() => setDrawerOpen(!drawerOpen)}
          className="flex items-center gap-2 text-[11px] tracking-widest uppercase text-golf-green border border-golf-green/30 px-5 py-2.5"
        >
          <Filter className="h-3.5 w-3.5" />
          Filter
          {activeCount > 0 && (
            <span className="bg-golf-gold text-white text-[10px] rounded-full px-1.5 py-0.5">
              {activeCount}
            </span>
          )}
          <ChevronDown className={`h-3.5 w-3.5 ml-2 transition-transform ${drawerOpen ? "rotate-180" : ""}`} />
        </button>

        {drawerOpen && (
          <div className="mt-3 p-5 border border-gray-100 bg-white flex flex-col gap-3">
            <select className={selectClass + " w-full"} value={filters.prefecture} onChange={(e) => update("prefecture", e.target.value)}>
              {prefectures.map((p) => (
                <option key={p} value={p === "All Areas" ? "" : p}>{p}</option>
              ))}
            </select>
            <select className={selectClass + " w-full"} value={filters.specialty} onChange={(e) => update("specialty", e.target.value)}>
              {specialties.map((s) => (
                <option key={s} value={s === "All" ? "" : s}>{s}</option>
              ))}
            </select>
            <select
              className={selectClass + " w-full"}
              value={filters.priceMax ?? ""}
              onChange={(e) => update("priceMax", e.target.value ? parseInt(e.target.value) : null)}
            >
              <option value="">Any Price</option>
              <option value="350000">〜¥350,000</option>
              <option value="500000">〜¥500,000</option>
              <option value="800000">〜¥800,000</option>
            </select>
            {activeCount > 0 && (
              <button onClick={clear} className="text-[10px] tracking-widest uppercase text-gray-300 hover:text-gray-500">
                Clear Filters
              </button>
            )}
          </div>
        )}
      </div>
    </>
  );
}
