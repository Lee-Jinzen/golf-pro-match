import Link from "next/link";
import { Calendar, Clock } from "lucide-react";
import { Coach } from "@/data/coaches";

interface AvailabilityTabProps {
  coach: Coach;
}

const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  const mm = d.getMonth() + 1;
  const dd = d.getDate();
  const wd = WEEKDAYS[d.getDay()];
  return `${mm}月${dd}日（${wd}）`;
}

export default function AvailabilityTab({ coach }: AvailabilityTabProps) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <span className="gold-rule" />
        <h2 className="overline">Available Dates</h2>
      </div>

      <p className="text-sm text-gray-400 mb-8 max-w-md leading-relaxed">
        {coach.name}プロの受け入れ枠は年間限定です。
        ご希望の日程をお選びください。最短 {coach.nextAvailable} より予約可能です。
      </p>

      <div className="space-y-4 max-w-lg">
        {coach.availability.map((slot) => (
          <div
            key={slot.date}
            className="border border-gray-100 p-5 hover:border-golf-gold/40 transition-colors"
          >
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="h-3.5 w-3.5 text-golf-gold" />
              <span className="text-sm font-semibold text-gray-800">{formatDate(slot.date)}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {slot.times.map((t) => (
                <Link
                  key={t}
                  href={`/book/${coach.id}?date=${slot.date}&time=${t}`}
                  className="flex items-center gap-1.5 border border-golf-green/30 text-golf-green-mid text-[11px] tracking-widest uppercase px-4 py-2 hover:bg-golf-green hover:text-white hover:border-golf-green transition-colors"
                >
                  <Clock className="h-3 w-3" />
                  {t}〜
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <Link href={`/book/${coach.id}`}>
          <button className="btn-gold">Reserve a Session</button>
        </Link>
      </div>
    </div>
  );
}
