import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import EnrolForm from "@/components/jamb/EnrolForm";
import JambHero from "@/components/jamb/JambHero";
import Timetable from "@/components/jamb/Timetable";
import { formatPrice, passes } from "@/lib/jamb/schedule";
import { getBreadcrumbJsonLd } from "@/lib/seo/jsonLd";

const title = "JamBridge 2027 | JAMB UTME Timetable & Enrolment";
const description =
  `See the JamBridge 2027 class timetable for Use of English, Maths, Physics, Chemistry and Biology, join three free classes from 4 January, and choose a pass from ${formatPrice(passes[0].price)}.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/jamb",
  },
  openGraph: {
    title,
    description,
    url: "/jamb",
    images: [
      {
        url: "/og-image-mathbridge.png",
        width: 1200,
        height: 630,
        alt: "MathBridge Academy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image-mathbridge.png"],
  },
};

export default function JambPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", item: "/" },
    { name: "JamBridge 2027", item: "/jamb" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <JambHero />
      <Timetable />
      <section id="enrol" className="scroll-mt-[72px] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <h2 className="text-3xl font-extrabold tracking-tight text-gray sm:text-4xl">
            New student? Enrol for the paid classes
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-gray/70">
            Paid classes start on Thursday 7 January. Pay by 6:00 pm to join that day&rsquo;s class.
          </p>
          <aside
            aria-labelledby="renew-heading"
            className="mt-8 flex flex-col items-start justify-between gap-5 rounded-lg bg-emerald-900 p-6 text-white sm:flex-row sm:items-center sm:px-8"
          >
            <div>
              <h3 id="renew-heading" className="text-xl font-bold">
                Already enrolled? Renew your pass
              </h3>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-emerald-50/85 sm:text-base">
                Don&rsquo;t fill in this form again. Renew with the same phone number and your new
                classes are added after your current pass.
              </p>
            </div>
            <Link
              href="/jamb/my-pass"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primaryGold px-6 py-3.5 text-[15px] font-bold text-gray transition hover:-translate-y-0.5 hover:brightness-105"
            >
              Renew my pass
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </aside>
          <EnrolForm />
          <p className="mt-12 text-sm text-gray/65">
            MathBridge Academy is independent. We are not affiliated with or endorsed by JAMB.
          </p>
        </div>
      </section>
    </>
  );
}
