"use client";

export interface ParticipantInfo {
  name: string;
  kana: string;
  email: string;
  phone: string;
  experienceYears: string;
  handicap: string;
  dietary: string;
  notes: string;
}

interface StepParticipantProps {
  info: ParticipantInfo;
  onChange: (info: ParticipantInfo) => void;
  onNext: () => void;
}

const REQUIRED_KEYS: Array<keyof ParticipantInfo> = ["name", "kana", "email", "phone", "experienceYears"];

export default function StepParticipant({ info, onChange, onNext }: StepParticipantProps) {
  const canProceed = REQUIRED_KEYS.every((k) => info[k].trim().length > 0);

  const update = (key: keyof ParticipantInfo, value: string) => {
    onChange({ ...info, [key]: value });
  };

  return (
    <div>
      <h2 className="font-serif text-xl font-bold text-golf-green mb-1">
        ステップ1: 参加者情報
      </h2>
      <p className="text-sm text-gray-500 mb-6">
        セミナー当日の連絡や受付に必要な情報をご入力ください
      </p>

      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Field label="氏名" required>
            <input
              type="text"
              value={info.name}
              onChange={(e) => update("name", e.target.value)}
              placeholder="山田 太郎"
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-golf-gold"
            />
          </Field>
          <Field label="フリガナ" required>
            <input
              type="text"
              value={info.kana}
              onChange={(e) => update("kana", e.target.value)}
              placeholder="ヤマダ タロウ"
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-golf-gold"
            />
          </Field>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Field label="メールアドレス" required>
            <input
              type="email"
              value={info.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="taro@example.com"
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-golf-gold"
            />
          </Field>
          <Field label="電話番号" required>
            <input
              type="tel"
              value={info.phone}
              onChange={(e) => update("phone", e.target.value)}
              placeholder="090-1234-5678"
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-golf-gold"
            />
          </Field>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Field label="ゴルフ歴（年）" required>
            <input
              type="number"
              min={0}
              value={info.experienceYears}
              onChange={(e) => update("experienceYears", e.target.value)}
              placeholder="例: 5"
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-golf-gold"
            />
          </Field>
          <Field label="ハンディキャップ（任意）">
            <input
              type="text"
              value={info.handicap}
              onChange={(e) => update("handicap", e.target.value)}
              placeholder="例: 18 / 未取得"
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-golf-gold"
            />
          </Field>
        </div>

        <Field label="食事制限・アレルギー（任意）">
          <input
            type="text"
            value={info.dietary}
            onChange={(e) => update("dietary", e.target.value)}
            placeholder="例: 甲殻類アレルギー、ベジタリアン等"
            className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-golf-gold"
          />
        </Field>

        <Field label="講師への質問・要望（任意）">
          <textarea
            rows={4}
            value={info.notes}
            onChange={(e) => update("notes", e.target.value)}
            placeholder="特に教わりたいこと、悩んでいるポイントなどをご記入ください"
            className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-golf-gold resize-none"
          />
        </Field>
      </div>

      <div className="flex justify-end mt-8">
        <button
          onClick={onNext}
          disabled={!canProceed}
          className={`btn-gold px-8 ${!canProceed ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          確認へ進む →
        </button>
      </div>
    </div>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
        {required && <span className="text-golf-gold-dark ml-1">*</span>}
      </label>
      {children}
    </div>
  );
}
