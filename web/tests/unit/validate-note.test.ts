import { describe, expect, it } from "vitest";
import { isValidNote } from "../../src/checks/validate-note";

describe("criterio 3: validar la nota de un dato de prueba", () => {
  const validas: Array<[string, string]> = [
    ["1 carácter", "a"],
    ["100 caracteres", "a".repeat(100)],
    ["1 espacio, sin recortar", " "],
    ["100 caracteres con ñ y tildes", "ñ".repeat(50) + "é".repeat(50)],
    ["100 emojis (cuenta caracteres, no unidades de texto)", "📚".repeat(100)],
  ];
  for (const [nombre, nota] of validas) {
    it(`criterio 3: acepta una nota de ${nombre}`, () => {
      expect(isValidNote(nota)).toBe(true);
    });
  }

  const invalidas: Array<[string, unknown]> = [
    ["ausente (undefined)", undefined],
    ["null", null],
    ["un número", 123],
    ["un booleano", true],
    ["una lista", ["a"]],
    ["un objeto", { a: 1 }],
    ["0 caracteres", ""],
    ["101 caracteres", "a".repeat(101)],
    ["101 emojis", "📚".repeat(101)],
  ];
  for (const [nombre, nota] of invalidas) {
    it(`criterio 3: rechaza una nota ${nombre}`, () => {
      expect(isValidNote(nota)).toBe(false);
    });
  }
});
