export interface Review {
  id: string;
  coachId: string;
  authorName: string;
  authorTitle: string;
  authorAvatar: string;
  rating: number;
  date: string;
  lessonType: string;
  comment: string;
}

export const reviews: Review[] = [
  {
    id: "r001",
    coachId: "coach-001",
    authorName: "K.T.",
    authorTitle: "上場企業 代表取締役",
    authorAvatar: "https://api.dicebear.com/7.x/initials/svg?seed=KT&backgroundColor=0b2318&textColor=b8923a",
    rating: 5,
    date: "2026-03-18",
    lessonType: "プライベートラウンド — 18ホール",
    comment:
      "山口プロのスイング指導は、世界基準で戦ってきた人ならではの「呼吸」の話が中心で、技術論を超えた深い気付きがあった。18ホールが終わる頃にはアドレスの感覚そのものが変わっていた。次回も必ずお願いしたい。",
  },
  {
    id: "r002",
    coachId: "coach-001",
    authorName: "M.S.",
    authorTitle: "外資系金融 パートナー",
    authorAvatar: "https://api.dicebear.com/7.x/initials/svg?seed=MS&backgroundColor=134d2e&textColor=d4aa58",
    rating: 5,
    date: "2026-02-25",
    lessonType: "スイング集中2日間プログラム",
    comment:
      "2日間で、自分のスイングが何故崩れていたのかが完全に理解できた。米ツアー経験者ならではのコース上での「準備」の濃さに圧倒される。金額以上の価値があったことは言うまでもない。",
  },
];

export function getReviewsByCoachId(coachId: string): Review[] {
  return reviews.filter((r) => r.coachId === coachId);
}
