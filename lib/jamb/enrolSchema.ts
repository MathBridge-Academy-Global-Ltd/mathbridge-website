import * as z from "zod";
import { passIds } from "@/lib/jamb/schedule";

// Accepts 0803…, 234803… or +234803… and saves +234803…
const phone = z
  .string()
  .transform((value) => value.replace(/[\s()-]/g, "").replace(/^(?:\+?234|0)0?/, "+234"))
  .pipe(z.string().regex(/^\+234[789]\d{9}$/, "Enter a Nigerian phone number, e.g. 0803 000 0000"));
const email = z.string().trim().pipe(z.email("Enter a valid email address"));
const pass = z.enum(passIds, { error: "Choose a pass" });

export const enrolSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name"),
  phone,
  email,
  pass,
  consent: z.literal(true, { error: "Tick the box to continue" }),
});

export type EnrolInput = z.input<typeof enrolSchema>;
export type EnrolData = z.output<typeof enrolSchema>;

export const findPassSchema = z.object({ phone });

export type FindPassInput = z.input<typeof findPassSchema>;
export type FindPassData = z.output<typeof findPassSchema>;

/** The email is only asked for, and so only present, when the server says it needs one */
export const renewSchema = z.object({ pass, email: email.optional() });

export type RenewInput = z.input<typeof renewSchema>;
export type RenewData = z.output<typeof renewSchema>;
