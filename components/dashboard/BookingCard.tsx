import Link from "next/link";
import { Calendar, MapPin } from "lucide-react";
import { Booking, statusLabels, statusColors } from "@/data/bookings";

interface BookingCardProps {
  booking: Booking;
  showCoach?: boolean;
}

const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return `${d.getMonth() + 1}月${d.getDate()}日（${WEEKDAYS[d.getDay()]}）`;
}

export default function BookingCard({ booking, showCoach = true }: BookingCardProps) {
  return (
    <div className="card-golf p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 space-y-1.5">
          {showCoach && (
            <p className="font-semibold text-gray-800">{booking.coachName}</p>
          )}
          <p className="text-sm text-gray-600">{booking.lessonName}</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {formatDate(booking.date)} {booking.time}〜
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {booking.courseName}
            </span>
          </div>
          {booking.notes && (
            <p className="text-xs text-gray-400 italic">&ldquo;{booking.notes}&rdquo;</p>
          )}
        </div>
        <div className="text-right shrink-0">
          <span
            className={`inline-block text-xs font-medium px-2 py-0.5 rounded ${statusColors[booking.status]}`}
          >
            {statusLabels[booking.status]}
          </span>
          <p className="text-sm font-bold text-golf-green mt-1">
            ¥{booking.price.toLocaleString()}
          </p>
        </div>
      </div>

      {booking.status === "confirmed" && (
        <div className="mt-3 pt-3 border-t border-gray-100 flex gap-2">
          <Link
            href={`/coaches/${booking.coachId}`}
            className="text-xs text-golf-gold-dark hover:underline"
          >
            コーチのページ
          </Link>
          <span className="text-gray-200">|</span>
          <button className="text-xs text-red-400 hover:underline">
            キャンセル
          </button>
        </div>
      )}
    </div>
  );
}
