import { expect, test } from "@playwright/test";

const NOMBRE = "Leídos";
const FRASE = "Aquí vas a anotar los libros que terminas.";
const FONDO_CLARO = "rgb(250, 246, 239)"; // #FAF6EF
const FONDO_OSCURO = "rgb(28, 25, 23)"; // #1C1917

test.describe("criterio 1: página de inicio en modo claro", () => {
  test.use({ colorScheme: "light" });

  test("criterio 1: muestra el nombre Leídos como h1", async ({ page }) => {
    await page.goto("/");

    const nombre = page.getByTestId("app-name");
    await expect(nombre).toHaveText(NOMBRE);
    expect(await nombre.evaluate((el) => el.tagName)).toBe("H1");
  });

  test("criterio 1: el nombre usa letra serif que empieza con Georgia", async ({ page }) => {
    await page.goto("/");

    const familia = await page
      .getByTestId("app-name")
      .evaluate((el) => getComputedStyle(el).fontFamily);
    expect(familia.startsWith("Georgia")).toBe(true);
  });

  test("criterio 1: muestra debajo el texto Aquí vas a anotar los libros que terminas.", async ({
    page,
  }) => {
    await page.goto("/");

    const frase = page.getByTestId("app-tagline");
    await expect(frase).toHaveText(FRASE);
    expect(await frase.evaluate((el) => el.tagName)).toBe("P");

    const cajaNombre = await page.getByTestId("app-name").boundingBox();
    const cajaFrase = await frase.boundingBox();
    expect(cajaNombre).not.toBeNull();
    expect(cajaFrase).not.toBeNull();
    expect(cajaFrase!.y).toBeGreaterThanOrEqual(cajaNombre!.y + cajaNombre!.height);
  });

  test("criterio 1: el fondo del body es el color papel rgb(250, 246, 239)", async ({ page }) => {
    await page.goto("/");

    const fondo = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(fondo).toBe(FONDO_CLARO);
  });

  test("criterio 1: el documento dice lang es-CO", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("html")).toHaveAttribute("lang", "es-CO");
  });

  test("criterio 1: el título del documento es Leídos", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(NOMBRE);
  });
});

test.describe("criterio 1: página de inicio en modo oscuro", () => {
  test.use({ colorScheme: "dark" });

  test("criterio 1: el fondo del body es el oscuro de la marca rgb(28, 25, 23)", async ({
    page,
  }) => {
    await page.goto("/");

    const fondo = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(fondo).toBe(FONDO_OSCURO);
  });

  test("criterio 1: en modo oscuro muestra los mismos textos", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByTestId("app-name")).toHaveText(NOMBRE);
    await expect(page.getByTestId("app-tagline")).toHaveText(FRASE);
  });
});
