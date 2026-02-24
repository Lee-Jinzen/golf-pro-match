import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Clock, CheckCircle2 } from "lucide-react";
import { Coach } from "@/data/coaches";

interface LessonsTabProps {
  coach: Coach;
}

export default function LessonsTab({ coach }: LessonsTabProps) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <span className="gold-rule" />
        <h2 className="overline">Sessions & Programs</h2>
      </div>

      <div className="space-y-0 divide-y divide-gray-100">
        {coach.lessons.map((lesson, i) => (
          <div key={lesson.id} className="py-10 flex flex-col lg:flex-row gap-8">
            {/* Number */}
            <span className="font-serif text-6xl font-bold text-golf-gold/15 leading-none shrink-0 w-20">
              {String(i + 1).padStart(2, "0")}
            </span>

            {/* Info */}
            <div className="flex-1">
              <h3 className="font-serif text-xl font-bold text-golf-green mb-2">{lesson.name}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-5 max-w-lg">
                {lesson.description}
              </p>

              {/* Includes */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
                {lesson.includes.map((inc, j) => (
                  <li key={j} className="flex items-center gap-2 text-xs text-gray-400">
                    <CheckCircle2 className="h-3 w-3 text-golf-gold shrink-0" />
                    {inc}
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-1 mt-4 text-xs text-gray-300">
                <Clock className="h-3 w-3" />
                所要時間: 約{Math.floor(lesson.duration / 60)}時間
                {lesson.duration % 60 > 0 ? `${lesson.duration % 60}分` : ""}
              </div>
            </div>

            {/* Price + CTA */}
            <div className="lg:text-right shrink-0 lg:min-w-[180px]">
              <p className="text-[10px] tracking-widest uppercase text-gray-300 mb-1">Fee</p>
              <p className="font-serif text-3xl font-bold text-golf-green mb-0.5">
                ¥{(lesson.price / 10000).toFixed(0)}<span className="text-lg">万</span>
              </p>
              <p className="text-[10px] text-gray-300 tracking-widest mb-6">税込み</p>
              <Link href={`/book/${coach.id}?lesson=${lesson.id}`}>
                <Button className="btn-gold">このプランで予約</Button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
