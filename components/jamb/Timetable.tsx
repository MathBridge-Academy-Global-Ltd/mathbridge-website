"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCurrentMinute } from "@/hooks/useCurrentMinute";
import {
  classWeeks,
  formatDate,
  formatWeekday,
  isWeekOver,
  subjects,
  type ClassDay,
} from "@/lib/jamb/schedule";

const stepButtonClass =
  "inline-flex items-center gap-1.5 rounded-md bg-emerald-800 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-gray/10 disabled:text-gray/40";

function ClassRow({ day }: { day: ClassDay }) {
  return (
    <li className="grid items-center gap-x-6 gap-y-2 px-5 py-5 sm:grid-cols-[9rem_1fr_auto] sm:px-7">
      <p className="text-sm text-gray/65">
        <span className="font-bold text-gray sm:block">{formatWeekday(day.date)}</span>{" "}
        {formatDate(day.date)}
      </p>
      <div>
        <h3 className="text-lg font-bold text-emerald-900">{subjects[day.subject].name}</h3>
        {day.topic && <p className="mt-0.5 text-sm leading-relaxed text-gray/70">{day.topic}</p>}
      </div>
      {day.isFree && (
        <p className="justify-self-start rounded bg-primaryGold px-2.5 py-1 text-xs font-bold text-gray">
          Free class
        </p>
      )}
    </li>
  );
}

export default function Timetable() {
  const now = useCurrentMinute();
  const [chosenIndex, setChosenIndex] = useState(0);

  // Weeks pass in order, so everything before firstOpenIndex is over. Once all are, the last stays on show.
  const lastIndex = classWeeks.length - 1;
  const passedCount = now === null ? 0 : classWeeks.filter((days) => isWeekOver(days, now)).length;
  const firstOpenIndex = Math.min(passedCount, lastIndex);
  const weekIndex = Math.max(chosenIndex, firstOpenIndex);
  const week = classWeeks[weekIndex];

  return (
    <section id="timetable" className="scroll-mt-[72px] bg-emerald-50/60 py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-gray sm:text-4xl">
            What we teach, week by week
          </h2>
          <p className="mt-3 leading-relaxed text-gray/70">
            One subject every evening, 7:00 to 9:00 pm. Pick a week to see its classes.
          </p>
        </div>

        {/* Laid out like a CBT exam screen: content on the left, number palette on the right */}
        <div className="mt-10 overflow-hidden rounded-lg border border-emerald-900/15 bg-white shadow-[0_8px_40px_-16px_rgba(6,78,59,0.35)]">
          <div className="relative flex flex-wrap items-center justify-between gap-x-6 gap-y-1 bg-emerald-800 px-5 py-6 text-white sm:px-7">
            {/* Same math texture as the footer */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[url('/background.png')] bg-cover bg-center mix-blend-screen brightness-150"
            />
            <p className="relative text-lg font-bold" aria-live="polite">
              Week {weekIndex + 1} of {classWeeks.length}
            </p>
            <p className="relative text-sm text-emerald-50/90">
              {formatDate(week[0].date)} to {formatDate(week[week.length - 1].date)}
            </p>
          </div>

          <div className="grid lg:grid-cols-[1fr_300px]">
            <ol className="order-2 divide-y divide-emerald-900/10 lg:order-1">
              {week.map((day) => (
                <ClassRow key={day.date} day={day} />
              ))}
            </ol>

            <div className="order-1 border-b border-emerald-900/10 bg-emerald-50/50 p-5 lg:order-2 lg:border-b-0 lg:border-l lg:p-6">
              <p id="week-palette" className="text-sm font-bold text-gray">
                Choose a week
              </p>
              <div role="group" aria-labelledby="week-palette" className="mt-3 grid grid-cols-5 gap-2">
                {classWeeks.map((days, index) => {
                  const isPassed = index < passedCount;
                  const isSelected = index === weekIndex;
                  return (
                    <button
                      key={days[0].date}
                      type="button"
                      onClick={() => setChosenIndex(index)}
                      disabled={isPassed}
                      aria-pressed={isSelected}
                      aria-label={`Week ${index + 1}, from ${formatDate(days[0].date)}${isPassed ? ", finished" : ""}`}
                      className={`h-11 rounded-md border text-sm font-bold transition-colors ${
                        isPassed
                          ? "cursor-not-allowed border-gray/10 bg-gray/5 text-gray/45 line-through decoration-2"
                          : isSelected
                            ? "border-emerald-800 bg-emerald-800 text-white"
                            : "border-emerald-900/20 bg-white text-emerald-900 hover:border-emerald-800 hover:bg-emerald-100"
                      }`}
                    >
                      {index + 1}
                    </button>
                  );
                })}
              </div>
              <p className="mt-5 hidden text-sm leading-relaxed text-gray/70 lg:block">
                Saturdays alternate between Use of English and Mathematics, starting with English on
                9 January.
              </p>
            </div>
          </div>

          <div className="flex justify-between gap-3 border-t border-emerald-900/10 bg-emerald-50/50 px-5 py-4 sm:px-7">
            <button
              type="button"
              onClick={() => setChosenIndex(weekIndex - 1)}
              disabled={weekIndex === firstOpenIndex}
              className={stepButtonClass}
            >
              <ChevronLeft size={16} aria-hidden="true" />
              Previous
            </button>
            <button
              type="button"
              onClick={() => setChosenIndex(weekIndex + 1)}
              disabled={weekIndex === lastIndex}
              className={stepButtonClass}
            >
              Next
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
