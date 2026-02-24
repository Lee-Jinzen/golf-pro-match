import Link from "next/link";
import { getFeaturedCoaches } from "@/data/coaches";
import CoachCard from "@/components/coaches/CoachCard";

export default function RecommendedCoaches() {
  const featured = getFeaturedCoaches();

  return (
    <section className="bg-golf-cream py-24">
      <div className="page-container">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-golf-gold" />
              <span className="overline">Featured Professionals</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-golf-green leading-tight">
              注目の
              <br className="sm:hidden" />
              プロフェッショナル
            </h2>
          </div>
          <Link
            href="/coaches"
            className="text-[11px] tracking-widest uppercase text-golf-gold-dark hover:text-golf-green transition-colors border-b border-golf-gold pb-0.5 whitespace-nowrap self-start sm:self-auto"
          >
            All Professionals →
          </Link>
        </div>

        {/* Coach cards — portrait grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0.5">
          {featured.map((coach) => (
            <CoachCard key={coach.id} coach={coach} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-sm text-golf-green/50 mb-6 tracking-wide">
            全 {featured.length}名のプロフェッショナルが待機中
          </p>
          <Link href="/coaches" className="btn-gold">
            全員のプロフィールを見る
          </Link>
        </div>
      </div>
    </section>
  );
}
