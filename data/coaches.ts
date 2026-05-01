export interface Lesson {
  id: string;
  name: string;
  description: string;
  duration: number; // minutes
  price: number;
  includes: string[];
}

export interface TimeSlot {
  date: string;
  times: string[];
}

export interface Coach {
  id: string;
  name: string;
  nameEn: string;
  title: string;
  titleShort: string;
  location: string;
  prefecture: string;
  avatarUrl: string;
  coverUrl: string;
  heroPortraitUrl: string;
  heroBgUrl: string;
  rating: number;
  reviewCount: number;
  experience: number; // years as pro
  tourWins: number;
  nextAvailable: string;
  priceFrom: number; // per day
  specialties: string[];
  bio: string;
  career: string[];
  qualifications: string[];
  courses: string[];
  lessons: Lesson[];
  availability: TimeSlot[];
  cancellationPolicy: string;
  featured?: boolean;
}

export const coaches: Coach[] = [
  {
    id: "coach-001",
    name: "山口 すず夏",
    nameEn: "Suzuka Yamaguchi",
    title: "JLPGA ツアープロ / 米ツアー出場経験",
    titleShort: "JLPGA Tour Pro",
    location: "神奈川県",
    prefecture: "神奈川県",
    avatarUrl: "/coaches/yamaguchi-suzuka/avatar.jpg",
    coverUrl: "/coaches/yamaguchi-suzuka/cover.jpg",
    heroPortraitUrl: "/coaches/yamaguchi-suzuka/hero.jpg",
    heroBgUrl: "/coaches/yamaguchi-suzuka/hero-bg.jpg",
    rating: 4.9,
    reviewCount: 8,
    experience: 7,
    tourWins: 2,
    nextAvailable: "5/12",
    priceFrom: 280000,
    specialties: ["スイング構築", "ショートゲーム", "メンタルマネジメント"],
    bio: "父親と兄の影響で7歳から競技を始め、中学時代に中嶋常幸が指導する「ヒルズゴルフ・トミーアカデミー」で指導を受ける。2015年「全米女子オープン」日本地区予選会で2位、日本人史上最年少14歳で本戦出場。18年「オーストラリア女子アマ」で日本人初の優勝。同年に米国女子ツアーの最終予選「Qシリーズ」で36位、19年米ツアーの出場権を獲得。19年に18歳でプロ転向を表明し、宮里藍さん、畑岡奈紗に続く“女子高生プロ”として、同年の米ツアー「ISPSハンダ ヴィックオープン」でデビュー。2024年の国内プロテストに合格した。",
    career: [
      "2015年 全米女子オープン 日本地区予選会 2位（史上最年少14歳で本戦出場）",
      "2018年 オーストラリア女子アマチュア選手権 優勝（日本人初）",
      "2018年 米国女子ツアー Qシリーズ 36位（19年出場権獲得）",
      "2019年 ISPSハンダ ヴィックオープン 米ツアーデビュー",
      "2024年 JLPGA プロテスト合格",
    ],
    qualifications: [
      "日本女子プロゴルフ協会 正会員",
      "ヒルズゴルフ・トミーアカデミー出身（中嶋常幸 指導）",
    ],
    courses: [
      "戸塚カントリー倶楽部（西コース）",
      "相模原ゴルフクラブ（東コース）",
      "横浜カントリークラブ",
    ],
    lessons: [
      {
        id: "l1",
        name: "プライベートラウンド — 18ホール",
        description: "山口プロが全ホールに同行し、リアルタイムで指導。ジュニア時代から世界基準で戦ってきた経験をベースに、スイング構造とコース判断の両面からアプローチします。",
        duration: 540,
        price: 280000,
        includes: ["コースフィー・キャディフィー込み", "動画解析レポート（後日送付）", "ランチ（クラブハウス）"],
      },
      {
        id: "l2",
        name: "スイング集中2日間プログラム",
        description: "1日目：スイング診断＋ショートゲーム集中。2日目：実戦ラウンド。基礎からスコアまで一気通貫で組み直す2日間。",
        duration: 1080,
        price: 520000,
        includes: ["2日分コースフィー込み", "TrackMan弾道計測", "個別カリキュラム", "全食事込み"],
      },
    ],
    availability: [
      { date: "2026-05-12", times: ["07:30"] },
      { date: "2026-05-19", times: ["07:30", "11:00"] },
      { date: "2026-05-26", times: ["07:30"] },
    ],
    cancellationPolicy:
      "30日前まで：全額返金。15〜29日前：50%返金。14日前以内：返金不可。悪天候による中止の場合は全額返金または日程調整。",
    featured: true,
  },
];

export function getCoachById(id: string): Coach | undefined {
  return coaches.find((c) => c.id === id);
}

export function getFeaturedCoaches(): Coach[] {
  return coaches.filter((c) => c.featured);
}
