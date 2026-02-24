import Link from "next/link";
import { Calendar } from "lucide-react";

interface MobileCTABarProps {
  coachId: string;
  coachName: string;
  price: number;
  nextAvailable: string;
}

export default function MobileCTABar({
  coachId,
  coachName,
  price,
  nextAvailable,
}: MobileCTABarProps) {
  return (
    <div className="mobile-cta-bar shadow-[0_-1px_0_rgba(255,255,255,0.05)]">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[10px] tracking-widest uppercase text-white/30 truncate max-w-[160px]">
            {coachName}
          </p>
          <p className="font-serif text-lg font-bold text-white">
            ¥{price.toLocaleString()}
            <span className="text-xs font-normal text-white/30">/日〜</span>
          </p>
          <span className="flex items-center gap-1 text-[10px] tracking-widest uppercase text-golf-gold-light">
            <Calendar className="h-3 w-3" />
            最短 {nextAvailable}
          </span>
        </div>
        <Link href={`/book/${coachId}`} className="shrink-0">
          <button className="btn-gold">Reserve</button>
        </Link>
      </div>
    </div>
  );
}
