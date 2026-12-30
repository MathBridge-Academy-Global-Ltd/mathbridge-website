"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FormField from "@/components/jamb/FormField";
import RenewForm from "@/components/jamb/RenewForm";
import { findPassSchema, type FindPassData, type FindPassInput } from "@/lib/jamb/enrolSchema";
import { findPass, type FindPassResult, type StudentPass } from "@/lib/jamb/findPass";

export default function MyPass() {
  const [status, setStatus] = useState<FindPassResult["status"] | null>(null);
  const [student, setStudent] = useState<{ phone: string; pass: StudentPass } | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FindPassInput, unknown, FindPassData>({
    resolver: zodResolver(findPassSchema),
    shouldUnregister: true,
  });

  if (student) {
    return (
      <RenewForm
        phone={student.phone}
        current={student.pass}
        onChangeNumber={() => {
          setStudent(null);
          setStatus(null);
        }}
      />
    );
  }

  const onSubmit = async (data: FindPassData) => {
    const result = await findPass(data);
    setStatus(result.status);
    if (result.status === "found") setStudent({ phone: data.phone, pass: result.pass });
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-lg border-2 border-emerald-800 bg-white p-5 sm:p-7"
    >
      <FormField
        id="pass-phone"
        label="WhatsApp number"
        type="tel"
        autoComplete="tel"
        placeholder="0803 000 0000"
        hint="Use the same number you enrolled with."
        error={errors.phone?.message}
        {...register("phone", {
          // A different number starts the check again
          onChange: () => setStatus(null),
        })}
      />
      {status === "email-needed" && (
        <FormField
          id="pass-email"
          label="Receipt email"
          type="email"
          autoComplete="email"
          autoFocus
          hint="This is a new device, so enter the email your Paystack receipt was sent to."
          error={errors.email?.message}
          {...register("email")}
        />
      )}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-md bg-emerald-800 px-6 py-4 text-base font-bold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 disabled:opacity-60"
      >
        Find my pass
      </button>
      <div role="status">
        {status === "not-found" && (
          <p className="rounded-md bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
            We could not find a pass with those details. Check them, or{" "}
            <Link href="/jamb#enrol" className="font-bold underline underline-offset-4">
              enrol as a new student
            </Link>
            .
          </p>
        )}
        {status === "unavailable" && (
          <p className="rounded-md bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
            Online renewal is not open yet. Your number has not been sent.
          </p>
        )}
      </div>
    </form>
  );
}
