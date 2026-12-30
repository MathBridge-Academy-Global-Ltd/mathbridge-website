import {
  formatDate,
  formatPrice,
  formatWeekday,
  subjects,
  type ClassDay,
  type PassOption,
} from "@/lib/jamb/schedule";

export default function PassSummary({ pass, classes }: { pass?: PassOption; classes: ClassDay[] }) {
  if (!pass || classes.length === 0) {
    return <p className="text-sm text-gray/70">Choose a pass to see your exact class dates.</p>;
  }

  const first = classes[0];
  const last = classes[classes.length - 1];

  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
      <dt className="text-gray/70">Pass</dt>
      <dd className="text-right font-bold">{pass.name}</dd>
      <dt className="text-gray/70">{pass.id === "day" ? "Class" : "Classes"}</dt>
      <dd className="text-right font-bold">
        {pass.id === "day"
          ? subjects[first.subject].name
          : `${classes.length} class days, all five subjects`}
      </dd>
      <dt className="text-gray/70">{pass.id === "day" ? "Date" : "Dates"}</dt>
      <dd className="text-right font-bold">
        {formatWeekday(first.date)} {formatDate(first.date)}
        {last !== first && ` to ${formatWeekday(last.date)} ${formatDate(last.date)}`}
      </dd>
      <dt className="border-t border-dashed border-emerald-800/30 pt-3 text-gray/70">Total</dt>
      <dd className="border-t border-dashed border-emerald-800/30 pt-3 text-right text-xl font-extrabold text-emerald-900">
        {formatPrice(pass.price)}
      </dd>
    </dl>
  );
}
