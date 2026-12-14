import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

// shortcut: Uses the existing Playwright install; add a devDependency when CI runs this check.
const playwrightPath = createRequire(import.meta.url).resolve(
  "playwright-core",
  {
    paths: [process.cwd(), homedir()],
  }
);
const { default: playwright } = await import(
  pathToFileURL(playwrightPath).href
);
const browser = await playwright.chromium.launch();
const url = process.argv[2] || "http://127.0.0.1:3000";

function rgb(value) {
  assert(value.startsWith("rgb"), `Expected an RGB color: ${value}`);
  return value.match(/[\d.]+/g).map(Number);
}

function contrast(first, second) {
  const luminance = (color) =>
    color.slice(0, 3).reduce((sum, channel, index) => {
      const value = channel / 255;
      return (
        sum +
        [0.2126, 0.7152, 0.0722][index] *
          (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
      );
    }, 0);
  const [dark, light] = [luminance(first), luminance(second)].sort(
    (a, b) => a - b
  );
  return (light + 0.05) / (dark + 0.05);
}

assert.equal(contrast([255, 255, 255], [0, 0, 0]), 21);
assert.equal(contrast([31, 92, 69], [31, 92, 69]), 1);

try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  assert.equal(
    (await page.goto(url, { waitUntil: "networkidle" })).status(),
    200
  );

  const triggers = page.locator(".ws-accordion-trigger");
  const panel = page.locator(".ws-stage");
  const frame = page.locator(".ws-frame");
  assert.equal(await triggers.count(), 4);
  assert.deepEqual(await page.locator(".ws-module-title").allTextContents(), [
    "Ringkasan & upacara",
    "Banten & sarana",
    "Tugas & checklist",
    "Anggaran & vendor",
  ]);
  assert.equal(
    await page.locator('.ws-accordion-trigger[aria-expanded="true"]').count(),
    1
  );
  await panel.scrollIntoViewIfNeeded();
  const height = (await frame.boundingBox()).height;
  await triggers.first().focus();
  await page.keyboard.press("End");
  await page.waitForFunction(
    () =>
      document.querySelector(
        ".ws-accordion-item:last-child .ws-accordion-trigger"
      ) === document.activeElement
  );
  assert(await triggers.last().evaluate((el) => el === document.activeElement));
  assert.equal(await triggers.first().getAttribute("aria-expanded"), "true");
  await page.keyboard.press("Space");
  await page.waitForFunction(() =>
    document
      .querySelector(".ws-screenshot")
      ?.getAttribute("alt")
      ?.includes("Anggaran & Biaya")
  );
  assert.equal(await triggers.last().getAttribute("aria-expanded"), "true");
  assert(await triggers.last().evaluate((el) => el === document.activeElement));
  assert.equal(
    await panel.getAttribute("aria-label"),
    "Pratinjau Anggaran & vendor"
  );
  const contentId = await triggers.last().getAttribute("aria-controls");
  assert(
    (await page.locator(`[id="${contentId}"]`).textContent()).includes(
      "Porsi Purusa-Pradana"
    )
  );
  assert.equal(
    await page.locator(".ws-cta").getAttribute("href"),
    "/workspace/demo/budget"
  );
  assert(Math.abs((await frame.boundingBox()).height - height) < 1);

  await page.keyboard.press("Home");
  await page.keyboard.press("Enter");
  await page.waitForFunction(() =>
    document
      .querySelector(".ws-screenshot")
      ?.getAttribute("alt")
      ?.includes("Ringkasan")
  );
  assert.equal(await triggers.first().getAttribute("aria-expanded"), "true");
  await page.keyboard.press("Enter");
  assert.equal(await triggers.first().getAttribute("aria-expanded"), "true");
  await page.keyboard.press("ArrowDown");
  assert(await triggers.nth(1).evaluate((el) => el === document.activeElement));
  await page.keyboard.press("Enter");
  await triggers.nth(2).click();
  await page.waitForFunction(() =>
    document
      .querySelector(".ws-screenshot")
      ?.getAttribute("alt")
      ?.includes("Tugas & Checklist")
  );
  assert.equal(
    await page.locator(".ws-cta").getAttribute("href"),
    "/workspace/demo/tasks"
  );
  assert.equal(await panel.locator("img").count(), 1);
  assert.equal(
    await page.locator('.ws-accordion-trigger[aria-expanded="true"]').count(),
    1
  );
  assert.equal(
    await page.locator(".ws-carousel-controls, .ws-dots").count(),
    0
  );

  await page.emulateMedia({ reducedMotion: "reduce" });
  await triggers.first().click();
  await page.waitForFunction(() =>
    document
      .querySelector(".ws-screenshot")
      ?.getAttribute("alt")
      ?.includes("Ringkasan")
  );
  assert.equal(
    await frame
      .locator(":scope > div")
      .evaluate((el) => getComputedStyle(el).transform),
    "none"
  );
  assert.equal(await page.locator(".ws-accordion-content:visible").count(), 1);
  assert.equal(
    await triggers.first().evaluate((el) => getComputedStyle(el).opacity),
    "1"
  );
  for (const index of [1, 2, 3, 0]) {
    await triggers.nth(index).click();
    const href = await frame.getAttribute("href");
    await page.waitForFunction(
      (src) =>
        document.querySelector(".ws-screenshot")?.getAttribute("src") === src,
      href
    );
    const image = page.locator(".ws-screenshot");
    await image.evaluate((el) => el.decode());
    const source = await image.evaluate((el) => ({
      width: el.naturalWidth,
      height: el.naturalHeight,
      url: el.currentSrc,
    }));
    assert.equal(source.width, 2880);
    assert.equal(source.height, 1800);
    assert(!source.url.includes("/_next/image"));
    assert.equal(new URL(source.url).pathname, href);
  }
  assert.equal(await frame.getAttribute("target"), "_blank");
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    const layout = await page.evaluate(() => {
      const left = (selector) =>
        document.querySelector(selector).getBoundingClientRect().left;
      return {
        showcase: left(".ws-heading"),
        steps: left(".ck-header-left h2"),
        faq: left(".faq-intro h2"),
        hero: left(".hero"),
        footer: left(".marketing-closing"),
        sectionLeft: left(".showcase--real"),
        sectionRight:
          innerWidth -
          document.querySelector(".showcase--real").getBoundingClientRect()
            .right,
      };
    });
    assert(Math.abs(layout.steps - layout.showcase) < 1);
    assert(Math.abs(layout.faq - layout.showcase) < 1);
    assert.equal(layout.hero, width === 390 ? 12 : 24);
    assert.equal(layout.footer, width === 390 ? 12 : 32);
    assert.equal(layout.sectionLeft, width === 390 ? 12 : 64);
    assert.equal(layout.sectionRight, width === 390 ? 12 : 64);
    const renderedWidth = (await page.locator(".ws-screenshot").boundingBox())
      .width;
    assert(
      2880 >= renderedWidth * 2,
      "Preview must have enough source pixels for a 2x display"
    );
    const titleLefts = await page
      .locator(".ws-module-title")
      .evaluateAll((elements) =>
        elements.map((el) => el.getBoundingClientRect().left)
      );
    assert(titleLefts.every((left) => Math.abs(left - titleLefts[0]) < 1));
    assert.equal(
      await page
        .locator('.ws-accordion-content[data-state="open"]')
        .evaluate((el) => getComputedStyle(el).animationName),
      "none"
    );
    await page.evaluate(() => scrollTo(0, 0));
    await page.evaluate(() => document.fonts.ready);
    // Measure the rendered photo and overlay with foreground content hidden.
    const mask = await page.addStyleTag({
      content:
        ".hero-copy, .hero-trust, .landing-navbar { visibility: hidden !important; }",
    });
    let samples;
    try {
      const backdrop = await page.locator(".hero").screenshot({ scale: "css" });
      samples = await page.evaluate(async (png) => {
        const image = new Image();
        image.src = `data:image/png;base64,${png}`;
        await image.decode();
        const canvas = document.createElement("canvas");
        canvas.width = image.width;
        canvas.height = image.height;
        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0);
        const pixels = context.getImageData(
          0,
          0,
          canvas.width,
          canvas.height
        ).data;
        const hero = document.querySelector(".hero").getBoundingClientRect();
        const brightest = (rects) => {
          const channels = [0, 0, 0];
          for (const rect of rects) {
            for (
              let y = Math.max(0, Math.floor(rect.top - hero.top));
              y < Math.min(canvas.height, Math.ceil(rect.bottom - hero.top));
              y++
            ) {
              for (
                let x = Math.max(0, Math.floor(rect.left - hero.left));
                x < Math.min(canvas.width, Math.ceil(rect.right - hero.left));
                x++
              ) {
                const offset = (y * canvas.width + x) * 4;
                for (let channel = 0; channel < 3; channel++)
                  channels[channel] = Math.max(
                    channels[channel],
                    pixels[offset + channel]
                  );
              }
            }
          }
          return channels;
        };
        const regions = [];
        for (const selector of [
          ".hero-kicker",
          ".hero h1",
          ".hero h1 em",
          ".hero-subtitle",
          ".hero-copy small",
          ".hero-trust",
          ".floating-nav-menu a",
        ]) {
          for (const element of document.querySelectorAll(selector)) {
            if (!element.getClientRects().length) continue;
            const range = document.createRange();
            range.selectNodeContents(element);
            const style = getComputedStyle(element);
            const large =
              parseFloat(style.fontSize) >= 24 ||
              (parseFloat(style.fontSize) >= 18.667 &&
                parseFloat(style.fontWeight) >= 700);
            regions.push({
              selector,
              color: style.color,
              minimum: large ? 3 : 4.5,
              background: brightest(range.getClientRects()),
            });
          }
        }
        const button = document
          .querySelector(".hero-secondary")
          .getBoundingClientRect();
        return {
          regions,
          focusBackdrop: brightest([
            {
              left: button.left - 8,
              top: button.top - 8,
              right: button.right + 8,
              bottom: button.bottom + 8,
            },
          ]),
        };
      }, backdrop.toString("base64"));
    } finally {
      await mask.evaluate((el) => el.remove());
    }
    const heroContrasts = [];
    for (const { selector, color, background, minimum } of samples.regions) {
      const ratio = contrast(rgb(color), background);
      assert(
        ratio >= minimum,
        `${selector}: ${ratio.toFixed(2)}:1, needs ${minimum}:1`
      );
      heroContrasts.push({ ratio, minimum });
    }
    for (const link of await page.locator(".hero-cta-group > a").all()) {
      for (const hover of [false, true]) {
        if (hover) await link.hover();
        else await page.mouse.move(0, 0);
        await page.waitForTimeout(250);
        const colors = await link.evaluate((el) => {
          const style = getComputedStyle(el);
          return [style.color, style.backgroundColor];
        });
        const [foreground, background] = colors.map(rgb);
        const alpha = background[3] ?? 1;
        const composite = background
          .slice(0, 3)
          .map(
            (channel, index) =>
              channel * alpha + samples.focusBackdrop[index] * (1 - alpha)
          );
        const ratio = contrast(foreground, composite);
        assert(ratio >= 4.5, `CTA hover=${hover}: ${ratio.toFixed(2)}:1`);
      }
    }
    await page.locator(".hero-cta-group > a").first().focus();
    await page.keyboard.press("Tab");
    const focus = await page.locator(".hero-secondary").evaluate((el) => {
      const style = getComputedStyle(el);
      return {
        color: style.outlineColor,
        style: style.outlineStyle,
        width: parseFloat(style.outlineWidth),
      };
    });
    assert.equal(focus.style, "solid");
    assert(focus.width >= 2);
    assert(contrast(rgb(focus.color), samples.focusBackdrop) >= 3);
    await page.locator(".hero-secondary").evaluate((el) => el.blur());
    await page.mouse.move(0, 0);
    console.log(
      `Hero ${width}px: normal text >= ${Math.min(...heroContrasts.filter((item) => item.minimum === 4.5).map((item) => item.ratio)).toFixed(2)}:1, large text >= ${Math.min(...heroContrasts.filter((item) => item.minimum === 3).map((item) => item.ratio)).toFixed(2)}:1, CTA normal/hover >= 4.5:1, focus >= 3:1.`
    );
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth
      )
    );
    await page.locator(".showcase--real").screenshot({
      path: join(tmpdir(), `patemon-showcase-accordion-${width}.png`),
    });
    const grid = page.locator(".duo-balance-grid");
    assert.equal(await grid.locator(":scope > a").count(), 2);
    assert.equal(
      await grid.evaluate(
        (el) => getComputedStyle(el).gridTemplateColumns.split(" ").length
      ),
      width === 390 ? 1 : 2
    );
    await grid.screenshot({
      path: join(tmpdir(), `patemon-bento-${width}.png`),
    });
    assert.equal(
      await grid.locator("img").getAttribute("alt"),
      "Meja resepsi dengan dekorasi bunga dan tempat duduk untuk tamu"
    );
    assert.equal(await page.locator(".plans > article").count(), 2);
    assert.equal(await page.locator(".plan:not(.premium) li").count(), 8);
    assert.equal(await page.locator(".plan.premium li").count(), 14);
    assert(
      (await page.locator(".plan:not(.premium)").textContent()).includes(
        "Ekspor CSV"
      )
    );
    assert.equal(
      await page.getByText("Contoh Slot Testimoni", { exact: true }).count(),
      0
    );
    await page.evaluate(() => scrollTo(0, 0));
    await page.screenshot({
      path: join(tmpdir(), `patemon-landing-ui-${width}.png`),
      fullPage: true,
    });
  }
  assert.deepEqual(errors, []);

  const staticPage = await browser.newPage({ javaScriptEnabled: false });
  assert.equal(
    (await staticPage.goto(url, { waitUntil: "domcontentloaded" })).status(),
    200
  );
  assert(
    (await staticPage.locator(".hero h1").textContent()).includes(
      "Pawiwahan Hindu Bali."
    )
  );
  assert.equal(await staticPage.locator(".duo-balance-grid > a").count(), 2);
  assert.equal(await staticPage.locator(".ws-frame img").count(), 1);
  for (const [width, height] of [
    [1440, 900],
    [1886, 866],
    [1366, 768],
    [1024, 600],
    [390, 900],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto(new URL("/login?redirectTo=%2Fworkspaces", url).href, {
      waitUntil: "networkidle",
    });
    await page.waitForFunction(
      () => document.querySelectorAll("#email").length === 1
    );
    const root = page.locator('[data-auth-mode="login"]');
    assert.equal(await root.count(), 1);
    assert.equal(
      await page.locator('input[name="redirectTo"]').inputValue(),
      "/workspaces"
    );
    assert.equal(
      await page.locator("#email").getAttribute("autocomplete"),
      "email"
    );
    assert.equal(
      await page.locator("#password").getAttribute("autocomplete"),
      "current-password"
    );
    assert((await page.locator("#email").boundingBox()).height >= 48);
    await page.locator("#email").focus();
    await page.keyboard.press("Tab");
    assert.equal(
      await page.locator(":focus").getAttribute("href"),
      "/reset-password"
    );
    await page.keyboard.press("Tab");
    assert.equal(await page.locator(":focus").getAttribute("id"), "password");
    const colors = await page
      .locator('button[type="submit"]')
      .evaluate((el) => {
        const style = getComputedStyle(el);
        return [style.color, style.backgroundColor];
      });
    assert(
      contrast(...colors.map(rgb)) >= 4.5,
      "Login button needs AA contrast"
    );
    assert.equal(
      await root.locator(".login-showcase").isVisible(),
      width >= 1024
    );
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth
      )
    );
    if (width >= 1024) {
      assert(
        await page.evaluate(
          () => document.documentElement.scrollHeight <= innerHeight
        ),
        `Login scrolls at ${width}x${height}`
      );
      for (const selector of [
        'a[href="/register"]',
        ".login-feature-list",
        ".login-adat-note",
        'button[type="submit"]',
      ]) {
        const bounds = await page.locator(selector).boundingBox();
        assert(
          bounds.y >= 0 && bounds.y + bounds.height <= height,
          `${selector} outside viewport`
        );
      }
    }
    await page.screenshot({
      path: join(tmpdir(), `patemon-login-${width}.png`),
      fullPage: true,
    });
  }
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(new URL("/privacy", url).href, {
      waitUntil: "networkidle",
    });
    assert.equal(await page.locator("main").count(), 1);
    assert.equal(await page.locator(".landing-navbar").count(), 1);
    assert.equal(await page.locator("footer").count(), 1);
    const navbarBounds = await page.locator(".landing-navbar").boundingBox();
    const footerBounds = await page
      .locator(".marketing-closing--simple")
      .boundingBox();
    assert(Math.abs(navbarBounds.x - footerBounds.x) < 1);
    assert(Math.abs(navbarBounds.width - footerBounds.width) < 1);
    assert.equal(navbarBounds.x, 0);
    assert.equal(navbarBounds.width, width);
    const backBounds = await page.locator(".privacy-back").boundingBox();
    assert(
      backBounds.y >= navbarBounds.y + navbarBounds.height + 20,
      "Privacy back link must not sit beneath navbar"
    );
    assert.equal(
      await page.locator(".marketing-closing .closing-actions").count(),
      0
    );
    assert.equal(await page.locator(".privacy-policy-card").count(), 4);
    assert.equal(
      await page.locator(".landing-navbar").getAttribute("data-floating"),
      "true"
    );
    assert(
      Math.abs(
        (await page.locator(".privacy-main").boundingBox()).x -
          (width === 1440 ? 64 : 12)
      ) < 1
    );
    await page.locator(".privacy-back").focus();
    assert.equal(await page.locator(":focus").getAttribute("href"), "/");
    assert(
      (await page
        .locator(".privacy-back")
        .evaluate((el) => parseFloat(getComputedStyle(el).outlineWidth))) >= 2
    );
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth
      )
    );
    await page.screenshot({
      path: join(tmpdir(), `patemon-privacy-${width}.png`),
      fullPage: true,
    });
  }
  await page.goto(new URL("/faq", url).href, { waitUntil: "networkidle" });
  assert.equal(await page.locator(".help-question").count(), 10);
  const question = page.locator(".help-question").first();
  await question.locator("summary").focus();
  await page.keyboard.press("Enter");
  assert.equal(await question.getAttribute("open"), null);
  await page.keyboard.press("Space");
  assert.notEqual(await question.getAttribute("open"), null);
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  );
  await page.goto(new URL("/workspace/demo", url).href, {
    waitUntil: "networkidle",
  });
  assert.equal(
    await page
      .locator('[data-public-page="workspaces"], [data-auth-mode="login"]')
      .count(),
    0
  );
  assert.deepEqual(errors, []);
  console.log(
    "PASS: accordion keyboard navigation/activation, HD previews, margins, reduced motion, responsive bento/pricing, login keyboard/AA/redirect, dashboard route scope, no overflow/errors, server-rendered HTML."
  );
} finally {
  await browser.close();
}
