import Link from "next/link";
import type { Seminar } from "@/data/seminars";
import { getCoachForSeminar, daysUntil } from "@/data/seminars";

export default function MonthlyEventCards({ seminars }: { seminars: Seminar[] }) {
  if (seminars.length === 0) return null;

  return (
    <section className="bg-golf-cream py-20 sm:py-24">
      <div className="page-container max-w-5xl">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-px w-8 bg-golf-gold" />
            <span className="overline">今月／来月の開催</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-golf-green leading-tight">
            月別のハイライト
          </h2>
        </div>

        <div className="space-y-6">
          {seminars.map((s) => {
            const coach = getCoachForSeminar(s);
            const d = daysUntil(s.dateISO);
            return (
              <Link
                key={s.id}
                href={`/seminars/${s.id}`}
                className="group grid grid-cols-1 sm:grid-cols-[280px_1fr] gap-0 bg-white border border-golf-cream-dark hover:border-golf-gold/50 transition-colors overflow-hidden"
              >
                <div className="relative aspect-[4/3] sm:aspect-auto sm:min-h-[220px] overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${s.heroImage}')` }}
                  />
                  <div className="absolute top-4 left-4 bg-golf-ink/85 text-golf-gold-light text-[10px] tracking-widest uppercase font-medium px-3 py-1.5">
                    あと{d}日
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex flex-col">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="overline">#{s.number} ／ {s.tag}</span>
                    <span className="text-[11px] tracking-widest text-gray-400">
                      {s.dateLabel}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-golf-green leading-snug mb-3 group-hover:text-golf-gold-dark transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 mb-5">
                    {s.lead}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-3 border-t border-golf-cream-dark">
                    <span className="text-[11px] tracking-widest text-gray-400">
                      {coach?.name} ／ {s.venue}
                    </span>
                    <span className="text-[11px] tracking-widest text-golf-gold-dark group-hover:text-golf-green transition-colors">
                      詳細 →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
