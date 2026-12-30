"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FormField, { FieldError } from "@/components/jamb/FormField";
import PassPicker from "@/components/jamb/PassPicker";
import PassSummary from "@/components/jamb/PassSummary";
import { useCurrentMinute } from "@/hooks/useCurrentMinute";
import { enrolSchema, type EnrolData, type EnrolInput } from "@/lib/jamb/enrolSchema";
import { getPassClasses, passes } from "@/lib/jamb/schedule";

const policyLinkClass =
  "font-semibold text-emerald-800 underline decoration-emerald-800/40 underline-offset-4 hover:decoration-emerald-800";

export default function EnrolForm() {
  const now = useCurrentMinute();
  const [showNotOpen, setShowNotOpen] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<EnrolInput, unknown, EnrolData>({ resolver: zodResolver(enrolSchema) });

  // A pass that is no longer on sale is hidden
  const passesOnSale = passes.filter((pass) => now === null || getPassClasses(pass, now).length > 0);
  const selectedId = useWatch({ control, name: "pass" });
  const selectedPass = passesOnSale.find((pass) => pass.id === selectedId);
  const selectedClasses = selectedPass && now !== null ? getPassClasses(selectedPass, now) : [];

  // UI only for now: replace with the call that starts the Paystack payment.
  const onSubmit = () => setShowNotOpen(true);

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      onChange={() => setShowNotOpen(false)}
      className="mt-10 grid items-start gap-8 lg:grid-cols-[1fr_400px] lg:gap-12"
    >
      <div className="space-y-12">
        <PassPicker
          legend="Choose your pass"
          registration={register("pass")}
          error={errors.pass?.message}
          options={passesOnSale}
        />

        <fieldset>
          <legend className="text-xl font-bold text-gray">Your details</legend>
          <div className="mt-5 space-y-5">
            <FormField
              id="enrol-name"
              label="Full name"
              autoComplete="name"
              error={errors.name?.message}
              {...register("name")}
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                id="enrol-phone"
                label="WhatsApp number"
                type="tel"
                autoComplete="tel"
                placeholder="0803 000 0000"
                error={errors.phone?.message}
                {...register("phone")}
              />
              <FormField
                id="enrol-email"
                label="Email"
                type="email"
                autoComplete="email"
                hint="Paystack sends your receipt here."
                error={errors.email?.message}
                {...register("email")}
              />
            </div>
          </div>
        </fieldset>
      </div>

      <div className="rounded-lg border-2 border-emerald-800 bg-white lg:sticky lg:top-24">
        <h3 className="border-b-2 border-emerald-800 bg-emerald-50 px-5 py-4 text-lg font-extrabold text-emerald-900">
          Your enrolment
        </h3>
        <div className="space-y-5 p-5">
          <div aria-live="polite">
            <PassSummary pass={selectedPass} classes={selectedClasses} />
          </div>

          <div>
            <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-gray/80">
              <input
                type="checkbox"
                aria-invalid={!!errors.consent}
                aria-describedby={errors.consent ? "consent-error" : undefined}
                {...register("consent")}
                className="mt-0.5 size-5 shrink-0 accent-emerald-800"
              />
              I am 18 or over, or my parent or guardian agrees to MathBridge using these details to
              run the class.
            </label>
            <FieldError id="consent-error" message={errors.consent?.message} />
          </div>

          <button
            type="submit"
            className="w-full rounded-md bg-emerald-800 px-6 py-4 text-base font-bold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
          >
            Pay with Paystack
          </button>

          {showNotOpen && (
            <p role="status" className="rounded-md bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
              Online payment is not open yet. Your details have not been sent and you have not been
              charged.
            </p>
          )}

          <p className="text-sm leading-relaxed text-gray/70">
            Read our{" "}
            <Link href="/policy#refund" className={policyLinkClass}>refund policy</Link>,{" "}
            <Link href="/policy#privacy" className={policyLinkClass}>privacy policy</Link> and{" "}
            <Link href="/terms" className={policyLinkClass}>terms of service</Link>.
          </p>
        </div>
      </div>
    </form>
  );
}
