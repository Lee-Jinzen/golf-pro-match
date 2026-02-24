"use client";

import { useState } from "react";
import { notFound } from "next/navigation";
import { getCoachById } from "@/data/coaches";
import BookingStepIndicator from "@/components/booking/BookingStepIndicator";
import StepDate from "@/components/booking/StepDate";
import StepLocation from "@/components/booking/StepLocation";
import StepPayment from "@/components/booking/StepPayment";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

interface Props {
  params: { coachId: string };
}

export default function BookPage({ params }: Props) {
  const coach = getCoachById(params.coachId);
  if (!coach) notFound();

  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedLesson, setSelectedLesson] = useState("");

  return (
    <div className="section-pale min-h-screen py-8">
      <div className="page-container max-w-2xl">
        {/* Back link */}
        <Link
          href={`/coaches/${coach.id}`}
          className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-golf-green mb-6"
        >
          <ChevronLeft className="h-4 w-4" />
          {coach.name}のページに戻る
        </Link>

        {/* Header */}
        <div className="bg-white border border-gray-200 rounded p-5 mb-6 flex items-center gap-4">
          <img
            src={coach.avatarUrl}
            alt={coach.name}
            className="h-14 w-14 rounded-full border-2 border-golf-gold/20"
          />
          <div>
            <p className="text-xs text-gray-400">{coach.title}</p>
            <h1 className="font-serif text-xl font-bold text-golf-green">{coach.name}</h1>
            <p className="text-xs text-gray-500">{coach.location}</p>
          </div>
        </div>

        {/* Step indicator */}
        <div className="mb-8">
          <BookingStepIndicator currentStep={step} />
        </div>

        {/* Step content */}
        <div className="bg-white border border-gray-200 rounded p-6">
          {step === 1 && (
            <StepDate
              coach={coach}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              onDateSelect={setSelectedDate}
              onTimeSelect={setSelectedTime}
              onNext={() => setStep(2)}
            />
          )}
          {step === 2 && (
            <StepLocation
              coach={coach}
              selectedCourse={selectedCourse}
              selectedLesson={selectedLesson}
              onCourseSelect={setSelectedCourse}
              onLessonSelect={setSelectedLesson}
              onNext={() => setStep(3)}
              onBack={() => setStep(1)}
            />
          )}
          {step === 3 && (
            <StepPayment
              coach={coach}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              selectedCourse={selectedCourse}
              selectedLesson={selectedLesson}
              onBack={() => setStep(2)}
            />
          )}
        </div>
      </div>
    </div>
  );
}
