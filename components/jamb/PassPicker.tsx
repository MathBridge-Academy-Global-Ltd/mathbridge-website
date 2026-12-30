import type { UseFormRegisterReturn } from "react-hook-form";
import { FieldError } from "@/components/jamb/FormField";
import { formatPrice, type PassOption } from "@/lib/jamb/schedule";

interface PassPickerProps {
  legend: string;
  registration: UseFormRegisterReturn;
  error?: string;
  /** Only the passes on sale */
  options: PassOption[];
}

export default function PassPicker({ legend, registration, error, options }: PassPickerProps) {
  return (
    <fieldset aria-describedby={error ? "pass-error" : undefined}>
      <legend className="text-xl font-bold text-gray">{legend}</legend>
      {options.length === 0 && (
        <p className="mt-5 leading-relaxed text-gray/80">There are no passes on sale right now.</p>
      )}
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {options.map((pass) => (
          <label
            key={pass.id}
            className="flex cursor-pointer items-start gap-4 rounded-lg border-2 border-emerald-900/15 bg-white p-5 transition-colors hover:border-emerald-700 has-checked:border-emerald-800 has-checked:bg-emerald-50 has-focus-visible:ring-2 has-focus-visible:ring-emerald-700/40"
          >
            <input
              type="radio"
              value={pass.id}
              {...registration}
              className="mt-1 size-5 shrink-0 accent-emerald-800"
            />
            <span>
              <span className="block font-bold text-gray">{pass.name}</span>
              <span className="mt-1 block text-2xl font-extrabold text-emerald-900">
                {formatPrice(pass.price)}
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-gray/70">{pass.covers}</span>
            </span>
          </label>
        ))}
      </div>
      <FieldError id="pass-error" message={error} />
    </fieldset>
  );
}
