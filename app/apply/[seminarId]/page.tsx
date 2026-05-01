"use client";

import { useState } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { getSeminarById, getCoachForSeminar } from "@/data/seminars";
import ApplicationStepIndicator from "@/components/application/ApplicationStepIndicator";
import StepParticipant, { type ParticipantInfo } from "@/components/application/StepParticipant";
import StepApplyReview from "@/components/application/StepApplyReview";
import StepApplyPayment from "@/components/application/StepApplyPayment";

interface Props {
  params: { seminarId: string };
}

const initialInfo: ParticipantInfo = {
  name: "",
  kana: "",
  email: "",
  phone: "",
  experienceYears: "",
  handicap: "",
  dietary: "",
  notes: "",
};

export default function ApplyPage({ params }: Props) {
  const seminar = getSeminarById(params.seminarId);
  if (!seminar) notFound();
  const coach = getCoachForSeminar(seminar);
  if (!coach) notFound();

  const [step, setStep] = useState(1);
  const [info, setInfo] = useState<ParticipantInfo>(initialInfo);

  return (
    <div className="section-pale min-h-screen py-8">
      <div className="page-container max-w-2xl">
        <Link
          href={`/seminars/${seminar.id}`}
          className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-golf-green mb-6"
        >
          <ChevronLeft className="h-4 w-4" />
          セミナー詳細に戻る
        </Link>

        {/* Seminar header */}
        <div className="bg-white border border-gray-200 rounded p-5 mb-6">
          <p className="text-[11px] tracking-widest text-golf-gold-dark mb-2">
            お申し込み — セミナー #{seminar.number} ／ {seminar.tag}
          </p>
          <h1 className="font-serif text-xl font-bold text-golf-green leading-snug mb-2">
            {seminar.title}
          </h1>
          <p className="text-xs text-gray-500">
            {seminar.dateLabel} · {seminar.venue} · {coach.name}
          </p>
        </div>

        <div className="mb-8">
          <ApplicationStepIndicator currentStep={step} />
        </div>

        <div className="bg-white border border-gray-200 rounded p-6">
          {step === 1 && (
            <StepParticipant
              info={info}
              onChange={setInfo}
              onNext={() => setStep(2)}
            />
          )}
          {step === 2 && (
            <StepApplyReview
              seminar={seminar}
              coach={coach}
              info={info}
              onNext={() => setStep(3)}
              onBack={() => setStep(1)}
            />
          )}
          {step === 3 && (
            <StepApplyPayment seminar={seminar} onBack={() => setStep(2)} />
          )}
        </div>
      </div>
    </div>
  );
}
