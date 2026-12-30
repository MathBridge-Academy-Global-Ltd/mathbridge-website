import type { UseFormRegisterReturn } from "react-hook-form";
import { FieldError } from "@/components/jamb/FormField";
import { formatPrice, getPassClasses, passes } from "@/lib/jamb/schedule";

interface PassPickerProps {
  legend: string;
  registration: UseFormRegisterReturn;
  error?: string;
  now: number | null;
  /** Last class of the student's current pass, when renewing */
  after?: string;
}

export default function PassPicker({ legend, registration, error, now, after }: PassPickerProps) {
  return (
    <fieldset aria-describedby={error ? "pass-error" : undefined}>
      <legend className="text-xl font-bold text-gray">{legend}</legend>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {passes.map((pass) => {
          const offSale = now !== null && getPassClasses(pass, now, after).length === 0;
          return (
            <label
              key={pass.id}
              className="flex cursor-pointer items-start gap-4 rounded-lg border-2 border-emerald-900/15 bg-white p-5 transition-colors hover:border-emerald-700 has-checked:border-emerald-800 has-checked:bg-emerald-50 has-focus-visible:ring-2 has-focus-visible:ring-emerald-700/40 has-disabled:cursor-not-allowed has-disabled:border-gray/10 has-disabled:opacity-55"
            >
              <input
                type="radio"
                value={pass.id}
                disabled={offSale}
                {...registration}
                className="mt-1 size-5 shrink-0 accent-emerald-800"
              />
              <span>
                <span className="block font-bold text-gray">{pass.name}</span>
                <span className="mt-1 block text-2xl font-extrabold text-emerald-900">
                  {formatPrice(pass.price)}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-gray/70">
                  {offSale ? "No longer on sale" : pass.covers}
                </span>
              </span>
            </label>
          );
        })}
      </div>
      <FieldError id="pass-error" message={error} />
    </fieldset>
  );
}
