import type { PassId } from "@/lib/jamb/schedule";

/** Same shape as the planned `GET /api/jamb/status?reference=` response */
export type PaymentStatus =
  | {
      state: "confirmed";
      passType: PassId;
      firstClass: string;
      lastClass: string;
      /** Only sent to the browser that paid */
      telegramUrl?: string;
    }
  | { state: "waiting" | "failed" | "review" | "support" };

const confirmed: PaymentStatus = {
  state: "confirmed",
  passType: "week",
  firstClass: "2027-01-07",
  lastClass: "2027-01-13",
};

/** Development only: open /jamb/success?reference=<key> to see each state */
const samples: Record<string, PaymentStatus> = {
  "sample-confirmed": { ...confirmed, telegramUrl: "https://t.me/" },
  "sample-no-link": confirmed,
  "sample-waiting": { state: "waiting" },
  "sample-failed": { state: "failed" },
  "sample-review": { state: "review" },
  "sample-support": { state: "support" },
};

/**
 * UI only for now: replace with `GET /api/jamb/status`.
 * Without a server nothing can be confirmed, so any other reference is sent to support.
 */
export async function getPaymentStatus(reference: string): Promise<PaymentStatus> {
  if (process.env.NODE_ENV === "development" && Object.hasOwn(samples, reference)) {
    return samples[reference];
  }
  return { state: "support" };
}
