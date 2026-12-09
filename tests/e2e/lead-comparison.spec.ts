import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

const route = "/#/app/kandydaci/prototyp/porownanie-lead";
const setup = "Przygotuj sesję testową";

test("the control and treatment share message and CV with extra evidence in the treatment", async ({
  page,
}) => {
  await page.goto("/#/auth/sign-in");
  await page.getByRole("button", { name: "Wejdź jako Karolina Wiśniewska" }).click();
  await page.goto("/#/app/kandydaci/application-example");
  await expect(page.getByRole("heading", { name: "Ocena kandydata" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Zobacz prototyp porównania z ofertą" })).toHaveCount(
    0,
  );
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto("/#/app/kandydaci");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole("link", { name: "Porównanie z ofertą Lead · prototyp" }).click();
  await page.setViewportSize({ width: 1440, height: 1000 });
  await expect(page.locator("#cv-text-L1")).toBeHidden();
  await page.getByRole("button", { name: "Pokaż podgląd CV" }).click();
  await expect(page.locator("#cv-text-L1")).toBeVisible();
  const commonMaterials = await page.locator(".lead-base-materials").innerText();
  const cvText = await page.locator("#cv-text-L1").textContent();
  await expect(page.getByText("Wiadomość kandydata", { exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Załączone CV" })).toBeVisible();

  for (const [label, key] of [
    ["Widok początkowy", "poczatkowy"],
    ["Obok siebie", "kolumny"],
  ] as const) {
    const option = page.getByRole("button", { name: label, exact: true });
    await option.focus();
    await page.keyboard.press("Enter");
    await expect(option).toHaveAttribute("aria-pressed", "true");
    await expect(page).toHaveURL(new RegExp(`uklad=${key}`));
    await expect(page.locator(".lead-answers dd")).toHaveCount(key === "kolumny" ? 3 : 0);
    await expect(page.locator(".lead-requirements li")).toHaveCount(key === "kolumny" ? 3 : 0);
    expect(await page.locator(".lead-base-materials").innerText()).toBe(commonMaterials);
    const cvPending = page.waitForEvent("download");
    await page.getByRole("link", { name: "Pobierz CV", exact: true }).click();
    const cvDownload = await cvPending;
    expect(cvDownload.suggestedFilename()).toBe("CV-L1.txt");
    expect(await readFile((await cvDownload.path())!, "utf8")).toBe(cvText);
    await page.setViewportSize({ width: 320, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await page.setViewportSize({ width: 1440, height: 1000 });
  }
  await page.reload();
  await expect(page.getByRole("button", { name: "Obok siebie", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.goto("/#/auth/sign-in");
  await page.getByRole("button", { name: "Wejdź jako Anna Kowalska" }).click();
  await page.goto(route);
  await expect(page.getByText("Ten widok jest dostępny dla pracodawcy.")).toBeVisible();
});

test("settings can be cancelled and each decision requires a note", async ({ page }) => {
  await page.goto("/#/auth/sign-in");
  await page.getByRole("button", { name: "Wejdź jako Karolina Wiśniewska" }).click();
  await page.goto(route);
  await page.getByRole("button", { name: "Widok początkowy" }).click();
  await page.getByRole("button", { name: setup }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Ustawienia sesji testowej" }),
  ).toBeFocused();
  await expect(page.getByRole("heading", { name: "Porównanie zgłoszenia z ofertą" })).toHaveCount(
    0,
  );
  await expect(page.getByRole("heading", { name: "Załączone CV" })).toHaveCount(0);
  await page.getByRole("button", { name: "Anuluj", exact: true }).click();
  await expect(page.getByRole("button", { name: setup })).toBeFocused();
  await expect(page.getByRole("button", { name: "Widok początkowy" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.getByRole("button", { name: setup }).click();
  await page.getByRole("button", { name: "Rozpocznij sesję" }).click();
  await expect(page.getByRole("heading", { name: "Klara Wysocka" })).toBeFocused();
  await expect(page.locator(".lead-answers")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Załączone CV" })).toBeVisible();
  const note = page.getByLabel("Notatka do decyzji (wymagana)");
  await expect(note).toHaveCount(0);
  await page.getByRole("button", { name: "Zaproś", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Zapisana decyzja: Zaproś" })).toBeFocused();
  await expect(note).toBeVisible();
  await page.getByRole("button", { name: "Następne zgłoszenie" }).click();
  await expect(note).toBeFocused();
  await note.fill("   ");
  await page.getByRole("button", { name: "Zakończ wcześniej" }).click();
  await expect(page.getByRole("alertdialog")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Klara Wysocka" })).toBeVisible();
  await note.fill("W CV wskazano doświadczenie przy usprawnianiu procesów.");
  await page.getByRole("button", { name: "Następne zgłoszenie" }).click();

  await expect(page.locator(".lead-materials-kolumny")).toBeVisible();
  await page.getByRole("button", { name: "Wstrzymaj decyzję" }).click();
  await note.fill("Przygotował estymację. Kto zatwierdził zmianę?");
  await page.getByRole("button", { name: "Następne zgłoszenie" }).click();
  await page.getByRole("button", { name: "Pomiń zgłoszenie" }).click();
  await page.getByRole("button", { name: "Nie zapraszaj" }).click();
  await note.fill("CV nie pokazuje samodzielnych decyzji wdrożeniowych.");
  await page.getByRole("button", { name: "Zakończ sesję", exact: true }).click();

  const pending = page.waitForEvent("download");
  await page.getByRole("button", { name: "Pobierz obserwacje" }).click();
  const download = await pending;
  expect(download.suggestedFilename()).toBe("E-LEAD-03-r4-P01.json");
  const exported = JSON.parse(await readFile((await download.path())!, "utf8"));
  expect(exported.experiment).toBe("E-LEAD-03");
  expect(exported.protocolRevision).toBe(4);
  expect(exported.treatment).toBe("kolumny");
  expect(exported.observations).toEqual([
    {
      caseId: "L1",
      layout: "poczatkowy",
      decision: "invite",
      note: "W CV wskazano doświadczenie przy usprawnianiu procesów.",
      status: "completed",
    },
    {
      caseId: "L2",
      layout: "kolumny",
      decision: "hold",
      note: "Przygotował estymację. Kto zatwierdził zmianę?",
      status: "completed",
    },
    { caseId: "L4", layout: "kolumny", decision: null, note: "", status: "skipped" },
    {
      caseId: "L3",
      layout: "poczatkowy",
      decision: "decline",
      note: "CV nie pokazuje samodzielnych decyzji wdrożeniowych.",
      status: "completed",
    },
  ]);
});
