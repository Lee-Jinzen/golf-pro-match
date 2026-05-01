import Link from "next/link";
import type { Person } from "@/data/persons";
import { getCoachForPerson } from "@/data/persons";

export default function ThePersonFeature({ person }: { person: Person }) {
  const coach = getCoachForPerson(person);
  if (!coach) return null;

  return (
    <section className="bg-golf-green relative overflow-hidden py-24 sm:py-28">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-[0.08]"
        style={{ backgroundImage: `url('${person.backgroundGraphic}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-golf-green via-golf-green/95 to-golf-ink" />

      <div className="relative z-10 page-container max-w-5xl">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="h-px w-10 bg-golf-gold/50" />
            <span className="overline text-golf-gold-light">講師インタビュー</span>
            <span className="h-px w-10 bg-golf-gold/50" />
          </div>
          <p className="font-serif text-xs tracking-widest text-white/40">
            インタビュー #{person.number}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-10 lg:gap-16 items-center">
          {/* Circular photo */}
          <div className="relative w-48 sm:w-56 lg:w-64 aspect-square mx-auto lg:mx-0">
            <div className="absolute inset-0 rounded-full border border-golf-gold/40" />
            <div className="absolute inset-0 rounded-full bg-golf-gold/10 scale-110 blur-xl" />
            <div
              className="absolute inset-3 rounded-full bg-cover bg-center"
              style={{ backgroundImage: `url('${coach.avatarUrl}')` }}
            />
          </div>

          <div className="text-white">
            <p className="text-[11px] tracking-widest text-golf-gold-light mb-3">
              {coach.titleShort}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] mb-6">
              {person.nameJa}
            </h2>

            <p className="text-base sm:text-lg text-white/70 leading-relaxed italic mb-8 font-light">
              「{person.tagline}」
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link href={`/the-person/${person.id}`} className="btn-gold">
                インタビューを読む
              </Link>
              <Link
                href="/the-person"
                className="text-[11px] tracking-widest text-white/60 border-b border-golf-gold/60 pb-0.5 hover:text-golf-gold-light transition-colors"
              >
                インタビュー一覧へ →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
