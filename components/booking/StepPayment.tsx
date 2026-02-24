"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CreditCard, Lock, CheckCircle2, Calendar, MapPin, User } from "lucide-react";
import { Coach } from "@/data/coaches";

interface StepPaymentProps {
  coach: Coach;
  selectedDate: string;
  selectedTime: string;
  selectedCourse: string;
  selectedLesson: string;
  onBack: () => void;
}

const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return `${d.getMonth() + 1}月${d.getDate()}日（${WEEKDAYS[d.getDay()]}）`;
}

export default function StepPayment({
  coach,
  selectedDate,
  selectedTime,
  selectedCourse,
  selectedLesson,
  onBack,
}: StepPaymentProps) {
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);
  const [notes, setNotes] = useState("");

  const lesson = coach.lessons.find((l) => l.id === selectedLesson);

  const handleConfirm = async () => {
    setIsProcessing(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    router.push("/account?booked=1");
  };

  if (!lesson) return null;

  return (
    <div>
      <h2 className="font-serif text-xl font-bold text-golf-green mb-1">
        Step 3: 確認・決済
      </h2>
      <p className="text-sm text-gray-500 mb-6">内容をご確認の上、予約を確定してください</p>

      {/* Summary card */}
      <div className="bg-golf-pale border border-golf-gold/20 rounded p-5 mb-6 space-y-3">
        <h3 className="font-semibold text-golf-green text-sm uppercase tracking-wide mb-3">
          予約内容
        </h3>

        <div className="flex items-center gap-3 text-sm text-gray-700">
          <User className="h-4 w-4 text-golf-gold shrink-0" />
          <span>{coach.name}（{coach.title}）</span>
        </div>
        <div className="flex items-center gap-3 text-sm text-gray-700">
          <Calendar className="h-4 w-4 text-golf-gold shrink-0" />
          <span>
            {formatDate(selectedDate)} {selectedTime}〜
          </span>
        </div>
        <div className="flex items-center gap-3 text-sm text-gray-700">
          <MapPin className="h-4 w-4 text-golf-gold shrink-0" />
          <span>{selectedCourse}</span>
        </div>
        <div className="flex items-start gap-3 text-sm text-gray-700">
          <CheckCircle2 className="h-4 w-4 text-golf-gold shrink-0 mt-0.5" />
          <div>
            <p className="font-medium">{lesson.name}</p>
            <ul className="mt-1 space-y-0.5">
              {lesson.includes.map((inc, i) => (
                <li key={i} className="text-xs text-gray-400">• {inc}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-golf-gold/20 pt-3 flex justify-between items-center">
          <span className="font-semibold text-gray-700">合計金額</span>
          <span className="font-bold text-xl text-golf-green">
            ¥{lesson.price.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Notes */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          コーチへのメッセージ（任意）
        </label>
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="悩んでいること、特に見てほしいポイントなどをご記入ください"
          className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-golf-gold resize-none"
        />
      </div>

      {/* Payment mock */}
      <div className="border border-gray-200 rounded p-4 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <CreditCard className="h-4 w-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-700">お支払い方法</span>
          <Lock className="h-3 w-3 text-gray-400 ml-auto" />
          <span className="text-xs text-gray-400">SSL 暗号化</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-gray-400 mb-1 block">カード番号</label>
            <input
              type="text"
              placeholder="4242 4242 4242 4242"
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-golf-gold"
              readOnly
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-gray-400 mb-1 block">有効期限</label>
              <input
                type="text"
                placeholder="MM/YY"
                className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-golf-gold"
                readOnly
              />
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">CVV</label>
              <input
                type="text"
                placeholder="123"
                className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-golf-gold"
                readOnly
              />
            </div>
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-2">
          ※ これはデモです。実際の決済は行われません。
        </p>
      </div>

      <div className="flex gap-3 justify-between">
        <button onClick={onBack} className="btn-gold-outline px-8">
          ← 戻る
        </button>
        <button
          onClick={handleConfirm}
          disabled={isProcessing}
          className={`btn-gold px-8 flex items-center gap-2 ${
            isProcessing ? "opacity-70 cursor-wait" : ""
          }`}
        >
          {isProcessing ? (
            <>
              <span className="inline-block h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              処理中...
            </>
          ) : (
            <>
              <Lock className="h-4 w-4" />
              予約を確定する
            </>
          )}
        </button>
      </div>
    </div>
  );
}
