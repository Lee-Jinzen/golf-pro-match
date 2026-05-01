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
    coachName: "山口 すず夏",
    userId: "user-001",
    lessonName: "プライベートラウンド — 18ホール",
    date: "2026-05-19",
    time: "07:30",
    courseName: "戸塚カントリー倶楽部（西コース）",
    status: "confirmed",
    price: 280000,
    notes: "アプローチ精度を重点的に",
    createdAt: "2026-04-10",
  },
  {
    id: "bk-002",
    coachId: "coach-001",
    coachName: "山口 すず夏",
    userId: "user-001",
    lessonName: "プライベートラウンド — 18ホール",
    date: "2026-02-12",
    time: "07:30",
    courseName: "相模原ゴルフクラブ（東コース）",
    status: "completed",
    price: 280000,
    createdAt: "2026-01-15",
  },
];

export const proBookings: Booking[] = [
  {
    id: "bk-101",
    coachId: "coach-001",
    coachName: "山口 すず夏",
    userId: "user-002",
    lessonName: "プライベートラウンド — 18ホール",
    date: "2026-05-12",
    time: "07:30",
    courseName: "横浜カントリークラブ",
    status: "confirmed",
    price: 280000,
    notes: "企業経営者。ゴルフ歴12年、ハンデ14",
    createdAt: "2026-03-28",
  },
  {
    id: "bk-102",
    coachId: "coach-001",
    coachName: "山口 すず夏",
    userId: "user-003",
    lessonName: "スイング集中2日間プログラム",
    date: "2026-05-19",
    time: "07:30",
    courseName: "戸塚カントリー倶楽部（西コース）",
    status: "confirmed",
    price: 520000,
    createdAt: "2026-03-25",
  },
  {
    id: "bk-103",
    coachId: "coach-001",
    coachName: "山口 すず夏",
    userId: "user-004",
    lessonName: "プライベートラウンド — 18ホール",
    date: "2026-03-05",
    time: "07:30",
    courseName: "相模原ゴルフクラブ（東コース）",
    status: "completed",
    price: 280000,
    createdAt: "2026-01-20",
  },
  {
    id: "bk-104",
    coachId: "coach-001",
    coachName: "山口 すず夏",
    userId: "user-005",
    lessonName: "プライベートラウンド — 18ホール",
    date: "2026-05-26",
    time: "07:30",
    courseName: "横浜カントリークラブ",
    status: "pending",
    price: 280000,
    notes: "ご要望：ウエッジコントロール中心に",
    createdAt: "2026-04-02",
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
