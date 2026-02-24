"use client";

import { Calendar, Clock } from "lucide-react";
import { Coach } from "@/data/coaches";

interface StepDateProps {
  coach: Coach;
  selectedDate: string;
  selectedTime: string;
  onDateSelect: (date: string) => void;
  onTimeSelect: (time: string) => void;
  onNext: () => void;
}

const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  const mm = d.getMonth() + 1;
  const dd = d.getDate();
  const wd = WEEKDAYS[d.getDay()];
  return `${mm}月${dd}日（${wd}）`;
}

export default function StepDate({
  coach,
  selectedDate,
  selectedTime,
  onDateSelect,
  onTimeSelect,
  onNext,
}: StepDateProps) {
  const canProceed = selectedDate && selectedTime;

  return (
    <div>
      <h2 className="font-serif text-xl font-bold text-golf-green mb-1">
        Step 1: 日時を選択
      </h2>
      <p className="text-sm text-gray-500 mb-6">
        ご希望の日程と開始時刻を選んでください
      </p>

      <div className="space-y-4">
        {coach.availability.map((slot) => (
          <div
            key={slot.date}
            className={`border rounded p-4 cursor-pointer transition-colors ${
              selectedDate === slot.date
                ? "border-golf-gold bg-golf-pale"
                : "border-gray-200 hover:border-gray-300"
            }`}
            onClick={() => {
              onDateSelect(slot.date);
              onTimeSelect("");
            }}
          >
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="h-4 w-4 text-golf-gold" />
              <span className="font-semibold text-gray-800">{formatDate(slot.date)}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {slot.times.map((t) => (
                <button
                  key={t}
                  onClick={(e) => {
                    e.stopPropagation();
                    onDateSelect(slot.date);
                    onTimeSelect(t);
                  }}
                  className={`flex items-center gap-1 text-sm px-3 py-1.5 rounded border transition-colors ${
                    selectedDate === slot.date && selectedTime === t
                      ? "bg-golf-green text-white border-golf-green"
                      : "border-gray-300 text-gray-600 hover:border-golf-green hover:text-golf-green"
                  }`}
                >
                  <Clock className="h-3 w-3" />
                  {t}〜
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-end">
        <button
          onClick={onNext}
          disabled={!canProceed}
          className={`btn-gold px-10 ${!canProceed ? "opacity-40 cursor-not-allowed" : ""}`}
        >
          次へ →
        </button>
      </div>
    </div>
  );
}
