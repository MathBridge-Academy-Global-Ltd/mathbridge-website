"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useCurrentMinute } from "@/hooks/useCurrentMinute";
import { formatPrice, isClassOver, passes } from "@/lib/jamb/schedule";

const LAST_FREE_CLASS = "2027-01-06";
const LAST_CLASS = "2027-03-13";

/** Stays under the fixed 72px navbar. Place it outside any overflow-hidden parent, or it will not stick. */
export default function JambStickyBar() {
  const now = useCurrentMinute();
  if (now !== null && isClassOver(LAST_CLASS, now)) return null;

  const freeClassesOver = now !== null && isClassOver(LAST_FREE_CLASS, now);

  return (
    <Link
      href="/jamb"
      className="group sticky top-[72px] z-[900] flex h-10 items-center justify-center gap-3 bg-emerald-900 px-4 text-sm text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primaryGold"
    >
      <span className="truncate font-semibold">
        <span className="hidden sm:inline">Writing JAMB in 2027? </span>
        {freeClassesOver
          ? `Live evening classes, from ${formatPrice(passes[0].price)}`
          : "Free live classes, 4 to 6 January"}
      </span>
      <span className="inline-flex shrink-0 items-center gap-1.5 font-bold text-primaryGold">
        <span className="max-sm:sr-only">See timetable</span>
        <ArrowRight
          size={16}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}
