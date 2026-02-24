import Link from "next/link";
import { proBookings } from "@/data/bookings";
import BookingCard from "@/components/dashboard/BookingCard";
import StatCard from "@/components/dashboard/StatCard";
import { Calendar, Users, DollarSign, Star, Plus } from "lucide-react";

export default function ProDashboardPage() {
  const confirmed = proBookings.filter((b) => b.status === "confirmed");
  const pending = proBookings.filter((b) => b.status === "pending");
  const completed = proBookings.filter((b) => b.status === "completed");

  const totalRevenue = proBookings
    .filter((b) => b.status === "completed")
    .reduce((sum, b) => sum + b.price, 0);

  return (
    <div className="section-pale min-h-screen py-8">
      <div className="page-container">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-serif text-3xl font-bold text-golf-green">
              コーチダッシュボード
            </h1>
            <p className="text-gray-500 text-sm mt-1">田中 誠一プロ</p>
          </div>
          <Link href="/coaches/coach-001">
            <button className="btn-gold-outline text-sm px-4 py-2">
              プロフィールを見る
            </button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard
            label="確定予約"
            value={confirmed.length}
            icon={Calendar}
            trend="今後の予定"
          />
          <StatCard
            label="承認待ち"
            value={pending.length}
            icon={Users}
            trend="要対応"
          />
          <StatCard
            label="完了レッスン"
            value={completed.length}
            icon={Star}
            trend="今月"
          />
          <StatCard
            label="累計売上"
            value={`¥${totalRevenue.toLocaleString()}`}
            icon={DollarSign}
            trend="今月 +¥48,000"
            trendUp
          />
        </div>

        {/* Pending bookings */}
        {pending.length > 0 && (
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-golf-green mb-4 flex items-center gap-2">
              承認待ちリクエスト
              <span className="text-sm font-normal bg-amber-100 text-amber-700 px-2 py-0.5 rounded">
                {pending.length}件
              </span>
            </h2>
            <div className="space-y-3">
              {pending.map((b) => (
                <div key={b.id} className="card-golf p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="font-semibold text-gray-800">{b.lessonName}</p>
                      <p className="text-sm text-gray-500">
                        {b.date} {b.time}〜 @ {b.courseName}
                      </p>
                      <p className="text-lg font-bold text-golf-green">
                        ¥{b.price.toLocaleString()}
                      </p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <button className="btn-gold text-sm px-4 py-1.5">承認</button>
                      <button className="text-xs text-red-400 hover:underline text-center">
                        お断り
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Confirmed bookings */}
        <section className="mb-8">
          <h2 className="font-serif text-xl font-bold text-golf-green mb-4">
            今後の確定レッスン
          </h2>
          <div className="space-y-3">
            {confirmed.map((b) => (
              <BookingCard key={b.id} booking={b} showCoach={false} />
            ))}
          </div>
        </section>

        {/* Completed */}
        <section>
          <h2 className="font-serif text-xl font-bold text-golf-green mb-4">
            完了済みレッスン
          </h2>
          <div className="space-y-3">
            {completed.map((b) => (
              <BookingCard key={b.id} booking={b} showCoach={false} />
            ))}
          </div>
        </section>

        {/* Availability management CTA */}
        <div className="mt-10 bg-golf-green rounded p-6 text-white text-center">
          <h3 className="font-serif text-xl font-bold mb-2">空き状況を更新する</h3>
          <p className="text-white/70 text-sm mb-4">
            カレンダーに空き枠を追加して、より多くの予約を受け付けましょう。
          </p>
          <button className="btn-gold flex items-center gap-2 mx-auto">
            <Plus className="h-4 w-4" />
            空き枠を追加（Phase 2 予定）
          </button>
        </div>
      </div>
    </div>
  );
}
