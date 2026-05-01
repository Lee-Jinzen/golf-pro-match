import Link from "next/link";
import type { Seminar } from "@/data/seminars";
import { getCoachForSeminar, daysUntil } from "@/data/seminars";

export default function UpcomingEventsList({ seminars }: { seminars: Seminar[] }) {
  if (seminars.length === 0) return null;

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="page-container max-w-5xl">
        <div className="flex items-end justify-between flex-wrap gap-5 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="h-px w-8 bg-golf-gold" />
              <span className="overline">近日開催</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-golf-green leading-tight">
              近日開催のセミナー
            </h2>
          </div>
          <Link
            href="/seminars"
            className="text-[11px] tracking-widest text-golf-gold-dark border-b border-golf-gold pb-0.5 hover:text-golf-green transition-colors"
          >
            セミナー一覧へ →
          </Link>
        </div>

        <div className="border border-golf-cream-dark">
          {seminars.map((s, i) => {
            const coach = getCoachForSeminar(s);
            const d = daysUntil(s.dateISO);
            return (
              <Link
                key={s.id}
                href={`/seminars/${s.id}`}
                className={`flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 px-5 sm:px-8 py-5 sm:py-6 hover:bg-golf-cream/40 transition-colors ${
                  i > 0 ? "border-t border-golf-cream-dark" : ""
                }`}
              >
                <div className="shrink-0 sm:w-28">
                  <p className="font-serif text-lg sm:text-xl text-golf-green font-bold leading-none">
                    {s.dateISO.split("-")[1]}.{s.dateISO.split("-")[2]}
                  </p>
                  <p className="text-[10px] tracking-widest text-golf-gold-dark mt-1.5">
                    あと{d}日
                  </p>
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-serif text-base sm:text-lg text-golf-green font-bold leading-snug line-clamp-1">
                    {s.title}
                  </p>
                  <p className="text-xs text-gray-500 mt-1.5 line-clamp-1">
                    {s.venue} ／ {coach?.name}
                  </p>
                </div>

                <span className="shrink-0 text-[11px] tracking-widest text-golf-gold-dark">
                  詳細 →
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
