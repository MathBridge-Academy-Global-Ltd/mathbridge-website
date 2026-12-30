/** Anchor id of a numbered section, e.g. "refund-3" (section numbers start at 1) */
export const sectionId = (documentId: string, sectionNumber: number) =>
  `${documentId}-${sectionNumber}`;
