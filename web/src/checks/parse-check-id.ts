// Mayor valor de una columna `integer` de PostgreSQL: más allá, la base da error en vez de "no existe".
const MAX_DB_INTEGER = 2147483647;

export function parseCheckId(text: string): number | undefined {
  if (!/^[1-9]\d*$/.test(text)) return undefined;
  const id = Number(text);
  return id <= MAX_DB_INTEGER ? id : undefined;
}
