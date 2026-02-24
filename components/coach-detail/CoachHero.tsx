import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Calendar, Award } from "lucide-react";
import { Coach } from "@/data/coaches";

interface CoachHeroProps {
  coach: Coach;
}

export default function CoachHero({ coach }: CoachHeroProps) {
  return (
    <div>
      {/* Full-bleed cover */}
      <div className="relative h-[55vh] min-h-[360px] overflow-hidden">
        <img
          src={coach.coverUrl}
          alt="course"
          className="w-full h-full object-cover object-top grayscale-[15%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-golf-ink/90 via-golf-ink/40 to-transparent" />

        {/* Overlay content */}
        <div className="absolute bottom-0 inset-x-0 page-container pb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="overline text-golf-gold-light mb-2">{coach.titleShort}</p>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white leading-tight mb-1">
              {coach.name}
            </h1>
            <p className="text-white/40 text-sm tracking-widest">{coach.nameEn}</p>

            <div className="flex flex-wrap items-center gap-5 mt-4 text-sm text-white/60">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                {coach.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Award className="h-3.5 w-3.5" />
                通算 {coach.tourWins}勝
              </span>
              <span className="flex items-center gap-1.5">
                <Star className="h-3.5 w-3.5 fill-golf-gold text-golf-gold" />
                <strong className="text-white">{coach.rating}</strong>
                <span className="text-white/30">({coach.reviewCount}件)</span>
              </span>
            </div>
          </div>

          {/* Desktop CTA */}
          <div className="hidden sm:flex flex-col items-end gap-3 shrink-0">
            <div className="text-right">
              <p className="text-[10px] tracking-widest uppercase text-white/30">Starting from</p>
              <p className="font-serif text-3xl font-bold text-white">
                ¥{coach.priceFrom.toLocaleString()}
              </p>
              <p className="text-[10px] text-white/30 tracking-widest mt-0.5">per day · tax included</p>
            </div>
            <p className="flex items-center gap-1.5 text-xs text-golf-gold-light">
              <Calendar className="h-3.5 w-3.5" />
              最短 {coach.nextAvailable} 予約可能
            </p>
            <Link href={`/book/${coach.id}`}>
              <Button className="btn-gold px-10">Reserve a Session</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
