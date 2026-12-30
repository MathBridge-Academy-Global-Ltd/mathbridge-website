import type { InputHTMLAttributes, Ref } from "react";

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  ref?: Ref<HTMLInputElement>;
}

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-sm font-medium text-red-700">
      {message}
    </p>
  );
}

export default function FormField({ id, label, hint, error, ...inputProps }: FormFieldProps) {
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="text-sm font-bold text-gray">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={!!error}
        aria-describedby={[hint && hintId, error && errorId].filter(Boolean).join(" ") || undefined}
        className={`mt-1.5 w-full rounded-md border bg-white px-4 py-3 text-base text-gray transition focus:outline-none focus:ring-2 ${
          error
            ? "border-red-600 focus:ring-red-200"
            : "border-gray/25 focus:border-emerald-700 focus:ring-emerald-700/20"
        }`}
        {...inputProps}
      />
      {hint && (
        <p id={hintId} className="mt-1.5 text-sm text-gray/65">
          {hint}
        </p>
      )}
      <FieldError id={errorId} message={error} />
    </div>
  );
}
