import { coaches, getCoachById, type Coach } from "./coaches";

export interface SeminarScheduleItem {
  time: string;
  title: string;
  description?: string;
}

export interface Seminar {
  id: string;
  number: string;
  coachId: string;
  title: string;
  subtitle: string;
  dateISO: string;
  dateLabel: string;
  venue: string;
  priceLabel: string;
  capacity: string;
  lead: string;
  contents: string[];
  schedule: SeminarScheduleItem[];
  heroImage: string;
  tag: string;
  featured?: boolean;
}

export const seminars: Seminar[] = [
  {
    id: "seminar-001",
    number: "01",
    coachId: "coach-001",
    title: "世界で戦うスイング、その呼吸を学ぶ一日",
    subtitle: "A One-Day Seminar by Suzuka Yamaguchi",
    dateISO: "2026-05-22",
    dateLabel: "2026.05.22 FRI",
    venue: "戸塚カントリー倶楽部（西コース）",
    priceLabel: "¥22,000 / 全日",
    capacity: "定員 30名",
    lead: "14歳で全米女子オープン本戦、18歳で米ツアーデビュー、2024年にJLPGAプロテスト合格 — 山口すず夏が自身のキャリアを通じて掴んできた「世界で戦うスイングの呼吸」を、一日完結のプライベートセミナーで伝えます。",
    contents: [
      "スイングを「型」ではなく「呼吸」として捉える構造論",
      "TrackMan計測による弾道診断と即時フィードバック",
      "ショートゲーム — 距離感と着弾イメージの作り方",
      "プレッシャー下でのルーティンと視野の使い方",
      "セミナー後の継続フォロー用・動画解析レポート（3週間以内送付）",
    ],
    schedule: [
      { time: "07:30", title: "集合 / ウェルカムブリーフィング", description: "クラブハウス 特別ラウンジ" },
      { time: "08:00", title: "セッション I — 弾道診断", description: "TrackMan・動画計測による現状の可視化" },
      { time: "10:00", title: "セッション II — スイングの呼吸", description: "リズム・テンポ・力みの再構築" },
      { time: "12:00", title: "ランチ — ダイアログ", description: "米ツアーで学んだ準備の話" },
      { time: "13:30", title: "セッション III — 実戦ラウンド", description: "9〜18ホール同行指導" },
      { time: "17:30", title: "クロージング / Q&A" },
    ],
    heroImage: "/coaches/yamaguchi-suzuka/cover.jpg",
    tag: "Flagship",
    featured: true,
  },
];

export function getSeminarById(id: string): Seminar | undefined {
  return seminars.find((s) => s.id === id);
}

export function getSeminarsByCoach(coachId: string): Seminar[] {
  return seminars.filter((s) => s.coachId === coachId);
}

export function getCoachForSeminar(seminar: Seminar): Coach | undefined {
  return getCoachById(seminar.coachId);
}

export function getUpcomingSeminars(from: Date = new Date()): Seminar[] {
  const fromTime = from.getTime();
  return [...seminars]
    .filter((s) => new Date(s.dateISO).getTime() >= fromTime)
    .sort((a, b) => a.dateISO.localeCompare(b.dateISO));
}

export function getFeaturedSeminars(): Seminar[] {
  return seminars.filter((s) => s.featured);
}

export function daysUntil(dateISO: string, from: Date = new Date()): number {
  const target = new Date(dateISO + "T00:00:00");
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const diffMs = target.getTime() - start.getTime();
  return Math.max(0, Math.round(diffMs / (1000 * 60 * 60 * 24)));
}

export { coaches };
