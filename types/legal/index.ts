import type { ReactNode } from "react";

export interface LegalSection {
  title: string;
  body: ReactNode;
}

export interface LegalDocument {
  /** Anchor id for the document, also used to prefix its section ids */
  id: string;
  title: string;
  /** ISO date (YYYY-MM-DD) */
  lastUpdated: string;
  sections: LegalSection[];
}
