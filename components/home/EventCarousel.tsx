"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Seminar } from "@/data/seminars";
import type { Coach } from "@/data/coaches";
import { daysUntil } from "@/data/seminars";

interface Slide {
  seminar: Seminar;
  coach: Coach;
}

export default function EventCarousel({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  useEffect(() => {
    if (paused || count < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), 6500);
    return () => clearInterval(t);
  }, [paused, count]);

  if (count === 0) return null;
  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

  return (
    <section
      className="relative min-h-[620px] sm:min-h-[680px] lg:min-h-[740px] overflow-hidden bg-golf-ink"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Upcoming seminars carousel"
    >
      {slides.map((slide, i) => (
        <div
          key={slide.seminar.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
            i === index ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
          }`}
          aria-hidden={i !== index}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${slide.coach.heroBgUrl}')` }}
          />
          <div className="absolute inset-0 bg-golf-ink/70" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-golf-ink to-transparent" />

          <div className="relative z-10 page-container h-full min-h-[620px] sm:min-h-[680px] lg:min-h-[740px] flex items-center">
            <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-10 lg:gap-16 items-center w-full py-20">
              {/* Portrait photo */}
              <div className="relative w-60 sm:w-72 lg:w-[360px] aspect-[3/4] mx-auto lg:mx-0">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url('${slide.coach.heroPortraitUrl}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-golf-ink/30 to-transparent" />
                <div className="absolute -bottom-3 -right-3 h-full w-full border border-golf-gold/40 -z-0" />
              </div>

              {/* Main copy */}
              <div className="text-white max-w-2xl">
                <p className="overline text-golf-gold-light mb-5">
                  {slide.seminar.tag} ／ #{slide.seminar.number}
                </p>

                {/* Date — emphasized */}
                <div className="flex items-end gap-4 mb-7 pb-5 border-b border-golf-gold/30">
                  <p className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-golf-gold-light tracking-tight leading-none">
                    {slide.seminar.dateLabel.split(" ")[0]}
                  </p>
                  <div className="flex flex-col gap-1 pb-1">
                    <span className="text-xs tracking-[0.2em] uppercase text-golf-gold-light font-medium">
                      {slide.seminar.dateLabel.split(" ")[1] ?? ""}
                    </span>
                    <span className="text-[11px] tracking-widest uppercase text-white/60">
                      あと{daysUntil(slide.seminar.dateISO)}日
                    </span>
                  </div>
                </div>

                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight mb-5">
                  {slide.seminar.title}
                </h1>
                <p className="text-sm sm:text-base text-white/60 leading-relaxed mb-8 max-w-xl font-light">
                  {slide.seminar.lead}
                </p>

                <div className="flex items-center gap-4 mb-10">
                  <span className="h-px w-8 bg-golf-gold" />
                  <div>
                    <p className="text-[10px] tracking-[0.25em] text-golf-gold-light/70 mb-1">
                      講師
                    </p>
                    <p className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight leading-none">
                      {slide.coach.name}
                    </p>
                    <p className="text-[11px] tracking-widest text-white/50 mt-1.5">
                      {slide.coach.titleShort}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Link href={`/seminars/${slide.seminar.id}`} className="btn-gold">
                    詳細を見る
                  </Link>
                  <Link
                    href={`/apply/${slide.seminar.id}`}
                    className="text-[11px] tracking-widest text-white/70 border-b border-golf-gold/60 pb-0.5 hover:text-golf-gold-light transition-colors"
                  >
                    申し込み →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Arrows */}
      {count > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="前のイベント"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full border border-white/20 hover:border-golf-gold/70 bg-golf-ink/40 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-golf-gold-light transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            aria-label="次のイベント"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full border border-white/20 hover:border-golf-gold/70 bg-golf-ink/40 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-golf-gold-light transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      {/* Dots */}
      {count > 1 && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`スライド${i + 1}`}
              className={`h-1.5 transition-all duration-300 ${
                i === index ? "w-8 bg-golf-gold" : "w-3 bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
