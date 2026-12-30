import { sectionId } from "@/lib/legal/sectionId";
import type { LegalDocument } from "@/types/legal";

export default function LegalContents({ documents }: { documents: LegalDocument[] }) {
  return (
    <nav
      aria-label="On this page"
      className={`${documents.length === 1 ? "hidden lg:block " : ""}rounded-3xl border border-primaryBlue/10 bg-white p-6 shadow-[0_4px_28px_-8px_rgba(0,9,175,0.08)] lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7.5rem)] lg:overflow-y-auto`}
    >
      <p className="text-xs font-bold uppercase tracking-widest text-gray/60">On this page</p>
      {documents.map(({ id, title, sections }) => (
        <div key={id} className="mt-4">
          <a href={`#${id}`} className="font-bold text-primaryBlue hover:underline">
            {title}
          </a>
          {/* Section links are desktop-only so mobile readers reach the text sooner */}
          <ol className="mt-2 hidden border-l-2 border-primaryBlue/10 lg:block">
            {sections.map((section, index) => (
              <li key={section.title}>
                <a
                  href={`#${sectionId(id, index + 1)}`}
                  className="-ml-0.5 block border-l-2 border-transparent py-1 pl-4 text-sm text-gray/70 transition-colors hover:border-primaryGold hover:text-primaryBlue"
                >
                  {index + 1}. {section.title}
                </a>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </nav>
  );
}
