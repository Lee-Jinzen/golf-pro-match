import { notFound } from "next/navigation";
import { coaches, getCoachById } from "@/data/coaches";
import CoachHero from "@/components/coach-detail/CoachHero";
import DetailTabs from "@/components/coach-detail/DetailTabs";
import MobileCTABar from "@/components/layout/MobileCTABar";

interface Props {
  params: { id: string };
}

export function generateStaticParams() {
  return coaches.map((c) => ({ id: c.id }));
}

export default function CoachDetailPage({ params }: Props) {
  const coach = getCoachById(params.id);
  if (!coach) notFound();

  return (
    <>
      <CoachHero coach={coach} />

      <div className="page-container py-8 pb-28 md:pb-8">
        <DetailTabs coach={coach} />
      </div>

      <MobileCTABar
        coachId={coach.id}
        coachName={coach.name}
        price={coach.priceFrom}
        nextAvailable={coach.nextAvailable}
      />
    </>
  );
}
