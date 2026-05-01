"use client";

import { useState } from "react";
import { Calendar, MapPin, Users, User, Mail, Phone, FileText } from "lucide-react";
import type { Seminar } from "@/data/seminars";
import type { Coach } from "@/data/coaches";
import type { ParticipantInfo } from "./StepParticipant";

interface StepApplyReviewProps {
  seminar: Seminar;
  coach: Coach;
  info: ParticipantInfo;
  onNext: () => void;
  onBack: () => void;
}

export default function StepApplyReview({
  seminar,
  coach,
  info,
  onNext,
  onBack,
}: StepApplyReviewProps) {
  const [agreed, setAgreed] = useState(false);

  return (
    <div>
      <h2 className="font-serif text-xl font-bold text-golf-green mb-1">
        ステップ2: 確認
      </h2>
      <p className="text-sm text-gray-500 mb-6">
        セミナーの内容と入力情報をご確認ください
      </p>

      {/* Seminar block */}
      <div className="bg-golf-pale border border-golf-gold/20 rounded p-5 mb-5">
        <p className="text-[11px] tracking-widest text-golf-gold-dark mb-2">
          セミナー #{seminar.number} ／ {seminar.tag}
        </p>
        <h3 className="font-serif text-lg font-bold text-golf-green leading-snug mb-4">
          {seminar.title}
        </h3>
        <div className="space-y-2.5">
          <Row icon={<User className="h-4 w-4" />} text={`${coach.name}（${coach.titleShort}）`} />
          <Row icon={<Calendar className="h-4 w-4" />} text={seminar.dateLabel} />
          <Row icon={<MapPin className="h-4 w-4" />} text={seminar.venue} />
          <Row icon={<Users className="h-4 w-4" />} text={seminar.capacity} />
        </div>
        <div className="border-t border-golf-gold/20 mt-4 pt-3 flex justify-between items-center">
          <span className="font-semibold text-gray-700">参加費</span>
          <span className="font-bold text-xl text-golf-green">{seminar.priceLabel}</span>
        </div>
      </div>

      {/* Participant block */}
      <div className="bg-white border border-gray-200 rounded p-5 mb-5">
        <h4 className="text-sm font-semibold text-golf-green uppercase tracking-wide mb-4">
          参加者情報
        </h4>
        <div className="space-y-2.5">
          <Row icon={<User className="h-4 w-4" />} text={`${info.name}（${info.kana}）`} />
          <Row icon={<Mail className="h-4 w-4" />} text={info.email} />
          <Row icon={<Phone className="h-4 w-4" />} text={info.phone} />
          <Row
            icon={<FileText className="h-4 w-4" />}
            text={`ゴルフ歴 ${info.experienceYears}年${info.handicap ? ` / ハンデ ${info.handicap}` : ""}`}
          />
          {info.dietary && (
            <Row icon={<FileText className="h-4 w-4" />} text={`食事制限: ${info.dietary}`} />
          )}
          {info.notes && (
            <div className="pt-2 border-t border-gray-100 text-sm text-gray-600 leading-relaxed whitespace-pre-line">
              <span className="text-xs text-gray-400 block mb-1">講師への質問・要望</span>
              {info.notes}
            </div>
          )}
        </div>
      </div>

      {/* Cancellation policy */}
      <div className="border border-golf-cream-dark rounded p-5 mb-5 bg-golf-cream/40">
        <p className="text-[11px] tracking-widest text-golf-gold-dark mb-2">
          キャンセルポリシー
        </p>
        <p className="text-sm text-gray-600 leading-relaxed">
          {coach.cancellationPolicy}
        </p>
      </div>

      <label className="flex items-start gap-3 mb-6 cursor-pointer">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="mt-1 h-4 w-4 accent-golf-gold"
        />
        <span className="text-sm text-gray-700 leading-relaxed">
          上記のキャンセルポリシーおよび利用規約に同意します
        </span>
      </label>

      <div className="flex gap-3 justify-between">
        <button onClick={onBack} className="btn-gold-outline px-8">
          ← 戻る
        </button>
        <button
          onClick={onNext}
          disabled={!agreed}
          className={`btn-gold px-8 ${!agreed ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          決済へ進む →
        </button>
      </div>
    </div>
  );
}

function Row({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-3 text-sm text-gray-700">
      <span className="text-golf-gold shrink-0">{icon}</span>
      <span>{text}</span>
    </div>
  );
}
