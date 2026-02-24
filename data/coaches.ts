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
    name: "石川 遥",
    nameEn: "Haruka Ishikawa",
    title: "JGTO ツアープロ / 日本オープン優勝",
    titleShort: "JGTO Tour Pro",
    location: "東京都",
    prefecture: "東京都",
    avatarUrl: "https://api.dicebear.com/7.x/personas/svg?seed=tourpro1&backgroundColor=0b2318&textColor=b8923a",
    coverUrl: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=1200&q=90",
    rating: 5.0,
    reviewCount: 24,
    experience: 18,
    tourWins: 12,
    nextAvailable: "4/8",
    priceFrom: 380000,
    specialties: ["ショット精度", "コースマネジメント", "メンタルマネジメント"],
    bio: "18年間のJGTOツアー生活で12勝を挙げ、日本オープン・日本プロゴルフ選手権を制覇。マスターズには3度出場。現在は選手活動と並行し、ごく少数のゲストに対してのみプライベートセッションを提供している。指導の本質は「自己流を壊し、本物を手に入れること」。",
    career: [
      "JGTO ツアー通算12勝",
      "日本オープンゴルフ選手権 優勝（2018）",
      "日本プロゴルフ選手権 優勝（2020）",
      "マスターズ・トーナメント 出場（2017・2019・2021）",
      "PGA ツアー参戦経験（2016〜2018）",
    ],
    qualifications: [
      "日本プロゴルフ協会 正会員",
      "JGTO シード選手",
      "日本ゴルフ殿堂 候補者（2025）",
    ],
    courses: [
      "霞ヶ関カンツリー倶楽部（東コース）",
      "東京ゴルフ倶楽部",
      "武蔵カントリー倶楽部（豊岡コース）",
    ],
    lessons: [
      {
        id: "l1",
        name: "プライベートラウンド — 18ホール",
        description: "完全貸し切りラウンド。石川プロが全ホールに同行し、リアルタイムで指導。コースマネジメントから弾道調整まで、ツアーの現場知識をそのままお伝えします。",
        duration: 540,
        price: 380000,
        includes: ["コースフィー・キャディフィー込み", "動画解析レポート（後日送付）", "ランチ（クラブハウス）", "サイン入りグッズ"],
      },
      {
        id: "l2",
        name: "エグゼクティブ2日間プログラム",
        description: "1日目：ショット診断＋コース攻略戦略立案。2日目：実戦ラウンド。2日間で根本的なスコア改善を実現するプレミアムプログラム。",
        duration: 1080,
        price: 680000,
        includes: ["2日分コースフィー込み", "宿泊手配サポート", "全日動画撮影", "詳細スイング分析レポート", "食事全て込み"],
      },
    ],
    availability: [
      { date: "2024-04-08", times: ["07:00"] },
      { date: "2024-04-15", times: ["07:00", "11:00"] },
      { date: "2024-04-22", times: ["07:00"] },
    ],
    cancellationPolicy:
      "30日前まで：全額返金。15〜29日前：50%返金。14日前以内：返金不可。悪天候による中止の場合は全額返金または日程調整。",
    featured: true,
  },
  {
    id: "coach-002",
    name: "岡本 雅子",
    nameEn: "Masako Okamoto",
    title: "JLPGA ツアープロ / 全英女子オープン優勝",
    titleShort: "JLPGA Tour Pro",
    location: "神奈川県",
    prefecture: "神奈川県",
    avatarUrl: "https://api.dicebear.com/7.x/personas/svg?seed=tourpro2&backgroundColor=0b2318&textColor=d4aa58",
    coverUrl: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1200&q=90",
    rating: 4.9,
    reviewCount: 18,
    experience: 14,
    tourWins: 9,
    nextAvailable: "4/10",
    priceFrom: 320000,
    specialties: ["スイング構築", "ショートゲーム", "精神力強化"],
    bio: "14年間のJLPGAツアーで9勝。全英女子オープン優勝を筆頭に、国内外で輝かしい実績を残す現役トッププロ。女性ゴルファーのみならず、男性ゲストにも「美しいスイング哲学」を伝える指導スタイルが好評。受け入れはシーズンオフの限定期間のみ。",
    career: [
      "JLPGA ツアー通算9勝",
      "全英女子オープン 優勝（2019）",
      "日本女子オープンゴルフ 優勝（2017・2021）",
      "全米女子オープン トップ10（2020）",
      "LPGA ツアー参戦（2018〜2022）",
    ],
    qualifications: [
      "日本女子プロゴルフ協会 正会員",
      "JLPGA ツアーシード選手",
    ],
    courses: [
      "横浜カントリークラブ",
      "戸塚カントリー倶楽部（西コース）",
      "相模原ゴルフクラブ（東コース）",
    ],
    lessons: [
      {
        id: "l1",
        name: "プライベートラウンド — 18ホール",
        description: "岡本プロが自ら設計したラウンドメニューで、スイングの美しさとスコアの両立を目指します。",
        duration: 540,
        price: 320000,
        includes: ["コースフィー・キャディフィー込み", "スイング動画解析", "ランチ（クラブハウス）"],
      },
      {
        id: "l2",
        name: "スコアメイキング集中2日間",
        description: "ショートゲームと戦略思考に特化した2日間。スコアに直結するスキルを一気に引き上げます。",
        duration: 1080,
        price: 580000,
        includes: ["2日分コースフィー込み", "TrackMan弾道計測", "個別プログラム設計", "全食事込み"],
      },
    ],
    availability: [
      { date: "2024-04-10", times: ["08:00"] },
      { date: "2024-04-17", times: ["07:30"] },
      { date: "2024-04-24", times: ["08:00"] },
    ],
    cancellationPolicy:
      "21日前まで：全額返金。10〜20日前：50%返金。9日前以内：返金不可。",
    featured: true,
  },
  {
    id: "coach-003",
    name: "鈴木 大地",
    nameEn: "Daichi Suzuki",
    title: "元 PGA ツアー選手 / マスターズ出場",
    titleShort: "PGA Tour Veteran",
    location: "大阪府",
    prefecture: "大阪府",
    avatarUrl: "https://api.dicebear.com/7.x/personas/svg?seed=tourpro3&backgroundColor=0b2318&textColor=b8923a",
    coverUrl: "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=1200&q=90",
    rating: 4.9,
    reviewCount: 31,
    experience: 22,
    tourWins: 7,
    nextAvailable: "4/12",
    priceFrom: 420000,
    specialties: ["飛距離・パワーゴルフ", "コース戦略", "競技メンタル"],
    bio: "PGAツアーで7勝を挙げ、マスターズ・全米オープンに出場した唯一の日本人の一人。引退後は世界トップレベルの「本物の技術」を次世代のゴルファーへ伝えることを使命とする。受け入れは年間20名限定。",
    career: [
      "PGA ツアー通算7勝",
      "マスターズ・トーナメント 出場（2008・2010・2013）",
      "全米オープン 出場（2009・2011）",
      "JGTO 賞金王（2004・2005）",
      "日本ゴルフ殿堂 入賞（2022）",
    ],
    qualifications: [
      "日本プロゴルフ協会 正会員（名誉）",
      "TrackMan 認定アナリスト",
      "日本ゴルフ殿堂 表彰者",
    ],
    courses: [
      "廣野ゴルフ倶楽部",
      "鳴尾ゴルフ倶楽部",
      "茨木カンツリー倶楽部（西コース）",
    ],
    lessons: [
      {
        id: "l1",
        name: "レジェンドラウンド — 18ホール",
        description: "PGAツアーの舞台で培った知見を惜しみなく共有。弾道解析・コース攻略・フィジカルまで網羅した最上位セッション。",
        duration: 540,
        price: 420000,
        includes: ["コースフィー・キャディフィー込み", "TrackMan弾道計測", "詳細スイング解析レポート", "食事全日込み"],
      },
      {
        id: "l2",
        name: "マスタープログラム — 3日間",
        description: "3日間かけて技術・戦略・メンタルを体系的に構築。PGAツアーで実際に使用したメソッドを完全移植するエクスクルーシブプログラム。",
        duration: 1620,
        price: 1200000,
        includes: ["3日分コースフィー込み", "高級旅館手配サポート", "TrackMan全日計測", "食事・移動全て込み", "個別カリキュラム設計", "フォローアップ3ヶ月"],
      },
    ],
    availability: [
      { date: "2024-04-12", times: ["07:00"] },
      { date: "2024-04-19", times: ["07:00"] },
      { date: "2024-04-26", times: ["07:00"] },
    ],
    cancellationPolicy:
      "60日前まで：全額返金。30〜59日前：50%返金。29日前以内：返金不可。",
    featured: true,
  },
  {
    id: "coach-004",
    name: "中島 玲奈",
    nameEn: "Reina Nakajima",
    title: "JLPGA 賞金女王 / 全米女子オープン準優勝",
    titleShort: "JLPGA Champion",
    location: "愛知県",
    prefecture: "愛知県",
    avatarUrl: "https://api.dicebear.com/7.x/personas/svg?seed=tourpro4&backgroundColor=0b2318&textColor=d4aa58",
    coverUrl: "https://images.unsplash.com/photo-1624806992066-5ffcf7ca186b?w=1200&q=90",
    rating: 4.8,
    reviewCount: 15,
    experience: 11,
    tourWins: 15,
    nextAvailable: "4/14",
    priceFrom: 350000,
    specialties: ["スコアリング", "100切り→80台", "プレッシャー下のプレー"],
    bio: "現役JLPGA選手にして賞金女王3回。全米女子オープンでは日本人最高位の準優勝を果たした。現在も第一線で戦いながら、「本物のゴルフを広める」という信念のもと極少数のプライベートセッションを提供。エネルギッシュかつ理論的な指導スタイル。",
    career: [
      "JLPGA ツアー通算15勝（現役）",
      "JLPGA 賞金女王（2019・2021・2023）",
      "全米女子オープン 準優勝（2022）",
      "全英女子オープン トップ5（2021）",
    ],
    qualifications: [
      "日本女子プロゴルフ協会 正会員",
      "JLPGA 現役シード選手",
    ],
    courses: [
      "名古屋ゴルフ倶楽部（和合コース）",
      "中部クラシックカントリークラブ",
      "三好カントリー倶楽部（西コース）",
    ],
    lessons: [
      {
        id: "l1",
        name: "チャンピオンラウンド — 18ホール",
        description: "賞金女王の思考回路でコースを攻略。スコアリングに直結する戦略とショットを実戦で習得。",
        duration: 540,
        price: 350000,
        includes: ["コースフィー・キャディフィー込み", "弾道計測", "コース攻略マップ（カスタム）", "食事込み"],
      },
      {
        id: "l2",
        name: "ウィナーズプログラム — 2日間",
        description: "勝者のメンタリティとスキルを2日間で体得するプログラム。タフな場面での決断力が根本から変わります。",
        duration: 1080,
        price: 650000,
        includes: ["2日分コースフィー込み", "TrackMan計測", "個別戦略シート", "食事全日込み", "1ヶ月フォローアップ"],
      },
    ],
    availability: [
      { date: "2024-04-14", times: ["08:00"] },
      { date: "2024-04-21", times: ["08:00"] },
      { date: "2024-04-28", times: ["07:30"] },
    ],
    cancellationPolicy:
      "30日前まで：全額返金。14〜29日前：50%返金。13日前以内：返金不可。",
  },
  {
    id: "coach-005",
    name: "佐々木 隆一",
    nameEn: "Ryuichi Sasaki",
    title: "欧州ツアー賞金王 / ライダーカップ出場",
    titleShort: "European Tour Champion",
    location: "東京都",
    prefecture: "東京都",
    avatarUrl: "https://api.dicebear.com/7.x/personas/svg?seed=tourpro5&backgroundColor=0b2318&textColor=b8923a",
    coverUrl: "https://images.unsplash.com/photo-1632932346756-41fb29e2d3e0?w=1200&q=90",
    rating: 5.0,
    reviewCount: 12,
    experience: 16,
    tourWins: 11,
    nextAvailable: "4/18",
    priceFrom: 480000,
    specialties: ["欧州式コース攻略", "風の読み方", "グリーンリーディング"],
    bio: "欧州ツアーで賞金王を獲得し、ライダーカップにも出場した稀有な経歴を持つ元トッププロ。世界の難コースで培った「風・傾斜・距離」の読み方は他の追随を許さない。現在受け入れ可能なゲストは年間8名のみ。",
    career: [
      "欧州ツアー通算11勝",
      "欧州ツアー賞金王（2013）",
      "ライダーカップ 欧州チーム出場（2014）",
      "全英オープン トップ10（2012・2015）",
      "日本オープン 優勝（2007）",
    ],
    qualifications: [
      "PGE（欧州プロゴルフ協会）正会員",
      "日本プロゴルフ協会 正会員",
    ],
    courses: [
      "川奈ホテルゴルフコース（富士コース）",
      "霞ヶ関カンツリー倶楽部（西コース）",
      "小金井カントリー倶楽部",
    ],
    lessons: [
      {
        id: "l1",
        name: "ワールドクラスラウンド — 18ホール",
        description: "世界基準のコース攻略術を体得。風・傾斜・ピン位置の読み方が根本から変わります。",
        duration: 540,
        price: 480000,
        includes: ["コースフィー・キャディフィー込み", "気象・コンディション分析", "グリーンリーディングレクチャー", "食事全日込み"],
      },
      {
        id: "l2",
        name: "エリートプログラム — 2日間",
        description: "欧州ツアーで実際に使用したコース攻略の全てを伝授。日本のコースでは得られない「世界視点」を体得します。",
        duration: 1080,
        price: 880000,
        includes: ["2日分コースフィー込み", "コース攻略データブック（カスタム製本）", "動画フルパッケージ", "食事・移動込み"],
      },
    ],
    availability: [
      { date: "2024-04-18", times: ["07:00"] },
      { date: "2024-05-02", times: ["07:00"] },
      { date: "2024-05-09", times: ["07:00"] },
    ],
    cancellationPolicy:
      "60日前まで：全額返金。31〜59日前：30%返金。30日前以内：返金不可。",
    featured: true,
  },
  {
    id: "coach-006",
    name: "村田 耕一",
    nameEn: "Koichi Murata",
    title: "JGTO 賞金王 / 日本ゴルフ殿堂",
    titleShort: "JGTO Legend",
    location: "福岡県",
    prefecture: "福岡県",
    avatarUrl: "https://api.dicebear.com/7.x/personas/svg?seed=tourpro6&backgroundColor=0b2318&textColor=d4aa58",
    coverUrl: "https://images.unsplash.com/photo-1588776814546-1ffbb5d4ed05?w=1200&q=90",
    rating: 4.9,
    reviewCount: 9,
    experience: 30,
    tourWins: 28,
    nextAvailable: "4/20",
    priceFrom: 550000,
    specialties: ["ゴルフ哲学", "長期スコア改善", "競技者育成"],
    bio: "30年のプロキャリアで28勝を挙げ、JGTO賞金王に4度輝いた日本ゴルフ界のレジェンド。日本ゴルフ殿堂入り後も「伝えることが義務」と語り、超少数のゲストに人生観も含めた深いゴルフ哲学を伝授する。一度セッションを受けたゲストは全員がリピーターとなる圧倒的な指導力。",
    career: [
      "JGTO ツアー通算28勝",
      "JGTO 賞金王（1993・1996・1999・2002）",
      "日本オープン 優勝（1994・2000）",
      "マスターズ 出場（1995・1997・2001）",
      "日本ゴルフ殿堂 入賞（2015）",
    ],
    qualifications: [
      "日本プロゴルフ協会 名誉会員",
      "日本ゴルフ殿堂 表彰者",
      "日本ゴルフ協会 理事",
    ],
    courses: [
      "福岡雷山カントリー倶楽部",
      "古賀ゴルフ・クラブ",
      "ザ・クイーンズヒルゴルフクラブ",
    ],
    lessons: [
      {
        id: "l1",
        name: "レジェンドセッション — 18ホール",
        description: "28勝の経験から蒸留された「本物のゴルフ哲学」を全18ホールで体感。技術論を超えた、生涯のゴルフ観が変わるセッション。",
        duration: 540,
        price: 550000,
        includes: ["コースフィー・キャディフィー込み", "食事全日込み", "哲学ノート（手書き）", "サイン入り記念品"],
      },
      {
        id: "l2",
        name: "生涯ゴルフプログラム — 3日間",
        description: "技術・戦略・哲学の三位一体。村田耕一が厳選した3日間で、あなたのゴルフを生涯にわたって支える根幹を構築します。",
        duration: 1620,
        price: 1500000,
        includes: ["3日分コースフィー込み", "高級旅館手配・同行", "専属キャディ", "全食事込み", "生涯メンバーシップ（年1回優先予約権）", "記念写真アルバム"],
      },
    ],
    availability: [
      { date: "2024-04-20", times: ["07:00"] },
      { date: "2024-05-11", times: ["07:00"] },
      { date: "2024-05-18", times: ["07:00"] },
    ],
    cancellationPolicy:
      "90日前まで：全額返金。60〜89日前：50%返金。59日前以内：返金不可。",
  },
];

export function getCoachById(id: string): Coach | undefined {
  return coaches.find((c) => c.id === id);
}

export function getFeaturedCoaches(): Coach[] {
  return coaches.filter((c) => c.featured);
}
