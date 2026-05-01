import Link from "next/link";
import { getUpcomingSeminars, getCoachForSeminar, daysUntil } from "@/data/seminars";

export const metadata = { title: "Seminars | Golf Pro Match" };

export default function SeminarsIndex() {
  const upcoming = getUpcomingSeminars();

  return (
    <div className="bg-golf-cream min-h-screen">
      <section className="bg-white border-b border-golf-cream-dark py-16 sm:py-20">
        <div className="page-container max-w-5xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-golf-gold" />
            <span className="overline">セミナー</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-golf-green leading-[1.1]">
            全セミナー
          </h1>
          <p className="text-sm text-gray-500 mt-4 max-w-xl leading-relaxed">
            日本最高峰のプロフェッショナルが、一日完結で伝授するプライベートセミナー。
            各回の定員は3〜6名、開催日の14日前に申込を締め切ります。
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="page-container max-w-5xl space-y-6">
          {upcoming.map((s) => {
            const coach = getCoachForSeminar(s);
            const d = daysUntil(s.dateISO);
            return (
              <Link
                key={s.id}
                href={`/seminars/${s.id}`}
                className="group grid grid-cols-1 sm:grid-cols-[280px_1fr] gap-0 bg-white border border-golf-cream-dark hover:border-golf-gold/50 transition-colors overflow-hidden"
              >
                <div className="relative aspect-[4/3] sm:aspect-auto overflow-hidden">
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
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-golf-green leading-snug mb-3 group-hover:text-golf-gold-dark transition-colors">
                    {s.title}
                  </h2>
                  <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 mb-5">
                    {s.lead}
                  </p>
                  <div className="mt-auto flex items-end justify-between gap-4 pt-4 border-t border-golf-cream-dark">
                    <div>
                      <p className="text-[10px] tracking-[0.25em] text-golf-gold-dark mb-1">
                        講師
                      </p>
                      <p className="font-serif text-lg sm:text-xl font-bold text-golf-green leading-tight">
                        {coach?.name}
                      </p>
                      <p className="text-[11px] tracking-widest text-gray-400 mt-1">
                        {s.venue}
                      </p>
                    </div>
                    <span className="text-[11px] tracking-widest text-golf-gold-dark group-hover:text-golf-green transition-colors shrink-0 pb-1">
                      詳細を見る →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
