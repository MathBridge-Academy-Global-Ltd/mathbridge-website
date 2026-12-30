/**
 * JamBridge 2027 timetable and passes.
 * Dates are ISO strings (YYYY-MM-DD) in Lagos time.
 */

export const subjects = {
  english: { name: "Use of English" },
  maths: { name: "Mathematics" },
  physics: { name: "Physics" },
  chemistry: { name: "Chemistry" },
  biology: { name: "Biology" },
} as const;

export type SubjectId = keyof typeof subjects;

export interface ClassDay {
  date: string;
  subject: SubjectId;
  /** Shown under the subject when known */
  topic?: string;
  isFree: boolean;
}

const DAY_MS = 86_400_000;
const FIRST_MONDAY = Date.parse("2027-01-04");
const WEEK_COUNT = 10;
const FIRST_PAID_DATE = "2027-01-07";
const WEEKDAY_SUBJECTS: SubjectId[] = ["english", "maths", "physics", "chemistry", "biology"];

/**
 * Topic for each class date. Add the real ones from MathBridge here.
 * The samples only show in development, so students never see them.
 */
const topics: Record<string, string> =
  process.env.NODE_ENV === "development"
    ? {
        "2027-01-04": "Sample: Comprehension and summary",
        "2027-01-05": "Sample: Indices, logarithms and surds",
        "2027-01-06": "Sample: Motion in a straight line",
        "2027-01-07": "Sample: Atomic structure and bonding",
        "2027-01-08": "Sample: Cell structure and organisation, including movement in and out of cells",
        "2027-01-09": "Sample: Lexis and structure",
      }
    : {};

/** Ten weeks of classes, Monday to Saturday. Saturdays alternate, English first. */
export const classWeeks: ClassDay[][] = Array.from({ length: WEEK_COUNT }, (_, week) => {
  const saturday: SubjectId = week % 2 === 0 ? "english" : "maths";
  return [...WEEKDAY_SUBJECTS, saturday].map((subject, day) => {
    const date = new Date(FIRST_MONDAY + (week * 7 + day) * DAY_MS).toISOString().slice(0, 10);
    return { date, subject, topic: topics[date], isFree: date < FIRST_PAID_DATE };
  });
});

const paidClasses = classWeeks.flat().filter((day) => !day.isFree);

/** The only place pass prices are set: the enrolment, renewal and terms pages all read this list. */
export const passes = [
  { id: "day", name: "Day", price: 500, classCount: 1, covers: "1 class day, that day’s subject only" },
  { id: "week", name: "Week", price: 2400, classCount: 6, covers: "6 class days, all five subjects" },
  { id: "month", name: "Month", price: 8500, classCount: 24, covers: "24 class days, all five subjects" },
  { id: "until_jamb", name: "Until JAMB", price: 18000, classCount: null, covers: "Every class to 13 March" },
] as const;

export type Pass = (typeof passes)[number];
export type PassId = Pass["id"];
/** What the pass picker and summary need to show a pass */
export type PassOption = Pick<Pass, "id" | "name" | "covers"> & { price: number };
export const passIds = passes.map((pass) => pass.id) as [PassId, ...PassId[]];

const UNTIL_JAMB_SALE_ENDS = Date.parse("2027-01-17T00:00:00+01:00");

/** Classes end at 9:00 pm Lagos time */
export const isClassOver = (date: string, now: number) =>
  now >= Date.parse(`${date}T21:00:00+01:00`);

export const isWeekOver = (week: ClassDay[], now: number) =>
  isClassOver(week[week.length - 1].date, now);

/**
 * The classes a pass covers if a student pays at `now`; empty when it is not on sale.
 * Paying before 9:00 pm includes that day's class. When renewing, `after` is the last class of the
 * current pass, so an early renewal adds classes to the end of it.
 * For display only: the server sets the real dates.
 */
export function getPassClasses(pass: Pass, now: number, after = ""): ClassDay[] {
  const remaining = paidClasses.filter(({ date }) => date > after && !isClassOver(date, now));

  if (pass.classCount === null) return now < UNTIL_JAMB_SALE_ENDS ? remaining : [];
  return remaining.length >= pass.classCount ? remaining.slice(0, pass.classCount) : [];
}

/** Every class from `first` to `last`, both included */
export const getClassesBetween = (first: string, last: string) =>
  classWeeks.flat().filter(({ date }) => date >= first && date <= last);

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March"];

export function formatWeekday(date: string) {
  return WEEKDAYS[new Date(date).getUTCDay()];
}

/** "7 January" */
export function formatDate(date: string) {
  const day = new Date(date);
  return `${day.getUTCDate()} ${MONTHS[day.getUTCMonth()]}`;
}

export const formatPrice = (naira: number) => `₦${naira.toLocaleString("en-NG")}`;
