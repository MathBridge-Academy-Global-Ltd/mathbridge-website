import type { Metadata } from "next";
import { NetBackground } from "@/components/backgrounds";
import PaymentResult from "@/components/jamb/PaymentResult";
import WavyText from "@/components/WavyText";

export const metadata: Metadata = {
  title: "Your JamBridge Payment",
  description: "Check your JamBridge 2027 payment and open your class on Telegram.",
  alternates: {
    canonical: "/jamb/success",
  },
  robots: { index: false, follow: true },
};

export default async function PaymentSuccessPage({ searchParams }: PageProps<"/jamb/success">) {
  const { reference } = await searchParams;

  return (
    <>
      <section className="relative overflow-hidden bg-emerald-900 text-white">
        <NetBackground variant="dark" size={36} />
        <div className="relative mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Your <WavyText text="payment" />
          </h1>
        </div>
      </section>
      <section className="bg-emerald-50/60 py-12 sm:py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <PaymentResult reference={Array.isArray(reference) ? reference[0] : reference} />
        </div>
      </section>
    </>
  );
}
