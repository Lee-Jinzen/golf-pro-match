import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPersonById, getCoachForPerson, getSeminarsForPerson, persons } from "@/data/persons";
import { getUpcomingSeminars, daysUntil, getCoachForSeminar } from "@/data/seminars";
import FadeInSection from "@/components/the-person/FadeInSection";

export function generateStaticParams() {
  return persons.map((p) => ({ id: p.id }));
}

export default function PersonDetailPage({ params }: { params: { id: string } }) {
  const person = getPersonById(params.id);
  if (!person) notFound();
  const coach = getCoachForPerson(person);
  if (!coach) notFound();

  const mySeminars = getSeminarsForPerson(person);
  const primarySeminar = mySeminars[0];
  const nextSeminar =
    getUpcomingSeminars()
      .find((s) => s.coachId !== coach.id) || getUpcomingSeminars()[0];
  const nextCoach = nextSeminar ? getCoachForSeminar(nextSeminar) : undefined;

  return (
    <article className="bg-golf-ink text-white">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative min-h-[88vh] overflow-hidden bg-golf-ink">
        {/* Background graphic — diagonal stripe */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{ backgroundImage: `url('${person.backgroundGraphic}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-golf-ink via-golf-ink/85 to-golf-green/70" />
          {/* Diagonal stripe element */}
          <div
            aria-hidden
            className="absolute -left-40 top-1/4 h-[200%] w-40 bg-golf-gold/5 -rotate-12"
          />
          <div
            aria-hidden
            className="absolute -left-24 top-1/3 h-[180%] w-2 bg-golf-gold/30 -rotate-12"
          />
        </div>

        <div className="relative z-10 page-container max-w-6xl min-h-[88vh] flex flex-col justify-center py-24">
          <FadeInSection>
            <p className="text-[11px] tracking-widest uppercase text-golf-gold-light mb-3">
              インタビュー #{person.number}
            </p>
          </FadeInSection>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10 items-center">
            <div>
              <FadeInSection delay={120}>
                <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.02] tracking-tight mb-3">
                  {person.nameJa}
                </h1>
              </FadeInSection>
              <FadeInSection delay={320}>
                <p className="text-sm tracking-widest text-golf-gold-light/80 mb-10">
                  {coach.titleShort}
                </p>
              </FadeInSection>
              <FadeInSection delay={420}>
                <p className="text-lg sm:text-xl text-white/70 italic leading-relaxed max-w-2xl mb-10 font-light">
                  「{person.tagline}」
                </p>
              </FadeInSection>

              {primarySeminar && (
                <FadeInSection delay={520}>
                  <Link
                    href={`/seminars/${primarySeminar.id}`}
                    className="inline-flex items-center gap-3 bg-golf-gold hover:bg-golf-gold-dark text-white font-medium tracking-widest uppercase text-xs px-8 py-4 transition-colors"
                  >
                    セミナー — {primarySeminar.dateLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </FadeInSection>
              )}
            </div>

            <FadeInSection delay={300} className="relative hidden lg:block">
              <div className="relative aspect-[3/4] overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url('${person.heroImage}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-golf-ink/60 to-transparent" />
              </div>
              <div className="absolute -bottom-3 -right-3 h-full w-full border border-golf-gold/40 -z-0" />
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* ── Article body ─────────────────────────────────────────── */}
      <section className="bg-golf-cream text-golf-green py-20 sm:py-28">
        <div className="page-container max-w-4xl space-y-20 sm:space-y-24">
          {person.sections.map((section, i) => (
            <FadeInSection key={i} className="scroll-mt-24">
              {section.heading && (
                <div className="mb-6">
                  <span className="overline block mb-3">— 第{String(i + 1).padStart(2, "0")}節 —</span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-golf-green leading-tight">
                    {section.heading}
                  </h2>
                </div>
              )}
              <div
                className={
                  section.image
                    ? `grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center ${
                        section.imageAlign === "left" ? "md:grid-flow-dense" : ""
                      }`
                    : ""
                }
              >
                <div>
                  <p className="text-base sm:text-lg leading-[1.9] text-golf-green/85 font-light">
                    {section.body}
                  </p>
                </div>
                {section.image && (
                  <div
                    className={`relative aspect-[4/3] ${
                      section.imageAlign === "left" ? "md:col-start-1" : "md:col-start-2"
                    }`}
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url('${section.image}')` }}
                    />
                    <div className="absolute -bottom-2 -right-2 h-full w-full border border-golf-gold/30 -z-10" />
                    {section.imageCaption && (
                      <p className="absolute -bottom-6 right-0 text-[10px] tracking-widest uppercase text-gray-400">
                        {section.imageCaption}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </FadeInSection>
          ))}
        </div>
      </section>

      {/* ── Profile ──────────────────────────────────────────────── */}
      <section className="bg-white text-golf-green py-20 sm:py-24 border-y border-golf-cream-dark">
        <div className="page-container max-w-4xl">
          <div className="flex items-center justify-center gap-4 mb-12">
            <span className="h-px w-10 bg-golf-gold" />
            <span className="overline">プロフィール</span>
            <span className="h-px w-10 bg-golf-gold" />
          </div>

          <FadeInSection>
            <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-8 sm:gap-12 items-start">
              <div className="relative w-40 sm:w-48 aspect-square mx-auto sm:mx-0">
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
                <h3 className="font-serif text-3xl font-bold text-golf-green mb-1">
                  {coach.name}
                </h3>
                <p className="text-sm text-golf-green/80 leading-relaxed mb-6 mt-3">{coach.bio}</p>
                <ul className="space-y-1.5">
                  {coach.career.map((c, i) => (
                    <li key={i} className="text-xs text-gray-500 flex gap-2 leading-relaxed">
                      <span className="text-golf-gold-dark">—</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* ── Next event ───────────────────────────────────────────── */}
      {nextSeminar && nextCoach && (
        <section className="bg-golf-cream py-20 sm:py-24">
          <div className="page-container max-w-5xl">
            <div className="flex items-center gap-3 mb-8">
              <span className="h-px w-8 bg-golf-gold" />
              <span className="overline">次回開催</span>
            </div>

            <Link
              href={`/seminars/${nextSeminar.id}`}
              className="group grid grid-cols-1 sm:grid-cols-[280px_1fr] gap-0 bg-white border border-golf-cream-dark hover:border-golf-gold/50 transition-colors overflow-hidden"
            >
              <div className="relative aspect-[4/3] sm:aspect-auto overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('${nextSeminar.heroImage}')` }}
                />
                <div className="absolute top-4 left-4 bg-golf-ink/85 text-golf-gold-light text-[10px] tracking-widest uppercase px-3 py-1.5">
                  あと{daysUntil(nextSeminar.dateISO)}日
                </div>
              </div>
              <div className="p-6 sm:p-8 flex flex-col text-golf-green">
                <div className="flex items-center gap-3 mb-3">
                  <span className="overline">#{nextSeminar.number} / {nextSeminar.tag}</span>
                  <span className="text-[11px] tracking-widest uppercase text-gray-400">
                    {nextSeminar.dateLabel}
                  </span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold leading-snug mb-3 group-hover:text-golf-gold-dark transition-colors">
                  {nextSeminar.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 mb-5">
                  {nextSeminar.lead}
                </p>
                <div className="mt-auto flex items-center justify-between pt-3 border-t border-golf-cream-dark">
                  <span className="text-[11px] tracking-widest text-gray-400">
                    {nextCoach.name} ／ {nextSeminar.venue}
                  </span>
                  <span className="text-[11px] tracking-widest text-golf-gold-dark group-hover:text-golf-green transition-colors">
                    詳細を見る →
                  </span>
                </div>
              </div>
            </Link>

            <div className="mt-10 text-center">
              <Link
                href="/the-person"
                className="text-[11px] tracking-widest uppercase text-golf-gold-dark border-b border-golf-gold pb-0.5 hover:text-golf-green transition-colors"
              >
インタビュー一覧へ →
              </Link>
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
