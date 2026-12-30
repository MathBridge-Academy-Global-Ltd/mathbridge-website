"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import PassPicker from "@/components/jamb/PassPicker";
import PassSummary from "@/components/jamb/PassSummary";
import { useCurrentMinute } from "@/hooks/useCurrentMinute";
import { renewSchema, type RenewInput } from "@/lib/jamb/enrolSchema";
import type { StudentPass } from "@/lib/jamb/findPass";
import {
  formatDate,
  formatWeekday,
  getPassClasses,
  isClassOver,
  passes,
} from "@/lib/jamb/schedule";

interface RenewFormProps {
  phone: string;
  current: StudentPass;
  onChangeNumber: () => void;
}

export default function RenewForm({ phone, current, onChangeNumber }: RenewFormProps) {
  const now = useCurrentMinute();
  const [showNotOpen, setShowNotOpen] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RenewInput>({ resolver: zodResolver(renewSchema) });

  const selectedId = useWatch({ control, name: "pass" });
  const selectedPass = passes.find((pass) => pass.id === selectedId);
  const selectedClasses =
    selectedPass && now !== null ? getPassClasses(selectedPass, now, current.lastClass) : [];

  const currentName = passes.find((pass) => pass.id === current.passId)?.name;
  const hasEnded = now !== null && isClassOver(current.lastClass, now);
  const canRenew =
    now === null || passes.some((pass) => getPassClasses(pass, now, current.lastClass).length > 0);

  // UI only for now: replace with the call that starts the Paystack payment.
  const onSubmit = () => setShowNotOpen(true);

  return (
    <div className="space-y-10">
      <section
        aria-labelledby="current-pass"
        className="rounded-lg border-2 border-emerald-800 bg-white"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-emerald-800 bg-emerald-50 px-5 py-4">
          <h2 id="current-pass" className="text-lg font-extrabold text-emerald-900">
            Your {currentName} pass
          </h2>
          {hasEnded && (
            <p className="rounded bg-gray/10 px-2.5 py-1 text-xs font-bold text-gray">Ended</p>
          )}
        </div>
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 p-5 text-sm">
          <dt className="text-gray/70">WhatsApp number</dt>
          <dd className="text-right font-bold">
            {phone}{" "}
            <button
              type="button"
              onClick={onChangeNumber}
              className="ml-2 font-semibold text-emerald-800 underline underline-offset-4"
            >
              Change
            </button>
          </dd>
          <dt className="text-gray/70">First class</dt>
          <dd className="text-right font-bold">
            {formatWeekday(current.firstClass)} {formatDate(current.firstClass)}
          </dd>
          <dt className="text-gray/70">Last class</dt>
          <dd className="text-right font-bold">
            {formatWeekday(current.lastClass)} {formatDate(current.lastClass)}
          </dd>
        </dl>
      </section>

      {canRenew ? (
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
              now={now}
              after={current.lastClass}
            />
            <p className="mt-4 text-sm leading-relaxed text-gray/70">
              {hasEnded
                ? "Your new pass starts from the next class."
                : "Your new classes are added after your current pass, so you lose nothing by renewing early."}
            </p>
          </div>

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
        <p className="leading-relaxed text-gray/80">
          There are no more passes to buy after your current one.
        </p>
      )}
    </div>
  );
}
