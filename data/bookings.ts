export type BookingStatus = "confirmed" | "pending" | "completed" | "cancelled";

export interface Booking {
  id: string;
  coachId: string;
  coachName: string;
  userId: string;
  lessonName: string;
  date: string;
  time: string;
  courseName: string;
  status: BookingStatus;
  price: number;
  notes?: string;
  createdAt: string;
}

export const customerBookings: Booking[] = [
  {
    id: "bk-001",
    coachId: "coach-001",
    coachName: "石川 遥",
    userId: "user-001",
    lessonName: "プライベートラウンド — 18ホール",
    date: "2024-04-15",
    time: "07:00",
    courseName: "霞ヶ関カンツリー倶楽部（東コース）",
    status: "confirmed",
    price: 380000,
    notes: "バックスイングのオーバースイングを重点的に",
    createdAt: "2024-03-01",
  },
  {
    id: "bk-002",
    coachId: "coach-003",
    coachName: "鈴木 大地",
    userId: "user-001",
    lessonName: "レジェンドラウンド — 18ホール",
    date: "2024-02-10",
    time: "07:00",
    courseName: "廣野ゴルフ倶楽部",
    status: "completed",
    price: 420000,
    createdAt: "2024-01-15",
  },
  {
    id: "bk-003",
    coachId: "coach-005",
    coachName: "佐々木 隆一",
    userId: "user-001",
    lessonName: "エリートプログラム — 2日間",
    date: "2024-03-08",
    time: "07:00",
    courseName: "川奈ホテルゴルフコース（富士コース）",
    status: "cancelled",
    price: 880000,
    createdAt: "2024-02-01",
  },
];

export const proBookings: Booking[] = [
  {
    id: "bk-101",
    coachId: "coach-001",
    coachName: "石川 遥",
    userId: "user-002",
    lessonName: "プライベートラウンド — 18ホール",
    date: "2024-04-08",
    time: "07:00",
    courseName: "東京ゴルフ倶楽部",
    status: "confirmed",
    price: 380000,
    notes: "企業経営者。ゴルフ歴12年、ハンデ14",
    createdAt: "2024-02-28",
  },
  {
    id: "bk-102",
    coachId: "coach-001",
    coachName: "石川 遥",
    userId: "user-003",
    lessonName: "エグゼクティブ2日間プログラム",
    date: "2024-04-15",
    time: "07:00",
    courseName: "霞ヶ関カンツリー倶楽部（東コース）",
    status: "confirmed",
    price: 680000,
    createdAt: "2024-02-25",
  },
  {
    id: "bk-103",
    coachId: "coach-001",
    coachName: "石川 遥",
    userId: "user-004",
    lessonName: "プライベートラウンド — 18ホール",
    date: "2024-03-05",
    time: "07:00",
    courseName: "武蔵カントリー倶楽部（豊岡コース）",
    status: "completed",
    price: 380000,
    createdAt: "2024-01-20",
  },
  {
    id: "bk-104",
    coachId: "coach-001",
    coachName: "石川 遥",
    userId: "user-005",
    lessonName: "プライベートラウンド — 18ホール",
    date: "2024-04-22",
    time: "07:00",
    courseName: "東京ゴルフ倶楽部",
    status: "pending",
    price: 380000,
    notes: "ご要望：ウエッジコントロール中心に",
    createdAt: "2024-03-02",
  },
];

export const statusLabels: Record<BookingStatus, string> = {
  confirmed: "予約確定",
  pending: "確認待ち",
  completed: "完了",
  cancelled: "キャンセル",
};

export const statusColors: Record<BookingStatus, string> = {
  confirmed: "bg-golf-green/10 text-golf-green-mid",
  pending: "bg-amber-50 text-amber-700",
  completed: "bg-stone-100 text-stone-600",
  cancelled: "bg-gray-100 text-gray-400",
};
