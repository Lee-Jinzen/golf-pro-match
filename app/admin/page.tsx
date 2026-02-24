import Link from "next/link";
import { coaches } from "@/data/coaches";
import { customerBookings, proBookings } from "@/data/bookings";
import StatCard from "@/components/dashboard/StatCard";
import {
  Users,
  Calendar,
  DollarSign,
  Star,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

export default function AdminPage() {
  const allBookings = [...customerBookings, ...proBookings];
  const totalRevenue = allBookings
    .filter((b) => b.status === "completed")
    .reduce((sum, b) => sum + b.price, 0);

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="page-container">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-red-500 uppercase tracking-wider">
              管理者専用
            </span>
            <h1 className="font-serif text-3xl font-bold text-gray-900">
              管理ダッシュボード
            </h1>
          </div>
          <span className="text-xs bg-red-50 border border-red-200 text-red-600 px-3 py-1 rounded">
            Admin Access
          </span>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <StatCard
            label="登録コーチ数"
            value={coaches.length}
            icon={Users}
            trend="全国展開中"
          />
          <StatCard
            label="総予約件数"
            value={allBookings.length}
            icon={Calendar}
            trend="今月 +8件"
            trendUp
          />
          <StatCard
            label="累計売上"
            value={`¥${totalRevenue.toLocaleString()}`}
            icon={DollarSign}
            trend="今月 +¥200,000"
            trendUp
          />
          <StatCard
            label="平均評価"
            value="4.7"
            icon={Star}
            trend="全コーチ平均"
            trendUp
          />
        </div>

        {/* Coach management */}
        <section className="mb-10">
          <h2 className="font-serif text-xl font-bold text-gray-900 mb-4">
            コーチ管理
          </h2>
          <div className="bg-white border border-gray-200 rounded overflow-hidden shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                    コーチ
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase hidden sm:table-cell">
                    エリア
                  </th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                    評価
                  </th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                    料金〜
                  </th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase hidden md:table-cell">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody>
                {coaches.map((coach) => (
                  <tr
                    key={coach.id}
                    className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <img
                          src={coach.avatarUrl}
                          alt={coach.name}
                          className="h-8 w-8 rounded-full"
                        />
                        <div>
                          <p className="font-medium text-gray-900">{coach.name}</p>
                          <p className="text-xs text-gray-400">{coach.title}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-500 hidden sm:table-cell">
                      {coach.prefecture}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="font-semibold text-golf-green">{coach.rating}</span>
                      <span className="text-gray-400 text-xs ml-1">
                        ({coach.reviewCount})
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold">
                      ¥{coach.priceFrom.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right hidden md:table-cell">
                      <Link
                        href={`/coaches/${coach.id}`}
                        className="text-xs text-golf-gold-dark hover:underline mr-3"
                      >
                        詳細
                      </Link>
                      <button className="text-xs text-red-400 hover:underline">
                        停止
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Recent alerts */}
        <section className="mb-10">
          <h2 className="font-serif text-xl font-bold text-gray-900 mb-4">
            システムアラート
          </h2>
          <div className="space-y-3">
            <div className="bg-amber-50 border border-amber-200 rounded p-4 flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-amber-800">
                  承認待ちリクエストが1件あります
                </p>
                <p className="text-xs text-amber-600 mt-0.5">
                  田中誠一コーチへの新規予約リクエスト
                </p>
              </div>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded p-4 flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-emerald-800">
                  システムは正常に稼働しています
                </p>
                <p className="text-xs text-emerald-600 mt-0.5">
                  最終チェック: {new Date().toLocaleDateString("ja-JP")}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Placeholder sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-gray-200 rounded p-6 text-center">
            <p className="text-gray-400 text-sm mb-2">売上グラフ</p>
            <div className="h-32 bg-gray-50 rounded flex items-center justify-center">
              <p className="text-xs text-gray-300">Phase 2 で実装予定</p>
            </div>
          </div>
          <div className="bg-white border border-gray-200 rounded p-6 text-center">
            <p className="text-gray-400 text-sm mb-2">ユーザー増加推移</p>
            <div className="h-32 bg-gray-50 rounded flex items-center justify-center">
              <p className="text-xs text-gray-300">Phase 2 で実装予定</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
