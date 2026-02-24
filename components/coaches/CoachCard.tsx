import Link from "next/link";
import { Star } from "lucide-react";
import { Coach } from "@/data/coaches";
import { cn } from "@/lib/utils";

interface CoachCardProps {
  coach: Coach;
  className?: string;
}

export default function CoachCard({ coach, className }: CoachCardProps) {
  return (
    <Link href={`/coaches/${coach.id}`} className="block group">
      <div className={cn("overflow-hidden animate-fade-in", className)}>
        {/* Portrait image */}
        <div className="relative aspect-[3/4] bg-golf-green overflow-hidden">
          <img
            src={coach.coverUrl}
            alt={coach.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out grayscale-[20%] group-hover:grayscale-0"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-golf-ink/90 via-golf-ink/30 to-transparent" />

          {/* Tour wins badge */}
          <div className="absolute top-4 right-4">
            <div className="bg-golf-gold text-golf-ink text-[10px] font-bold tracking-widest uppercase px-3 py-1">
              {coach.tourWins}勝
            </div>
          </div>

          {/* Bottom info */}
          <div className="absolute bottom-0 inset-x-0 p-5">
            <p className="overline text-golf-gold-light mb-1">{coach.titleShort}</p>
            <h3 className="font-serif text-2xl font-bold text-white leading-tight mb-1">
              {coach.name}
            </h3>
            <p className="text-[10px] tracking-widest uppercase text-white/40 mb-3">
              {coach.nameEn}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Star className="h-3 w-3 fill-golf-gold text-golf-gold" />
                <span className="text-xs font-medium text-white/80">{coach.rating}</span>
                <span className="text-[10px] text-white/30">({coach.reviewCount})</span>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-white/30 tracking-widest uppercase">From</p>
                <p className="text-sm font-serif font-bold text-golf-gold-light">
                  ¥{coach.priceFrom.toLocaleString()}<span className="text-[10px] font-normal text-white/30">/日</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Available badge */}
        <div className="bg-golf-green text-center py-2">
          <span className="text-[10px] tracking-widest uppercase text-golf-gold-light">
            Next Available · {coach.nextAvailable}
          </span>
        </div>
      </div>
    </Link>
  );
}
