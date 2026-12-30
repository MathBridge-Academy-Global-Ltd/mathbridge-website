import type { FindPassData } from "@/lib/jamb/enrolSchema";
import { getPassClasses, passes, type PassId } from "@/lib/jamb/schedule";

export interface PassOffer {
  passType: PassId;
  price: number;
  /** Dates the new pass would cover; null when it is not available */
  firstClass: string | null;
  lastClass: string | null;
  available: boolean;
}

/** Same shape as the planned `POST /api/jamb/lookup` response */
export interface StudentLookup {
  /** Masked by the server, e.g. "A**a" */
  name: string;
  needsEmail: boolean;
  passes: PassOffer[];
}

export type FindPassResult =
  | { status: "found"; student: StudentLookup }
  | { status: "not-found" }
  | { status: "unavailable" };

const SAMPLE_LAST_CLASS = "2027-01-13";

/**
 * UI only for now: replace with `POST /api/jamb/lookup`.
 * Development returns a sample student. A number ending in 0000 is not found, and one ending in
 * 1111 needs a receipt email. The live site reports the lookup as unavailable.
 */
export async function findPass({ phone }: FindPassData): Promise<FindPassResult> {
  if (process.env.NODE_ENV !== "development") return { status: "unavailable" };
  if (phone.endsWith("0000")) return { status: "not-found" };

  const now = Date.now();
  return {
    status: "found",
    student: {
      name: "A**a",
      needsEmail: phone.endsWith("1111"),
      passes: passes.map((pass) => {
        const classes = getPassClasses(pass, now, SAMPLE_LAST_CLASS);
        return {
          passType: pass.id,
          price: pass.price,
          firstClass: classes[0]?.date ?? null,
          lastClass: classes[classes.length - 1]?.date ?? null,
          available: classes.length > 0,
        };
      }),
    },
  };
}
