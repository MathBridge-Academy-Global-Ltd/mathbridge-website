import type { Metadata } from "next";
import WavyText from "@/components/WavyText";
import LegalLayout from "@/components/legal/LegalLayout";
import { privacyPolicy } from "@/lib/legal/privacy";
import { refundPolicy } from "@/lib/legal/refund";
import { getBreadcrumbJsonLd } from "@/lib/seo/jsonLd";

const title = "JamBridge 2027 Privacy & Refund Policy";
const description =
  "How MathBridge Academy handles your personal data in the JamBridge 2027 programme, and when you can get a refund on a class pass.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/policy",
  },
  openGraph: {
    title,
    description,
    url: "/policy",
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

export default function PolicyPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", item: "/" },
    { name: "Privacy & Refund Policy", item: "/policy" },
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
            Privacy &amp; Refund <WavyText text="Policy" />
          </>
        }
        copy="How we handle your personal data, and when you can get a refund on a JamBridge 2027 pass."
        documents={[privacyPolicy, refundPolicy]}
        related={{ href: "/terms", label: "Read our terms of service" }}
      />
    </>
  );
}
