import { describe, expect, test } from "vitest";
import { isGreen } from "../../scripts/ci-status.mjs";

describe("task 3: la CI de main está en verde solo si la última corrida terminó bien", () => {
  test("task 3: verde cuando la última corrida terminó con success", () => {
    expect(isGreen([{ status: "completed", conclusion: "success" }])).toBe(true);
  });

  test("task 3: no es verde cuando la última corrida falló", () => {
    expect(isGreen([{ status: "completed", conclusion: "failure" }])).toBe(false);
  });

  test("task 3: no es verde cuando la última corrida sigue en curso", () => {
    expect(isGreen([{ status: "in_progress", conclusion: "" }])).toBe(false);
  });

  test("task 3: no es verde cuando main no tiene corridas", () => {
    expect(isGreen([])).toBe(false);
  });

  test("task 3: solo cuenta la última corrida, la primera de la lista", () => {
    const corridas = [
      { status: "completed", conclusion: "failure" },
      { status: "completed", conclusion: "success" },
    ];
    expect(isGreen(corridas)).toBe(false);
  });
});
