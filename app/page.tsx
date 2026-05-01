import EventCarousel from "@/components/home/EventCarousel";
import UpcomingEventsList from "@/components/home/UpcomingEventsList";
import MonthlyEventCards from "@/components/home/MonthlyEventCards";
import ThePersonFeature from "@/components/home/ThePersonFeature";
import { getUpcomingSeminars, getCoachForSeminar } from "@/data/seminars";
import { persons, getPersonByCoach } from "@/data/persons";
import Link from "next/link";

export default function HomePage() {
  const upcoming = getUpcomingSeminars();
  const carouselSlides = upcoming
    .slice(0, 5)
    .map((seminar) => ({ seminar, coach: getCoachForSeminar(seminar)! }))
    .filter((s) => Boolean(s.coach));

  const listEvents = upcoming.slice(0, 5);
  const monthlyCards = upcoming.slice(0, 2);

  const firstCoach = carouselSlides[0]?.coach;
  const featuredPerson =
    (firstCoach && getPersonByCoach(firstCoach.id)) || persons[0];

  return (
    <>
      <EventCarousel slides={carouselSlides} />
      <UpcomingEventsList seminars={listEvents} />
      <MonthlyEventCards seminars={monthlyCards} />
      {featuredPerson && <ThePersonFeature person={featuredPerson} />}

      {/* Final CTA */}
      <section className="bg-golf-ink py-20 sm:py-24">
        <div className="page-container text-center">
          <div className="flex items-center justify-center gap-4 mb-5">
            <span className="h-px w-8 bg-golf-gold/40" />
            <span className="overline text-golf-gold-light">少人数制</span>
            <span className="h-px w-8 bg-golf-gold/40" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
            各セミナーの定員は、3〜6名。
          </h2>
          <p className="text-white/50 text-sm max-w-md mx-auto mb-10 leading-relaxed">
            トッププロが直接指導するプライベートセミナー。お申し込みは、開催日の14日前に締め切ります。
          </p>
          <Link href="/seminars" className="btn-gold">
            全セミナーを見る
          </Link>
        </div>
      </section>
    </>
  );
}
