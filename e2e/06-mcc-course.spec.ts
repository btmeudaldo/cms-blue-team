import { expect, test, type Page } from "@playwright/test";

const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");
const withPath = (route: string) => `${BASE_PATH}${route}`;

const MCC_COURSE_URL = withPath("/courses/aps-mcc-a320");
const INT_01_LESSON_URL = withPath("/courses/aps-mcc-a320/lessons/int-01-filosofia-diseno-airbus");
const VAAF_T2_LESSON_URL = withPath("/courses/aps-mcc-a320/lessons/vaaf-t2-performance-planificacion");

async function signInAsStaff(page: Page) {
  const email =
    process.env.E2E_MCC_EMAIL ||
    process.env.E2E_INSTRUCTOR_EMAIL ||
    "instructor@blueteam.com";
  const password =
    process.env.E2E_MCC_PASSWORD ||
    process.env.E2E_INSTRUCTOR_PASSWORD ||
    process.env.DEMO_INSTRUCTOR_PASSWORD ||
    "blueteam";

  for (let attempt = 0; attempt < 3; attempt++) {
    await page.goto(withPath("/login"));
    await page.locator('input[name="email"]').fill(email);
    await page.locator('input[name="password"]').fill(password);
    await page.getByRole("button", { name: /ingresar a la plataforma/i }).click();
    try {
      await expect(page).toHaveURL(/\/(courses|admin)\/?$/, { timeout: 8000 });
      return;
    } catch (err) {
      if (attempt === 2) throw err;
      await page.waitForTimeout(1500);
    }
  }
}

test.describe("06: Curso APS MCC (Airbus A320)", () => {
  test("la ficha del curso muestra los 5 módulos activos y 29 temas sin lecciones antiguas", async ({
    page,
  }) => {
    await signInAsStaff(page);
    await page.goto(MCC_COURSE_URL);
    await expect(page).toHaveURL(/\/courses\/aps-mcc-a320\/?$/);

    await expect(
      page.getByRole("heading", { name: /Curso APS MCC — Airbus A320/i }),
    ).toBeVisible();

    await expect(page.getByText("(29 temas)")).toBeVisible();

    const expectedModules = [
      "Módulo 0 · Introducción a la filosofía Airbus",
      "Módulo 1 · Procedimientos Estándar y Normales",
      "Módulo 2 · Situaciones Anormales y Emergencias",
      "Módulo 3 · Sistemas del Avión y FMS",
      "Módulo 4 · Ala en Flecha, Performance y UPRT",
    ];
    for (const moduleTitle of expectedModules) {
      await expect(page.getByText(moduleTitle)).toBeVisible();
    }

    await expect(page.getByText(/Archivo · Versión anterior/i)).toHaveCount(0);
    await expect(page.locator("a[href*='cta-1']")).toHaveCount(0);

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2,
    );
    expect(hasHorizontalOverflow).toBe(false);
  });

  test("el reproductor MCC oculta POH, abre glosario y navega entre diapositivas con imágenes válidas", async ({
    page,
  }) => {
    await signInAsStaff(page);
    await page.goto(INT_01_LESSON_URL);
    await expect(page).toHaveURL(/\/courses\/aps-mcc-a320\/lessons\/int-01-filosofia-diseno-airbus\/?$/);

    await expect(page.locator("article")).toBeVisible();
    await expect(
      page.getByText("1.1 Filosofía Airbus: introducción y objetivo de la cabina"),
    ).toBeVisible();

    // Cajón POH oculto en MCC, glosario visible
    await expect(
      page.getByRole("button", { name: /Documentación POH|Ocultar Docs|^Docs$/i }),
    ).toHaveCount(0);
    await expect(page.getByRole("button", { name: /Glosario/i })).toBeVisible();

    // Avance a diapositiva 2 mediante el dock inferior (tras temporizador rápido 1s de staff)
    const advanceDock = page.getByRole("region", { name: "Avance de lección" });
    await expect(advanceDock).toBeVisible({ timeout: 5000 });
    await advanceDock.getByRole("button", { name: /Siguiente Diapositiva/i }).click();
    await expect(page.locator("article h1").first()).toContainText("1.2");

    // Verificar tooltip del glosario en la diapositiva activa
    const glossaryButtons = page.locator("article button[data-glossary-term]");
    expect(await glossaryButtons.count()).toBeGreaterThan(0);
    await glossaryButtons.first().click();
    await expect(page.locator("[data-glossary-popover]")).toBeVisible();
    await page.keyboard.press("Escape");

    // Verificar imagen cargada y sin overflow horizontal
    const img = page.locator("article img").first();
    await expect(img).toBeVisible();
    await expect
      .poll(async () =>
        img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0),
      )
      .toBe(true);

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2,
    );
    expect(hasHorizontalOverflow).toBe(false);
  });

  test("la lección VAAF-T2 carga sus figuras actualizadas sin desbordamiento horizontal", async ({
    page,
  }) => {
    await signInAsStaff(page);
    await page.goto(VAAF_T2_LESSON_URL);
    await expect(page).toHaveURL(/\/courses\/aps-mcc-a320\/lessons\/vaaf-t2-performance-planificacion\/?$/);

    await expect(page.locator("article")).toBeVisible();
    await expect(page.locator("article h1").first()).toContainText("2.1");

    const img = page.locator("article img").first();
    await expect(img).toBeVisible();
    await expect
      .poll(async () =>
        img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0),
      )
      .toBe(true);

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2,
    );
    expect(hasHorizontalOverflow).toBe(false);
  });
});
