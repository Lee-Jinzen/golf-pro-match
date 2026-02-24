"use client";

import { useState, useMemo } from "react";
import { coaches } from "@/data/coaches";
import CoachGrid from "@/components/coaches/CoachGrid";
import CoachFilters from "@/components/coaches/CoachFilters";

interface FilterState {
  prefecture: string;
  priceMax: number | null;
  specialty: string;
  rating: number | null;
}

export default function CoachesPage() {
  const [filters, setFilters] = useState<FilterState>({
    prefecture: "",
    priceMax: null,
    specialty: "",
    rating: null,
  });

  const filtered = useMemo(() => {
    return coaches.filter((coach) => {
      if (filters.prefecture && coach.prefecture !== filters.prefecture) return false;
      if (filters.priceMax && coach.priceFrom > filters.priceMax) return false;
      if (filters.specialty && !coach.specialties.some((s) => s.includes(filters.specialty)))
        return false;
      if (filters.rating && coach.rating < filters.rating) return false;
      return true;
    });
  }, [filters]);

  return (
    <div className="min-h-screen">
      {/* Page header */}
      <div className="bg-golf-green py-20 text-white">
        <div className="page-container">
          <div className="flex items-center gap-4 mb-4">
            <span className="h-px w-8 bg-golf-gold/50" />
            <span className="overline text-golf-gold-light">Elite Professionals</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold leading-tight">
            プロフェッショナル
          </h1>
          <p className="text-white/40 mt-3 text-sm tracking-wide">
            {filtered.length} professionals available
          </p>
        </div>
      </div>

      <div className="bg-golf-cream">
        <div className="page-container py-8">
          <CoachFilters onFilterChange={setFilters} />
        </div>
      </div>

      <div className="bg-white py-16">
        <div className="page-container">
          <CoachGrid coaches={filtered} />
        </div>
      </div>
    </div>
  );
}
