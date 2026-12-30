import type { ReactNode } from "react";
import EduSymbols from "@/components/EduSymbols";

interface LegalHeroProps {
  headline: ReactNode;
  copy: string;
}

export default function LegalHero({ headline, copy }: LegalHeroProps) {
  return (
    <section className="relative overflow-hidden bg-primaryBlue">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[url('/background.png')] bg-cover bg-center opacity-40 mix-blend-screen"
      />
      <EduSymbols variant="dark" />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 py-16 text-center sm:py-20">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-primaryGold/40 bg-primaryGold/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primaryGold">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-primaryGold" />
          JamBridge 2027
        </p>
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
          {headline}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">{copy}</p>
      </div>
    </section>
  );
}
