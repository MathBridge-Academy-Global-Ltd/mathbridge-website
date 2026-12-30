import { sectionId } from "@/lib/legal/sectionId";
import type { LegalDocument } from "@/types/legal";

const dateFormatter = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" });

export default function LegalArticle({ document }: { document: LegalDocument }) {
  const { id, title, lastUpdated, sections } = document;
  const headingId = `${id}-heading`;

  return (
    <article
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-24 rounded-3xl border border-primaryBlue/10 bg-white p-5 shadow-[0_4px_28px_-8px_rgba(0,9,175,0.08)] sm:p-10"
    >
      <header className="border-b border-primaryBlue/10 pb-6">
        <h2 id={headingId} className="text-2xl font-extrabold tracking-tight text-primaryBlue sm:text-3xl">
          {title}
        </h2>
        <p className="mt-2 text-sm text-gray/60">
          Last updated: <time dateTime={lastUpdated}>{dateFormatter.format(new Date(lastUpdated))}</time>
        </p>
      </header>

      <div className="mt-8 space-y-9">
        {sections.map((section, index) => (
          <section key={section.title} id={sectionId(id, index + 1)} className="scroll-mt-24">
            <h3 className="text-lg font-bold text-gray sm:text-xl">
              {index + 1}. {section.title}
            </h3>
            <div className="mt-3 space-y-4 text-base leading-relaxed text-gray/75 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:marker:text-primaryGold">
              {section.body}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
