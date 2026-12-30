import type { Metadata } from "next";
import { NetBackground } from "@/components/backgrounds";
import MyPass from "@/components/jamb/MyPass";
import { EmailLink, PhoneLink } from "@/components/legal/ContactLinks";
import WavyText from "@/components/WavyText";

export const metadata: Metadata = {
  title: "My JamBridge Pass",
  description: "Check your JamBridge 2027 pass and renew it with the phone number you enrolled with.",
  alternates: {
    canonical: "/jamb/my-pass",
  },
  robots: { index: false, follow: true },
};

export default function MyPassPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-emerald-900 text-white">
        <NetBackground variant="dark" size={36} />
        <div className="relative mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Renew your <WavyText text="pass" />
          </h1>
          <p className="mt-5 leading-relaxed text-emerald-50/85 sm:text-lg">
            Enter the phone number you enrolled with to see your pass and add more classes.
          </p>
        </div>
      </section>
      <section className="bg-emerald-50/60 py-12 sm:py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <MyPass />
          <p className="mt-8 text-sm leading-relaxed text-gray/70">
            Changed your number? Contact us on <PhoneLink /> or <EmailLink />.
          </p>
        </div>
      </section>
    </>
  );
}
