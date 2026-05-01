import Link from "next/link";
import { persons, getCoachForPerson } from "@/data/persons";

export const metadata = { title: "The Person | Golf Pro Match" };

export default function PersonsIndex() {
  return (
    <div className="bg-golf-cream min-h-screen">
      <section className="bg-white border-b border-golf-cream-dark py-16 sm:py-20">
        <div className="page-container max-w-5xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-golf-gold" />
            <span className="overline">インタビュー</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-golf-green leading-[1.1]">
            講師たちの言葉
          </h1>
          <p className="text-sm text-gray-500 mt-4 max-w-xl leading-relaxed">
            セミナーを担当するプロフェッショナル一人一人への、事前インタビュー。
            その哲学、思考、そしてあなたへのメッセージ。
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="page-container max-w-5xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {persons.map((p) => {
              const coach = getCoachForPerson(p);
              if (!coach) return null;
              return (
                <Link
                  key={p.id}
                  href={`/the-person/${p.id}`}
                  className="group block bg-white border border-golf-cream-dark hover:border-golf-gold/50 transition-colors overflow-hidden"
                >
                  <div className="relative aspect-[5/4] overflow-hidden bg-golf-ink">
                    <div
                      className="absolute inset-0 bg-cover bg-center opacity-60 transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: `url('${p.heroImage}')` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-golf-ink via-golf-ink/50 to-transparent" />
                    <div className="absolute top-5 left-5 text-[10px] tracking-widest uppercase text-golf-gold-light">
                      #{p.number}
                    </div>
                    <div className="absolute bottom-5 left-5 right-5">
                      <p className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight">
                        {p.nameJa}
                      </p>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-[11px] tracking-widest uppercase text-golf-gold-dark mb-3">
                      {coach.titleShort}
                    </p>
                    <p className="font-serif text-base text-golf-green italic leading-snug mb-4">
                      「{p.tagline}」
                    </p>
                    <span className="text-[11px] tracking-widest text-gray-400 group-hover:text-golf-gold-dark transition-colors">
                      インタビューを読む →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
