export type EnumMap<T extends string | number> = Record<string, T>;

export function enumValues<T extends string | number>(source: EnumMap<T>): T[] {
  return Array.from(new Set(Object.values(source).filter((value): value is T => typeof value === "string" || typeof value === "number")));
}

export function enumKeys(source: object): string[] {
  return Object.keys(source).filter((key) => isNaN(Number(key)));
}

export function enumEntries<T extends string | number>(source: EnumMap<T>): [string, T][] {
  return enumKeys(source).map((key) => [key, source[key]!]);
}
