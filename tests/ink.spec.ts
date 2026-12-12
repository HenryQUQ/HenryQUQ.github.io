import { expect, test } from "@playwright/test";

test("Henry's face and the city bus leave the text and focus in place", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.clock.install({ time: new Date("2026-12-12T18:59:00Z") });
  await page.goto("/");
  const name = page.getByRole("button", { name: /HenryQUQ/ });
  const bus = page.getByRole("button", { name: /bus across Birmingham/ });
  const text = page.locator(".hero-lede");
  const face = name.locator(".quq");
  const drawing = bus.locator(".city-bus");
  await expect(name).toBeEnabled();
  await expect(bus.locator(".sky-birds")).toBeVisible();
  await expect(face).toBeHidden();
  await expect(drawing).toBeHidden();
  await page.evaluate(() => document.fonts.ready);
  await page
    .locator(".hero-intro")
    .evaluate((node) =>
      Promise.all(
        node.getAnimations().map((animation) => animation.finished),
      ).then(() => undefined),
    );
  const before = await text.boundingBox();
  await name.press("Enter");
  await expect(face).toBeVisible();
  await expect(name).toBeFocused();
  await bus.press("Space");
  await expect(drawing).toBeVisible();
  await expect(bus).toBeFocused();
  expect(await text.boundingBox()).toEqual(before);
  expect(await page.evaluate(() => document.body.scrollWidth)).toBe(320);
  await page.clock.fastForward(3_000);
  await expect(drawing).toBeHidden();
  await expect(face).toBeHidden();
  await page.clock.fastForward(57_000);
  await expect(page.locator(".birmingham time")).toHaveText("19:00");
  await expect(bus.locator(".moonlight")).toBeVisible();
  await expect(bus.locator(".sky-birds")).toHaveCount(0);
});

test("the egret borrows its colours only from the fully revealed result", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#research");
  const feathers = page.locator(".egret-feathers");
  const slider = page.locator(".visualsplit-scrubber");
  await expect(slider).toBeEnabled();
  const ink = await feathers.evaluate((shape) => getComputedStyle(shape).color);
  await slider.press("Home");
  await expect(feathers).toHaveCSS("color", "rgb(182, 53, 48)");
  await slider.press("ArrowRight");
  await expect(feathers).toHaveCSS("color", ink);
  await slider.press("Home");
  await page.getByRole("tab", { name: "Light", exact: true }).click();
  await expect(feathers).toHaveCSS("color", ink);
  await page.getByRole("button", { name: /egret go fishing/ }).click();
  await expect(page.locator(".egret .catch")).toBeVisible();
  await expect(feathers).toHaveCSS("animation-name", "none");
  await expect(
    page.getByRole("tab", { name: "Light", exact: true }),
  ).toHaveAttribute("aria-selected", "true");
});

test.describe("on a touch screen", () => {
  test.use({
    viewport: { width: 320, height: 800 },
    hasTouch: true,
  });

  test("the paper plane leaves a letter on just the first print and never navigates", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/#contact");
    const plane = page.getByRole("button", { name: /Send a paper plane/ });
    const letter = page.locator(".airmail");
    await expect(letter).toBeHidden();
    await plane.tap();
    await expect(plane).toHaveAttribute("aria-pressed", "true");
    await expect(plane.locator(".heart-trail")).toBeVisible();
    await expect(plane.locator(".plane")).toHaveCSS("animation-name", "none");
    await expect(page).toHaveURL(/#contact$/);
    await expect(page.locator(".contact-email")).toBeInViewport();
    await page.locator(".site-footer").getByText("Back to top").tap();
    await expect(letter).toBeInViewport();
    await expect(page.locator(".ink-trace")).toHaveCSS(
      "animation-name",
      "none",
    );
    await page.locator(".turn-print").tap();
    await expect(letter).toBeHidden();
    await expect(page.locator(".night-sky")).toBeVisible();
    await page.getByRole("button", { name: "Previous portrait" }).tap();
    await expect(letter).toBeVisible();
    await plane.tap();
    await expect(plane).toHaveAttribute("aria-pressed", "false");
    await expect(letter).toBeHidden();
    await expect(page.locator(".pen-rays .rays")).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(320);
  });
});
