import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Calendar, CircleDollarSign, MapPin, Users } from "lucide-react";
import { getSeminarById, getCoachForSeminar, daysUntil, seminars } from "@/data/seminars";
import { getPersonByCoach } from "@/data/persons";

export function generateStaticParams() {
  return seminars.map((s) => ({ id: s.id }));
}

export default function SeminarDetailPage({ params }: { params: { id: string } }) {
  const seminar = getSeminarById(params.id);
  if (!seminar) notFound();
  const coach = getCoachForSeminar(seminar);
  if (!coach) notFound();
  const person = getPersonByCoach(coach.id);
  const d = daysUntil(seminar.dateISO);

  return (
    <article className="bg-golf-cream">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative bg-white border-b border-golf-cream-dark">
        <div className="page-container max-w-5xl py-14 sm:py-20">
          <Link
            href="/seminars"
            className="text-[11px] tracking-widest uppercase text-golf-gold-dark hover:text-golf-green transition-colors"
          >
← セミナー一覧へ
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-10 lg:gap-14 items-center mt-10">
            {/* Circular photo */}
            <div className="relative w-44 sm:w-52 lg:w-56 aspect-square mx-auto lg:mx-0">
              <div className="absolute inset-0 rounded-full border border-golf-gold/40" />
              <div
                className="absolute inset-2 rounded-full bg-cover bg-center"
                style={{ backgroundImage: `url('${coach.avatarUrl}')` }}
              />
            </div>

            {/* Title block */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="overline">セミナー #{seminar.number} ／ {seminar.tag}</span>
                <span className="h-px w-8 bg-golf-gold" />
                <span className="text-[11px] tracking-widest uppercase text-gray-400">
                  あと{d}日
                </span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-golf-green leading-[1.1] tracking-tight mb-3">
                {seminar.title}
              </h1>
              <p className="text-sm tracking-wide text-gray-400 italic mb-7">{seminar.subtitle}</p>

              <div className="flex flex-wrap gap-3">
                <div className="inline-flex items-center gap-2 bg-golf-green text-white px-5 py-2.5">
                  <Calendar className="h-3.5 w-3.5 text-golf-gold-light" />
                  <span className="text-xs tracking-widest uppercase">{seminar.dateLabel}</span>
                </div>
                <div className="inline-flex items-center gap-2 bg-golf-gold text-white px-5 py-2.5">
                  <CircleDollarSign className="h-3.5 w-3.5" />
                  <span className="text-xs tracking-widest uppercase">{seminar.priceLabel}</span>
                </div>
                <div className="inline-flex items-center gap-2 border border-golf-cream-dark text-golf-green px-5 py-2.5">
                  <MapPin className="h-3.5 w-3.5 text-golf-gold-dark" />
                  <span className="text-xs tracking-widest uppercase">{seminar.venue}</span>
                </div>
                <div className="inline-flex items-center gap-2 border border-golf-cream-dark text-golf-green px-5 py-2.5">
                  <Users className="h-3.5 w-3.5 text-golf-gold-dark" />
                  <span className="text-xs tracking-widest uppercase">{seminar.capacity}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Lead + primary CTA ───────────────────────────────────── */}
      <section className="bg-white border-b border-golf-cream-dark">
        <div className="page-container max-w-3xl py-14 sm:py-16 text-center">
          <p className="text-base sm:text-lg text-golf-green/80 leading-relaxed font-light mb-10">
            {seminar.lead}
          </p>
          <Link href={`/apply/${seminar.id}`} className="btn-gold inline-flex items-center gap-3">
            申し込み
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ── Content list ─────────────────────────────────────────── */}
      <section className="py-16 sm:py-20">
        <div className="page-container max-w-4xl">
          <div className="flex items-center gap-3 mb-8">
            <span className="h-px w-8 bg-golf-gold" />
            <span className="overline">セミナー内容</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-golf-green mb-10 leading-tight">
            このセミナーで手に入るもの
          </h2>
          <div className="bg-white border border-golf-cream-dark">
            <ul>
              {seminar.contents.map((c, i) => (
                <li
                  key={i}
                  className={`flex gap-5 px-6 sm:px-8 py-5 ${
                    i > 0 ? "border-t border-golf-cream-dark" : ""
                  }`}
                >
                  <span className="font-serif text-sm text-golf-gold-dark shrink-0 w-8">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm sm:text-base text-golf-green/90 leading-relaxed">
                    {c}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Schedule ─────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-white border-y border-golf-cream-dark">
        <div className="page-container max-w-4xl">
          <div className="flex items-center gap-3 mb-8">
            <span className="h-px w-8 bg-golf-gold" />
            <span className="overline">タイムスケジュール</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-golf-green mb-10 leading-tight">
            当日のタイムスケジュール
          </h2>
          <div>
            {seminar.schedule.map((item, i) => (
              <div
                key={i}
                className={`grid grid-cols-[80px_1fr] sm:grid-cols-[120px_1fr] gap-5 sm:gap-8 py-5 ${
                  i > 0 ? "border-t border-golf-cream-dark" : ""
                }`}
              >
                <span className="font-serif text-lg sm:text-xl text-golf-gold-dark font-bold leading-none pt-0.5">
                  {item.time}
                </span>
                <div>
                  <p className="font-serif text-base sm:text-lg text-golf-green font-bold leading-snug">
                    {item.title}
                  </p>
                  {item.description && (
                    <p className="text-sm text-gray-500 mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Profile ──────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20">
        <div className="page-container max-w-4xl">
          <div className="flex items-center justify-center gap-4 mb-10">
            <span className="h-px w-10 bg-golf-gold" />
            <span className="overline">講師プロフィール</span>
            <span className="h-px w-10 bg-golf-gold" />
          </div>

          <div className="bg-white border border-golf-cream-dark p-8 sm:p-10 grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-8 sm:gap-10">
            <div className="relative w-36 sm:w-40 aspect-square mx-auto sm:mx-0">
              <div className="absolute inset-0 rounded-full border border-golf-gold/40" />
              <div
                className="absolute inset-2 rounded-full bg-cover bg-center"
                style={{ backgroundImage: `url('${coach.avatarUrl}')` }}
              />
            </div>
            <div>
              <p className="text-[11px] tracking-widest uppercase text-golf-gold-dark mb-2">
                {coach.titleShort}
              </p>
              <h3 className="font-serif text-2xl font-bold text-golf-green mb-1">
                {coach.name}
              </h3>
              <p className="text-sm text-golf-green/80 leading-relaxed mb-5 mt-3">{coach.bio}</p>
              <ul className="space-y-1.5">
                {coach.career.slice(0, 3).map((c, i) => (
                  <li key={i} className="text-xs text-gray-500 flex gap-2 leading-relaxed">
                    <span className="text-golf-gold-dark">—</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              {person && (
                <Link
                  href={`/the-person/${person.id}`}
                  className="mt-6 inline-block text-[11px] tracking-widest uppercase text-golf-gold-dark border-b border-golf-gold hover:text-golf-green transition-colors pb-0.5"
                >
インタビューを読む →
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────────── */}
      <section className="bg-golf-green py-16 sm:py-20">
        <div className="page-container max-w-3xl text-center">
          <div className="flex items-center justify-center gap-4 mb-5">
            <span className="h-px w-8 bg-golf-gold/50" />
            <span className="overline text-golf-gold-light">お申し込み</span>
            <span className="h-px w-8 bg-golf-gold/50" />
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-4 leading-tight">
            定員 {seminar.capacity.replace("定員 ", "")}。残席はリアルタイムで変動します。
          </h2>
          <p className="text-white/50 text-sm mb-10 leading-relaxed">
            お申し込みは予約フォームより、開催日の14日前までにお願いいたします。
          </p>
          <Link href={`/apply/${seminar.id}`} className="btn-gold inline-flex items-center gap-3">
            申し込み
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </article>
  );
}
