import type { FindPassData } from "@/lib/jamb/enrolSchema";
import type { PassId } from "@/lib/jamb/schedule";

export interface StudentPass {
  passId: PassId;
  firstClass: string;
  lastClass: string;
}

export type FindPassResult =
  | { status: "found"; pass: StudentPass }
  /** New device: the student must also give the email on their Paystack receipt */
  | { status: "email-needed" }
  | { status: "not-found" }
  | { status: "unavailable" };

/**
 * UI only for now: replace with the server lookup by phone number.
 * Development returns a sample pass so each step can be seen (a number ending in 0000 is "not found").
 * The live site reports the lookup as unavailable.
 */
export async function findPass({ phone, email }: FindPassData): Promise<FindPassResult> {
  if (process.env.NODE_ENV !== "development") return { status: "unavailable" };
  if (phone.endsWith("0000")) return { status: "not-found" };
  if (!email) return { status: "email-needed" };
  return {
    status: "found",
    pass: { passId: "week", firstClass: "2027-01-07", lastClass: "2027-01-13" },
  };
}
