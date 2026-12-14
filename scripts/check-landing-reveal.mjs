import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { pathToFileURL } from "node:url";

// shortcut: Uses an existing Playwright install; add a devDependency when CI runs this check.
const playwrightPath = createRequire(import.meta.url).resolve("playwright-core", {
  paths: [process.cwd(), homedir()],
});
const { default: playwright } = await import(pathToFileURL(playwrightPath).href);

(async () => {
  const browser = await playwright.chromium.launch();
  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "no-preference",
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(process.argv[2] || "http://localhost:3000", {
      waitUntil: "networkidle",
    });
    const sections = page.locator(".landing-stack > section");
    const count = await sections.count();
    assert(count > 0);
    await page.waitForFunction(
      () => document.querySelectorAll("section[data-scroll-reveal]").length > 0
    );
    assert.equal(await sections.last().evaluate((el) => getComputedStyle(el).opacity), "0");

    for (const section of await sections.all()) {
      await section.evaluate((el) => window.scrollBy({
        top: el.getBoundingClientRect().top - innerHeight + 96,
        behavior: "instant",
      }));
      await section.waitFor({ state: "visible" });
      await page.waitForFunction((el) => el.dataset.scrollReveal === "visible", await section.elementHandle());
      await page.waitForTimeout(700);
      assert.equal(await section.evaluate((el) => getComputedStyle(el).opacity), "1");
      assert.equal(await section.evaluate((el) => el.getAnimations()[0]?.playState), "finished");
      assert.deepEqual(await section.evaluate((el) => {
        const effect = el.getAnimations()[0].effect;
        return {
          duration: effect.getTiming().duration,
          from: effect.getKeyframes()[0].transform,
          to: effect.getKeyframes().at(-1).transform,
        };
      }), { duration: 600, from: "translateY(18px)", to: "translateY(0px)" });
    }

    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await sections.last().scrollIntoViewIfNeeded();
    assert.equal(await sections.last().evaluate((el) => el.getAnimations()[0]?.playState), "finished");

    await page.reload({ waitUntil: "networkidle" });
    await page.locator(".faq-card summary").last().focus();
    assert.equal(await page.locator("#faq").evaluate((el) => getComputedStyle(el).opacity), "1");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForFunction(() => !document.querySelector("section[data-scroll-reveal]"));
    assert(await sections.evaluateAll((els) => els.every((el) => getComputedStyle(el).opacity === "1")));
    assert(await sections.evaluateAll((els) => els.every((el) => getComputedStyle(el).transform === "none")));
    await page.emulateMedia({ reducedMotion: "no-preference" });
    assert.equal(await page.locator("section[data-scroll-reveal]").count(), 0);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload({ waitUntil: "networkidle" });
    await sections.last().scrollIntoViewIfNeeded();
    await page.waitForTimeout(750);
    assert.equal(await sections.last().evaluate((el) => getComputedStyle(el).opacity), "1");
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.reload({ waitUntil: "networkidle" });
    assert.equal(await page.locator("section[data-scroll-reveal]").count(), 0);
    assert(await sections.evaluateAll((els) => els.every((el) => getComputedStyle(el).opacity === "1")));
    assert.deepEqual(errors, []);
    console.log(`PASS: ${count} sections fade up 18px in 600ms once, keyboard focus, reduced motion, mobile, no overflow or page errors.`);
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
