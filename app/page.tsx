import HeroSearch from "@/components/home/HeroSearch";
import RecommendedCoaches from "@/components/home/RecommendedCoaches";
import Link from "next/link";
import { Trophy, Shield, Clock, Users } from "lucide-react";

const pillars = [
  {
    icon: Trophy,
    title: "Legends Only",
    description:
      "掲載しているのはJGTO・JLPGA・PGAツアーの実績を持つ選ばれたプロのみ。ハンドピックされた6名が待機しています。",
  },
  {
    icon: Shield,
    title: "完全プライベート",
    description:
      "すべてのセッションは完全マンツーマン。他のゲストと一緒になることは一切ありません。あなただけのコースとプロ。",
  },
  {
    icon: Clock,
    title: "By Appointment",
    description:
      "予約制・完全招待制。プロの希少なプライベート時間を、当プラットフォームが独占的に提供します。",
  },
  {
    icon: Users,
    title: "最高峰のコース",
    description:
      "霞ヶ関・廣野・東京ゴルフ倶楽部・川奈——日本の歴史的名門コースでのラウンドを実現します。",
  },
];

const experiences = [
  {
    number: "01",
    title: "プロフェッショナルを指名",
    description: "6名のレジェンドプロの中から、あなたのゴルフスタイルと目標に合う一人を選ぶ。",
  },
  {
    number: "02",
    title: "日程とコースを調整",
    description: "プロの空きスケジュールから希望日を選択。コース・プログラムを確定する。",
  },
  {
    number: "03",
    title: "その日だけの体験へ",
    description: "当日、あなたとプロだけの世界が始まる。技術だけでなく、人生観が変わるセッション。",
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSearch />

      {/* Four pillars */}
      <section className="bg-white py-24">
        <div className="page-container">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="h-px w-8 bg-golf-gold" />
              <span className="overline">Why Pro Match</span>
              <span className="h-px w-8 bg-golf-gold" />
            </div>
            <h2 className="font-serif text-4xl font-bold text-golf-green">
              普通のレッスンとは、<br className="sm:hidden" />違う理由
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {pillars.map((p, i) => (
              <div key={i} className="flex flex-col items-start">
                <div className="h-10 w-10 border border-golf-gold/30 flex items-center justify-center mb-5">
                  <p.icon className="h-4 w-4 text-golf-gold" />
                </div>
                <h3 className="font-serif text-lg font-bold text-golf-green mb-3">{p.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured professionals */}
      <RecommendedCoaches />

      {/* How it works */}
      <section className="bg-white py-24">
        <div className="page-container max-w-4xl">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="h-px w-8 bg-golf-gold" />
              <span className="overline">The Process</span>
              <span className="h-px w-8 bg-golf-gold" />
            </div>
            <h2 className="font-serif text-4xl font-bold text-golf-green">
              3つのステップ
            </h2>
          </div>

          <div className="space-y-0 divide-y divide-gray-100">
            {experiences.map((exp, i) => (
              <div key={i} className="flex gap-8 py-10 items-start">
                <span className="font-serif text-5xl font-bold text-golf-gold/20 leading-none shrink-0 w-16">
                  {exp.number}
                </span>
                <div>
                  <h3 className="font-serif text-xl font-bold text-golf-green mb-2">
                    {exp.title}
                  </h3>
                  <p className="text-gray-500 leading-relaxed text-sm">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA — dark */}
      <section className="bg-golf-green py-28 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=1200&q=60')" }}
        />
        <div className="relative z-10 page-container text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-px w-8 bg-golf-gold/40" />
            <span className="overline text-golf-gold-light">Limited Availability</span>
            <span className="h-px w-8 bg-golf-gold/40" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight">
            枠は、常に限られている。
          </h2>
          <p className="text-white/50 mb-12 max-w-md mx-auto text-sm leading-relaxed">
            日本最高峰のプロフェッショナルは、年間受け入れ人数を厳格に制限しています。
            今すぐ空き状況をご確認ください。
          </p>
          <Link href="/coaches" className="btn-gold">
            空き枠を確認する
          </Link>
        </div>
      </section>
    </>
  );
}
