import CoachCard from "./CoachCard";
import { Coach } from "@/data/coaches";

interface CoachGridProps {
  coaches: Coach[];
}

export default function CoachGrid({ coaches }: CoachGridProps) {
  if (coaches.length === 0) {
    return (
      <div className="py-24 text-center">
        <p className="text-gray-300 text-lg font-serif">No professionals found.</p>
        <p className="text-gray-300 text-sm mt-2">Please adjust your filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0.5">
      {coaches.map((coach) => (
        <CoachCard key={coach.id} coach={coach} />
      ))}
    </div>
  );
}
