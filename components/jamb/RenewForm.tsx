"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FormField from "@/components/jamb/FormField";
import PassPicker from "@/components/jamb/PassPicker";
import PassSummary from "@/components/jamb/PassSummary";
import { renewSchema, type RenewData, type RenewInput } from "@/lib/jamb/enrolSchema";
import type { StudentLookup } from "@/lib/jamb/findPass";
import { getClassesBetween, passes } from "@/lib/jamb/schedule";

interface RenewFormProps {
  phone: string;
  student: StudentLookup;
  onChangeNumber: () => void;
}

export default function RenewForm({ phone, student, onChangeNumber }: RenewFormProps) {
  const [showNotOpen, setShowNotOpen] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RenewInput, unknown, RenewData>({
    resolver: zodResolver(renewSchema),
    defaultValues: student.needsEmail ? { email: "" } : {},
  });

  // Prices, dates and availability all come from the lookup
  const options = passes.flatMap((pass) => {
    const offer = student.passes.find(({ passType }) => passType === pass.id);
    return offer?.available ? [{ ...pass, price: offer.price }] : [];
  });

  const selectedId = useWatch({ control, name: "pass" });
  const selectedPass = options.find((pass) => pass.id === selectedId);
  const selectedOffer = student.passes.find(({ passType }) => passType === selectedId);
  const selectedClasses =
    selectedOffer?.firstClass && selectedOffer.lastClass
      ? getClassesBetween(selectedOffer.firstClass, selectedOffer.lastClass)
      : [];

  // UI only for now: replace with the call that starts the Paystack payment.
  const onSubmit = () => setShowNotOpen(true);

  return (
    <div className="space-y-10">
      <section
        aria-labelledby="student-name"
        className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-lg border-2 border-emerald-800 bg-white p-5"
      >
        <div>
          <h2 id="student-name" className="text-xl font-extrabold text-emerald-900">
            Welcome back, {student.name}
          </h2>
          <p className="mt-1 text-sm text-gray/70">{phone}</p>
        </div>
        <button
          type="button"
          onClick={onChangeNumber}
          className="py-2 text-sm font-semibold text-emerald-800 underline underline-offset-4"
        >
          Not you? Change number
        </button>
      </section>

      {options.length > 0 ? (
        <form
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          onChange={() => setShowNotOpen(false)}
          className="space-y-8"
        >
          <div>
            <PassPicker
              legend="Renew with"
              registration={register("pass")}
              error={errors.pass?.message}
              options={options}
            />
            <p className="mt-4 text-sm leading-relaxed text-gray/70">
              If you still have a pass, your new classes start after it, so you lose nothing by
              renewing early.
            </p>
          </div>

          {student.needsEmail && (
            <FormField
              id="renew-email"
              label="Receipt email"
              type="email"
              autoComplete="email"
              hint="Paystack sends your receipt here."
              error={errors.email?.message}
              {...register("email")}
            />
          )}

          <div className="space-y-5 rounded-lg border-2 border-emerald-800 bg-white p-5">
            <div aria-live="polite">
              <PassSummary pass={selectedPass} classes={selectedClasses} />
            </div>
            <button
              type="submit"
              className="w-full rounded-md bg-emerald-800 px-6 py-4 text-base font-bold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
            >
              Pay with Paystack
            </button>
            {showNotOpen && (
              <p role="status" className="rounded-md bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
                Online payment is not open yet. You have not been charged.
              </p>
            )}
          </div>
        </form>
      ) : (
        <p className="leading-relaxed text-gray/80">There are no passes left for you to buy.</p>
      )}
    </div>
  );
}
