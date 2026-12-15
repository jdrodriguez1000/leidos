import { describe, expect, it } from "vitest";
import { parseCheckId } from "../../src/checks/parse-check-id";

describe("criterio 4: número de un dato de prueba en la ruta", () => {
  const validos: Array<[string, string, number]> = [
    ["el 1", "1", 1],
    ["un número corriente", "42", 42],
    ["el mayor entero de la base (2147483647)", "2147483647", 2147483647],
  ];
  for (const [nombre, texto, esperado] of validos) {
    it(`criterio 4: acepta ${nombre}`, () => {
      expect(parseCheckId(texto)).toBe(esperado);
    });
  }

  const invalidos: Array<[string, string]> = [
    ["un texto", "abc"],
    ["cero", "0"],
    ["un negativo", "-1"],
    ["un decimal", "1.5"],
    ["con ceros a la izquierda", "01"],
    ["con espacios", " 1"],
    ["vacío", ""],
    ["uno más que el mayor entero de la base", "2147483648"],
    ["un número gigante", "99999999999999999999"],
  ];
  for (const [nombre, texto] of invalidos) {
    it(`criterio 4: rechaza ${nombre}`, () => {
      expect(parseCheckId(texto)).toBeUndefined();
    });
  }
});
