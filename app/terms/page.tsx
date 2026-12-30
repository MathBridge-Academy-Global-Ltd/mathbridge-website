import type { Metadata } from "next";
import WavyText from "@/components/WavyText";
import LegalLayout from "@/components/legal/LegalLayout";
import { termsOfService } from "@/lib/legal/terms";
import { getBreadcrumbJsonLd } from "@/lib/seo/jsonLd";

const title = "JamBridge 2027 Terms of Service";
const description =
  "The terms for JamBridge 2027 JAMB UTME classes by MathBridge Academy: enrolment, class times, passes and prices, payment and your responsibilities.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title,
    description,
    url: "/terms",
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

export default function TermsPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", item: "/" },
    { name: "Terms of Service", item: "/terms" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <LegalLayout
        headline={
          <>
            Terms of <WavyText text="Service" />
          </>
        }
        copy="The terms that apply when you buy a pass or join a JamBridge 2027 class."
        documents={[termsOfService]}
        related={{ href: "/policy", label: "Read our privacy and refund policies" }}
      />
    </>
  );
}
