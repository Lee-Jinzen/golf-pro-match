"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { customerBookings } from "@/data/bookings";
import BookingCard from "@/components/dashboard/BookingCard";
import StatCard from "@/components/dashboard/StatCard";
import { Calendar, CheckCircle2, Star, Trophy } from "lucide-react";
import { Suspense } from "react";

function AccountContent() {
  const searchParams = useSearchParams();
  const justBooked = searchParams.get("booked") === "1";
  const justApplied = searchParams.get("applied") === "1";

  const confirmed = customerBookings.filter((b) => b.status === "confirmed");
  const completed = customerBookings.filter((b) => b.status === "completed");

  return (
    <div className="section-pale min-h-screen py-8">
      <div className="page-container">
        {/* Success message */}
        {justBooked && (
          <div className="bg-emerald-50 border border-emerald-200 rounded p-4 flex items-center gap-3 mb-6 animate-fade-in">
            <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
            <div>
              <p className="font-semibold text-emerald-700">予約が完了しました！</p>
              <p className="text-sm text-emerald-600">
                コーチからの確認メールをお待ちください（通常24時間以内）。
              </p>
            </div>
          </div>
        )}
        {justApplied && (
          <div className="bg-emerald-50 border border-emerald-200 rounded p-4 flex items-center gap-3 mb-6 animate-fade-in">
            <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
            <div>
              <p className="font-semibold text-emerald-700">セミナーへの応募が完了しました！</p>
              <p className="text-sm text-emerald-600">
                ご登録のメールアドレスに受付完了通知をお送りしました。
              </p>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-serif text-3xl font-bold text-golf-green">マイページ</h1>
            <p className="text-gray-500 text-sm mt-1">田中 一郎さん、ようこそ</p>
          </div>
          <Link href="/coaches">
            <button className="btn-gold px-5 text-sm">新しく予約する</button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard
            label="予約確定"
            value={confirmed.length}
            icon={Calendar}
            trend="今後の予定"
          />
          <StatCard
            label="受講回数"
            value={completed.length}
            icon={CheckCircle2}
            trend="累計完了"
          />
          <StatCard
            label="獲得ポイント"
            value="1,200pt"
            icon={Trophy}
            trend="+200pt 今月"
            trendUp
          />
          <StatCard
            label="平均評価"
            value="4.9"
            icon={Star}
            trend="あなたの評価"
            trendUp
          />
        </div>

        {/* Upcoming bookings */}
        <section className="mb-8">
          <h2 className="font-serif text-xl font-bold text-golf-green mb-4">
            今後の予約
          </h2>
          {confirmed.length === 0 ? (
            <div className="bg-white border border-gray-100 rounded p-8 text-center">
              <p className="text-gray-400 mb-4">予約はありません</p>
              <Link href="/coaches">
                <button className="btn-gold px-6">コーチを探す</button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {confirmed.map((b) => (
                <BookingCard key={b.id} booking={b} />
              ))}
            </div>
          )}
        </section>

        {/* Past bookings */}
        <section>
          <h2 className="font-serif text-xl font-bold text-golf-green mb-4">
            過去の予約
          </h2>
          <div className="space-y-3">
            {customerBookings
              .filter((b) => b.status !== "confirmed")
              .map((b) => (
                <BookingCard key={b.id} booking={b} />
              ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="section-pale min-h-screen" />}>
      <AccountContent />
    </Suspense>
  );
}
