import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { NetBackground } from "@/components/backgrounds";
import { WhatsAppIcon } from "@/components/icons";
import WavyText from "@/components/WavyText";
import { siteConfig } from "@/lib/siteConfig";

const slipRows = [
  { label: "Subjects", value: "English, Maths, Physics, Chemistry, Biology" },
  { label: "Time", value: "7:00 to 9:00 pm, Monday to Saturday" },
  { label: "Where", value: "Live on Telegram" },
  { label: "Free classes", value: "4, 5 and 6 January" },
  { label: "Paid classes", value: "7 January to 13 March 2027" },
];

export default function JambHero() {
  return (
    <section className="relative overflow-hidden bg-emerald-900 text-white">
      <NetBackground variant="dark" size={36} />
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-12 px-6 py-14 sm:py-20 lg:grid-cols-[1fr_440px] lg:gap-16">
        <div>
          <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-[3.5rem]">
            See every class before you <WavyText text="enrol" />
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-emerald-50/85 sm:text-lg">
            JamBridge 2027 is ten weeks of live evening classes for JAMB UTME candidates. Check what
            we teach each day, try three classes free, then pick a pass.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#timetable"
              className="inline-flex items-center gap-2 rounded-full bg-primaryGold px-6 py-3.5 text-[15px] font-bold text-gray transition hover:-translate-y-0.5 hover:brightness-105"
            >
              View timetable
              <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a
              href={siteConfig.jambWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 text-[15px] font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              <WhatsAppIcon size={18} />
              Join the free classes
            </a>
          </div>
          <p className="mt-6 text-emerald-50/85">
            Already enrolled?{" "}
            <Link
              href="/jamb/my-pass"
              className="font-bold text-primaryGold underline decoration-primaryGold/50 underline-offset-4 hover:decoration-primaryGold"
            >
              Renew your pass
            </Link>
          </p>
        </div>

        {/* Styled like a printed exam slip */}
        <div className="rounded-lg bg-white p-2 text-gray shadow-2xl shadow-black/30">
          <div className="rounded border-2 border-emerald-800">
            <p className="border-b-2 border-emerald-800 bg-emerald-50 px-5 py-4 text-lg font-extrabold text-emerald-900">
              JamBridge 2027 class slip
            </p>
            <dl className="divide-y divide-dashed divide-emerald-800/25 px-5">
              {slipRows.map(({ label, value }) => (
                <div key={label} className="grid grid-cols-[7rem_1fr] gap-3 py-3.5 text-sm">
                  <dt className="text-gray/65">{label}</dt>
                  <dd className="font-bold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
