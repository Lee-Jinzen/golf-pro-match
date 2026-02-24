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
    date: "2024-01-18",
    lessonType: "プライベートラウンド — 18ホール",
    comment:
      "石川プロの言葉は一つ一つが重く、18ホールの間に何度も「なぜ今までこう打てなかったのか」と思い知らされた。技術だけでなく、コース上での判断そのものが変わった。ビジネスの文脈で言えば、意思決定の質が根本から変わる体験だった。",
  },
  {
    id: "r002",
    coachId: "coach-001",
    authorName: "M.S.",
    authorTitle: "外資系金融 パートナー",
    authorAvatar: "https://api.dicebear.com/7.x/initials/svg?seed=MS&backgroundColor=134d2e&textColor=d4aa58",
    rating: 5,
    date: "2023-11-05",
    lessonType: "エグゼクティブ2日間プログラム",
    comment:
      "2日間で10年分の課題が解決した感覚。プロのコースビジョンを間近で体感できる機会は他にない。金額以上の価値があることは言うまでもない。リピートを強く希望したが、枠がないのが残念。",
  },
  {
    id: "r003",
    coachId: "coach-002",
    authorName: "H.W.",
    authorTitle: "医療法人 理事長",
    authorAvatar: "https://api.dicebear.com/7.x/initials/svg?seed=HW&backgroundColor=0b2318&textColor=d4aa58",
    rating: 5,
    date: "2024-02-12",
    lessonType: "プライベートラウンド — 18ホール",
    comment:
      "岡本プロのスイング哲学は芸術的だ。「力を抜くことで力が生まれる」という逆説的な教えが、ラウンド後半に完全に腑に落ちた瞬間を今も鮮明に覚えている。単なるレッスンではなく、ゴルフの本質を問い直す体験だった。",
  },
  {
    id: "r004",
    coachId: "coach-002",
    authorName: "R.N.",
    authorTitle: "建設グループ 会長",
    authorAvatar: "https://api.dicebear.com/7.x/initials/svg?seed=RN&backgroundColor=134d2e&textColor=b8923a",
    rating: 5,
    date: "2023-12-20",
    lessonType: "スコアメイキング集中2日間",
    comment:
      "TrackManのデータを見た瞬間、自分が何十年も間違った方向で努力していたことがわかった。岡本プロはそれを最初の30分で看破し、2日間で完全に組み立て直してくれた。これは奇跡に近い。",
  },
  {
    id: "r005",
    coachId: "coach-003",
    authorName: "Y.F.",
    authorTitle: "総合商社 副社長",
    authorAvatar: "https://api.dicebear.com/7.x/initials/svg?seed=YF&backgroundColor=0b2318&textColor=b8923a",
    rating: 5,
    date: "2024-02-28",
    lessonType: "レジェンドラウンド — 18ホール",
    comment:
      "鈴木大地というプロと一緒にフェアウェイを歩くだけで、ゴルフへの姿勢が変わる。PGAツアーの空気をそのままパッケージにして届けてもらえる感覚だ。このレベルの体験は、世界中探しても他にないと断言できる。",
  },
  {
    id: "r006",
    coachId: "coach-003",
    authorName: "T.I.",
    authorTitle: "ファミリーオフィス 代表",
    authorAvatar: "https://api.dicebear.com/7.x/initials/svg?seed=TI&backgroundColor=134d2e&textColor=d4aa58",
    rating: 5,
    date: "2023-10-15",
    lessonType: "マスタープログラム — 3日間",
    comment:
      "3日間のプログラムを終えた時、ゴルフが「趣味」から「思想」になっていた。鈴木プロの言葉には重力がある。コースでの判断が変わり、仕事でのリスク管理さえ変わった気がする。人生において上位に入る体験だった。",
  },
  {
    id: "r007",
    coachId: "coach-004",
    authorName: "S.K.",
    authorTitle: "IT 企業 創業者",
    authorAvatar: "https://api.dicebear.com/7.x/initials/svg?seed=SK&backgroundColor=0b2318&textColor=d4aa58",
    rating: 5,
    date: "2024-01-30",
    lessonType: "チャンピオンラウンド — 18ホール",
    comment:
      "中島プロのエネルギーと明晰さは他のプロとは次元が違う。賞金女王の「勝つための思考」をそのままコースで伝授してもらえる体験は唯一無二。翌月の競技会でハンデが3下がった。",
  },
  {
    id: "r008",
    coachId: "coach-005",
    authorName: "O.T.",
    authorTitle: "国際弁護士",
    authorAvatar: "https://api.dicebear.com/7.x/initials/svg?seed=OT&backgroundColor=0b2318&textColor=b8923a",
    rating: 5,
    date: "2024-03-05",
    lessonType: "ワールドクラスラウンド — 18ホール",
    comment:
      "欧州ツアーとライダーカップの経験者が目の前でコースを「読む」様子は、言語を超えた学びだ。風の読み方・グリーンの傾斜分析・ピン位置への対応——全てが別次元の精度だった。川奈のコースが舞台だったことも最高だった。",
  },
  {
    id: "r009",
    coachId: "coach-006",
    authorName: "M.H.",
    authorTitle: "不動産グループ 総帥",
    authorAvatar: "https://api.dicebear.com/7.x/initials/svg?seed=MH&backgroundColor=134d2e&textColor=d4aa58",
    rating: 5,
    date: "2024-02-08",
    lessonType: "レジェンドセッション — 18ホール",
    comment:
      "村田プロが18番グリーンで語った一言は、今も毎日思い出す。「ゴルフは人生を映す鏡だ」——この言葉の意味は、ラウンドを通じて体の奥深くに刻まれた。価格など関係ない。これは体験ではなく、財産だ。",
  },
];

export function getReviewsByCoachId(coachId: string): Review[] {
  return reviews.filter((r) => r.coachId === coachId);
}
