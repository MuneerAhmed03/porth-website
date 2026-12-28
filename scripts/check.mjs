import { chromium } from "playwright";
import assert from "node:assert/strict";
import sharp from "sharp";
const browser = await chromium.launch({ executablePath: process.env.CHROME });
try {
  const page = await browser.newPage({
    permissions: ["clipboard-read", "clipboard-write"],
    reducedMotion: "reduce",
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  for (const width of [1440, 768, 741, 390, 320]) {
    await page.setViewportSize({ width, height: 950 });
    await page.goto(process.argv[2] || "http://localhost:4287", {
      waitUntil: "networkidle",
    });
    await page.evaluate(() => document.fonts.ready);
    await page.locator(".diagram").evaluate((image) => image.decode());
    assert.equal(
      await page.locator(".prompt code").textContent(),
      "Run npm install porth-core && npx porth skill install in this project, read the SKILL.md path it prints, and use Porth to build my Android APK.",
    );
    assert.match(
      await page.locator("h1").textContent(),
      /From your chat to your home screen/,
    );
    assert.equal(await page.locator('a[href*="skills/"]').count(), 0);
    const commands = await page.locator(".guide .cmd code").allTextContents();
    for (const command of [
      "npm install porth-core",
      "npx porth build",
      "npx porth skill print",
      "npx porth skill install --global",
      "npx porth skill install --agent claude",
      "npx porth skill install --agent codex",
      "npx porth dev",
      "npx porth dev-build",
      "npx porth drizzle bundle",
    ])
      assert(commands.includes(command));
    assert.doesNotMatch(
      await page.locator("main").innerText(),
      /porth-cli|alias|@npm:|npm install porth(?!-core)|--no-pull|v0\.1\.0|porth-storage-layer-vite|Get the skill/,
    );
    assert.match(
      await page.locator('meta[name="description"]').getAttribute("content"),
      /built in chat/,
    );
    assert.deepEqual(await page.locator("#data pre code").allTextContents(), [
      "import { Storage, DB } from 'porth-core'",
      "import { createPorthDrizzle } from 'porth-core/drizzle'",
    ]);
    await sharp(await page.screenshot())
      .resize(Math.min(width, 950))
      .toFile("/tmp/porth-" + width + ".png");
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    for (const link of await page
      .locator('nav a[href^="#"], .actions a, footer a')
      .all()) {
      const anchor = await link.getAttribute("href");
      assert.equal(await page.locator(anchor).count(), 1);
      await link.click();
      assert(page.url().endsWith(anchor));
    }
    await page.locator(".start").click();
    assert(page.url().endsWith("#setup"));
    for (const cmd of await page.locator(".cmd").all()) {
      await cmd.locator("button").click();
      assert.equal(
        await page.evaluate(() => navigator.clipboard.readText()),
        await cmd.locator("code").textContent(),
      );
    }
  }
  assert.deepEqual(errors, []);
  console.log("Layouts, navigation and copy buttons passed");
} finally {
  await browser.close();
}
