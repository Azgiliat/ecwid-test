/**
 * Utility that accepts an object and returns a new object where:
 * - number values are converted to strings
 * - string values are left as-is
 * - properties with value `undefined` are removed
 * - other types (boolean, null, objects, arrays, functions, etc.) are kept unchanged
 */

export function stringifyObjectValues<
  T extends Record<string, string | number | undefined>,
>(input: T) {
  const result: Record<string, string> = {};

  // Use Object.entries to iterate string-keyed properties; also handle symbol keys separately
  for (const [key, value] of Object.entries(input)) {
    if (typeof value === 'number' && Number.isFinite(value)) {
      result[key] = String(value);
      continue;
    }
    if (typeof value === 'string') {
      result[key] = value;
    }
  }

  return result as {
    [K in keyof T as T[K] extends undefined ? never : K]: string;
  };
}
