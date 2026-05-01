"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CreditCard, Lock } from "lucide-react";
import type { Seminar } from "@/data/seminars";

interface StepApplyPaymentProps {
  seminar: Seminar;
  onBack: () => void;
}

export default function StepApplyPayment({ seminar, onBack }: StepApplyPaymentProps) {
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleConfirm = async () => {
    setIsProcessing(true);
    await new Promise((r) => setTimeout(r, 1500));
    router.push("/account?applied=1");
  };

  return (
    <div>
      <h2 className="font-serif text-xl font-bold text-golf-green mb-1">
        ステップ3: 決済
      </h2>
      <p className="text-sm text-gray-500 mb-6">
        お支払い情報をご入力の上、応募を確定してください
      </p>

      {/* Final amount */}
      <div className="bg-golf-pale border border-golf-gold/20 rounded p-5 mb-6">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-[11px] tracking-widest text-golf-gold-dark mb-1">
              合計金額
            </p>
            <p className="text-sm text-gray-600">{seminar.title}</p>
          </div>
          <span className="font-bold text-2xl text-golf-green">{seminar.priceLabel}</span>
        </div>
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

      <p className="text-xs text-gray-500 mb-6 leading-relaxed bg-golf-cream/40 border border-golf-cream-dark rounded p-3">
        確定後、ご登録のメールアドレスに受付完了通知をお送りします。定員に達した場合のみ、別途キャンセル待ちとして連絡させていただく場合があります。
      </p>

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
              応募を確定する
            </>
          )}
        </button>
      </div>
    </div>
  );
}
