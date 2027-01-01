import { computed, type Signal } from "@alyra/reactivity";

export type Pipe<T, R> = (value: T, ...args: unknown[]) => R;

export const UpperCasePipe: Pipe<string, string> = (value) => value.toUpperCase();
export const LowerCasePipe: Pipe<string, string> = (value) => value.toLowerCase();
export const TitleCasePipe: Pipe<string, string> = (value) => value.replace(/\b\w/g, (character) => character.toUpperCase());
export const JsonPipe: Pipe<unknown, string> = (value) => JSON.stringify(value, null, 2);
export const DatePipe: Pipe<Date | string | number, string> = (value, locale = "tr-TR", options = {}) =>
  new Intl.DateTimeFormat(locale as string, options as Intl.DateTimeFormatOptions).format(new Date(value));
export const CurrencyPipe: Pipe<number, string> = (value, currency = "TRY", locale = "tr-TR") =>
  new Intl.NumberFormat(locale as string, { style: "currency", currency: currency as string }).format(value);
export const PercentPipe: Pipe<number, string> = (value, digits = "1-2", locale = "tr-TR") => {
  const [minimum, maximum] = String(digits).split("-");
  return new Intl.NumberFormat(locale as string, {
    style: "percent",
    minimumFractionDigits: Number(minimum),
    maximumFractionDigits: maximum ? Number(maximum) : Number(minimum)
  }).format(value);
};
export const SlicePipe: Pipe<unknown[] | string, unknown[] | string> = (value, start = 0, end) =>
  value.slice(Number(start), end === undefined ? undefined : Number(end));
export const AsyncPipe = <T>(source: Signal<T> | Promise<T>): T | null | Promise<T> =>
  "get" in source ? source.get() : source;
