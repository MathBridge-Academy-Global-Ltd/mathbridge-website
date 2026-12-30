import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NetBackground } from "@/components/backgrounds";
import LegalArticle from "@/components/legal/LegalArticle";
import LegalContents from "@/components/legal/LegalContents";
import LegalHero from "@/components/legal/LegalHero";
import type { LegalDocument } from "@/types/legal";

interface LegalLayoutProps {
  headline: ReactNode;
  copy: string;
  documents: LegalDocument[];
  /** Link to the companion legal page */
  related: { href: string; label: string };
}

export default function LegalLayout({ headline, copy, documents, related }: LegalLayoutProps) {
  return (
    <>
      <LegalHero headline={headline} copy={copy} />
      <div className="relative bg-[#FAFBFF] py-12 sm:py-16">
        <NetBackground />
        <div className="relative mx-auto grid max-w-[1280px] items-start gap-8 px-4 sm:px-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-12">
          <LegalContents documents={documents} />
          <div className="min-w-0 space-y-10">
            {documents.map((document) => (
              <LegalArticle key={document.id} document={document} />
            ))}
            <Link
              href={related.href}
              className="group inline-flex items-center gap-2 rounded-full bg-primaryBlue px-6 py-3 text-[15px] font-semibold text-white shadow-[0_4px_14px_rgba(0,9,175,0.28)] transition-all duration-200 hover:-translate-y-px hover:bg-[#0008d4]"
            >
              {related.label}
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
