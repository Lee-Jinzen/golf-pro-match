import { Check } from "lucide-react";

interface ApplicationStepIndicatorProps {
  currentStep: number;
}

const steps = [
  { number: 1, label: "参加者情報" },
  { number: 2, label: "確認" },
  { number: 3, label: "決済" },
];

export default function ApplicationStepIndicator({ currentStep }: ApplicationStepIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-0">
      {steps.map((step, i) => {
        const isDone = step.number < currentStep;
        const isActive = step.number === currentStep;

        return (
          <div key={step.number} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`h-9 w-9 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-colors ${
                  isDone
                    ? "bg-golf-green border-golf-green text-white"
                    : isActive
                    ? "bg-white border-golf-gold text-golf-gold"
                    : "bg-white border-gray-200 text-gray-400"
                }`}
              >
                {isDone ? <Check className="h-4 w-4" /> : step.number}
              </div>
              <span
                className={`text-xs mt-1 font-medium whitespace-nowrap ${
                  isActive ? "text-golf-green" : isDone ? "text-golf-green" : "text-gray-400"
                }`}
              >
                {step.label}
              </span>
            </div>

            {i < steps.length - 1 && (
              <div
                className={`h-0.5 w-16 sm:w-24 mx-1 mb-5 transition-colors ${
                  step.number < currentStep ? "bg-golf-green" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
