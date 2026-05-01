import { getCoachById, type Coach } from "./coaches";
import { getSeminarsByCoach, type Seminar } from "./seminars";

export interface PersonSection {
  heading?: string;
  body: string;
  image?: string;
  imageAlign?: "left" | "right";
  imageCaption?: string;
}

export interface Person {
  id: string;
  number: string;
  coachId: string;
  nameEn: string;
  nameJa: string;
  tagline: string;
  heroImage: string;
  backgroundGraphic: string;
  sections: PersonSection[];
}

export const persons: Person[] = [
  {
    id: "person-001",
    number: "01",
    coachId: "coach-001",
    nameEn: "SUZUKA YAMAGUCHI",
    nameJa: "山口 すず夏",
    tagline: "14歳の本戦出場から、世界を見続けてきた。",
    heroImage: "/coaches/yamaguchi-suzuka/cover.jpg",
    backgroundGraphic: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1800&q=70",
    sections: [
      {
        heading: "7歳のグリーンから、世界の予選へ",
        body: "父と兄の影響で、私が初めてクラブを握ったのは7歳のとき。中学では中嶋常幸さんのアカデミーで毎週木曜の夜遅くまでボールを打ち、14歳で全米女子オープンの日本地区予選を2位で抜けて本戦の舞台に立った。子どもだった私が見上げたフェアウェイの広さは、今もそのまま記憶に残っている。",
      },
      {
        body: "18歳で米ツアーに飛び込んだ時、自分が何者でもないことを毎週思い知らされた。だからこそ、世界で戦うために必要な「準備の濃さ」を体で覚えてきた。",
        image: "/coaches/yamaguchi-suzuka/cover.jpg",
        imageAlign: "right",
        imageCaption: "ISPSハンダ ヴィックオープン",
      },
      {
        heading: "スイングは、生き方の縮図",
        body: "私はずっと、スイングを「型」ではなく「呼吸」だと教わってきた。アドレスから振り抜きまでのリズムが整った時、そこで初めて狙った場所にボールが向かう。逆にいえば、スイングの乱れはその日の自分の状態を映している。",
      },
      {
        body: "あなたと一日を過ごす時、私はあなたのスイングを直すというより、あなた自身の呼吸とリズムを一緒に探しに行く。",
        image: "/coaches/yamaguchi-suzuka/section1.jpg",
        imageAlign: "left",
      },
      {
        heading: "プロテスト合格、もう一度の出発",
        body: "2024年、24歳でJLPGAのプロテストに合格した。米ツアーから日本に戻ってきた私は、ここからまた一つずつ積み上げ直す。だから今、伝えられることがある — 一度結果を出すことよりも、ずっと続けるほうが何倍も難しい、ということ。",
      },
    ],
  },
];

export function getPersonById(id: string): Person | undefined {
  return persons.find((p) => p.id === id);
}

export function getPersonByCoach(coachId: string): Person | undefined {
  return persons.find((p) => p.coachId === coachId);
}

export function getCoachForPerson(person: Person): Coach | undefined {
  return getCoachById(person.coachId);
}

export function getSeminarsForPerson(person: Person): Seminar[] {
  return getSeminarsByCoach(person.coachId);
}
