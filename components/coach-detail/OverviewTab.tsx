import { CheckCircle2 } from "lucide-react";
import { Coach } from "@/data/coaches";

interface OverviewTabProps {
  coach: Coach;
}

export default function OverviewTab({ coach }: OverviewTabProps) {
  return (
    <div className="space-y-12">
      {/* Bio */}
      <section>
        <div className="flex items-center gap-3 mb-5">
          <span className="gold-rule" />
          <h2 className="overline">Profile</h2>
        </div>
        <p className="text-gray-600 leading-[2] text-base max-w-2xl">{coach.bio}</p>
      </section>

      {/* Career */}
      <section>
        <div className="flex items-center gap-3 mb-5">
          <span className="gold-rule" />
          <h2 className="overline">Career Highlights</h2>
        </div>
        <ul className="space-y-3 max-w-xl">
          {coach.career.map((c, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
              <CheckCircle2 className="h-4 w-4 text-golf-gold mt-0.5 shrink-0" />
              {c}
            </li>
          ))}
        </ul>
      </section>

      {/* Specialties */}
      <section>
        <div className="flex items-center gap-3 mb-5">
          <span className="gold-rule" />
          <h2 className="overline">Focus Areas</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {coach.specialties.map((s) => (
            <span
              key={s}
              className="text-xs tracking-wide border border-golf-gold/30 text-golf-green-mid px-4 py-1.5"
            >
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* Qualifications */}
      <section>
        <div className="flex items-center gap-3 mb-5">
          <span className="gold-rule" />
          <h2 className="overline">Credentials</h2>
        </div>
        <ul className="space-y-2 max-w-xl">
          {coach.qualifications.map((q, i) => (
            <li key={i} className="text-sm text-gray-500 flex items-start gap-2">
              <span className="h-1 w-1 rounded-full bg-golf-gold mt-2 shrink-0" />
              {q}
            </li>
          ))}
        </ul>
      </section>

      {/* Courses */}
      <section>
        <div className="flex items-center gap-3 mb-5">
          <span className="gold-rule" />
          <h2 className="overline">Available Courses</h2>
        </div>
        <ul className="space-y-3">
          {coach.courses.map((c, i) => (
            <li key={i} className="text-sm text-gray-600 flex items-center gap-3">
              <span className="h-px w-5 bg-golf-gold/40 shrink-0" />
              {c}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
