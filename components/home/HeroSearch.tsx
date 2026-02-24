"use client";

import Link from "next/link";

export default function HeroSearch() {

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=1920&q=85')",
        }}
      />
      {/* Dark overlay — richer, like Augusta twilight */}
      <div className="absolute inset-0 bg-golf-ink/75" />
      {/* Subtle green gradient at bottom */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-golf-green/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 text-center text-white px-5 w-full max-w-4xl mx-auto">
        {/* Overline */}
        <div className="flex items-center justify-center gap-4 mb-10">
          <span className="h-px w-10 bg-golf-gold/60" />
          <span className="overline text-golf-gold-light">Private Golf Experience</span>
          <span className="h-px w-10 bg-golf-gold/60" />
        </div>

        {/* Headline */}
        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.1] tracking-tight mb-8">
          伝説と、
          <br />
          <span className="text-golf-gold-light italic">同じフェアウェイ</span>を歩く。
        </h1>

        {/* Subhead */}
        <p className="text-base sm:text-lg text-white/60 max-w-lg mx-auto leading-relaxed mb-14 font-light">
          マスターズ出場者、PGAツアー覇者、賞金王——
          <br className="hidden sm:block" />
          日本が誇る頂点のプロフェッショナルが、あなた一人のために歩く。
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/coaches" className="btn-gold">
            Professionals を見る
          </Link>
          <Link href="/coaches" className="btn-ghost-white">
            セッションを予約する
          </Link>
        </div>
      </div>

      {/* Bottom stats bar */}
      <div className="absolute bottom-0 inset-x-0 border-t border-white/10">
        <div className="page-container">
          <div className="flex divide-x divide-white/10">
            {[
              { value: "6", label: "Elite Professionals" },
              { value: "¥300,000〜", label: "Starting Price / Day" },
              { value: "By Appointment", label: "Exclusive Access" },
            ].map((stat) => (
              <div key={stat.label} className="flex-1 py-5 px-4 text-center">
                <p className="font-serif text-lg text-golf-gold-light font-bold">{stat.value}</p>
                <p className="text-[10px] tracking-widest uppercase text-white/30 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
