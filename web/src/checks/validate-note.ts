// Se cuentan caracteres (no unidades UTF-16): un emoji vale 1.
export function isValidNote(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const length = [...value].length;
  return length >= 1 && length <= 100;
}
