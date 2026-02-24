import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
}

export default function StatCard({ label, value, icon: Icon, trend, trendUp }: StatCardProps) {
  return (
    <div className="bg-white border border-gray-100 rounded shadow-sm p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
          {label}
        </span>
        <div className="h-8 w-8 bg-golf-gold/10 rounded flex items-center justify-center">
          <Icon className="h-4 w-4 text-golf-gold" />
        </div>
      </div>
      <p className="text-2xl font-bold text-golf-green">{value}</p>
      {trend && (
        <p
          className={`text-xs mt-1 ${
            trendUp ? "text-emerald-600" : "text-gray-400"
          }`}
        >
          {trend}
        </p>
      )}
    </div>
  );
}
