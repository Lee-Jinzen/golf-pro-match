"use client";

import { MapPin, CheckCircle2 } from "lucide-react";
import { Coach } from "@/data/coaches";

interface StepLocationProps {
  coach: Coach;
  selectedCourse: string;
  selectedLesson: string;
  onCourseSelect: (course: string) => void;
  onLessonSelect: (lessonId: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function StepLocation({
  coach,
  selectedCourse,
  selectedLesson,
  onCourseSelect,
  onLessonSelect,
  onNext,
  onBack,
}: StepLocationProps) {
  const canProceed = selectedCourse && selectedLesson;

  return (
    <div>
      <h2 className="font-serif text-xl font-bold text-golf-green mb-1">
        Step 2: コース・レッスンを選択
      </h2>
      <p className="text-sm text-gray-500 mb-6">
        ご希望のゴルフコースとレッスンメニューを選んでください
      </p>

      {/* Course selection */}
      <div className="mb-8">
        <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
          <MapPin className="h-4 w-4 text-golf-gold" />
          ゴルフコース
        </h3>
        <div className="space-y-2">
          {coach.courses.map((course) => (
            <button
              key={course}
              onClick={() => onCourseSelect(course)}
              className={`w-full text-left flex items-center gap-3 p-3 border rounded transition-colors ${
                selectedCourse === course
                  ? "border-golf-gold bg-golf-pale text-golf-green"
                  : "border-gray-200 hover:border-gray-300 text-gray-700"
              }`}
            >
              <span
                className={`h-4 w-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  selectedCourse === course ? "border-golf-gold" : "border-gray-300"
                }`}
              >
                {selectedCourse === course && (
                  <span className="h-2 w-2 rounded-full bg-golf-gold" />
                )}
              </span>
              <span className="text-sm">{course}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Lesson selection */}
      <div>
        <h3 className="font-semibold text-gray-700 mb-3">レッスンメニュー</h3>
        <div className="space-y-3">
          {coach.lessons.map((lesson) => (
            <button
              key={lesson.id}
              onClick={() => onLessonSelect(lesson.id)}
              className={`w-full text-left p-4 border rounded transition-colors ${
                selectedLesson === lesson.id
                  ? "border-golf-gold bg-golf-pale"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="flex justify-between items-start gap-3">
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm">{lesson.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{lesson.description}</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {lesson.includes.slice(0, 2).map((inc, i) => (
                      <span
                        key={i}
                        className="flex items-center gap-0.5 text-xs text-gray-400"
                      >
                        <CheckCircle2 className="h-3 w-3 text-golf-gold" />
                        {inc}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-bold text-golf-green">
                    ¥{lesson.price.toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-400">税込</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 flex gap-3 justify-between">
        <button
          onClick={onBack}
          className="btn-gold-outline px-8"
        >
          ← 戻る
        </button>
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
