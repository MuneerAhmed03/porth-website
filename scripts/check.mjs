import { chromium } from "playwright";
import assert from "node:assert/strict";
import sharp from "sharp";

const baseUrl = (process.argv[2] || "http://localhost:4287").replace(/\/$/, "");
const setupPrompt =
  "Turn this project into an Android app using Porth. Run npm install porth-core && npx porth skill install, read the installed skill, and follow its instructions to build my app.";
const screenshotDir = process.env.SCREENSHOT_DIR || "/tmp";
const widths = [1440, 1024, 768, 741, 390, 320];

const browser = await chromium.launch({ executablePath: process.env.CHROME });
try {
  const page = await browser.newPage({
    permissions: ["clipboard-read", "clipboard-write"],
    reducedMotion: "reduce",
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`);
  });

  // Homepage checks across desktop, tablet, and mobile viewports
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.locator(".diagram").evaluate((image) => image.decode());

    // Header order
    const navLabels = (
      await page.locator("header nav a").allTextContents()
    ).map((t) => t.trim());
    assert.deepEqual(navLabels, [
      "Examples",
      "How it works",
      "Docs",
      "GitHub",
      "Get started",
    ]);

    // Footer order
    const footerLabels = (
      await page.locator("footer .footer-links a").allTextContents()
    ).map((t) => t.trim());
    assert.deepEqual(footerLabels, ["Docs", "GitHub", "npm"]);

    // Hero copy and buttons
    assert.match(
      await page.locator("h1").textContent(),
      /From your chat\s*to your home screen\./,
    );
    assert.match(
      await page.locator(".hero p").textContent(),
      /Claude, Codex/,
    );
    assert.equal(
      await page.locator(".hero .start").getAttribute("href"),
      "#setup",
    );
    assert.equal(
      await page.locator('.hero a:has-text("See how it works")').getAttribute("href"),
      "#how",
    );

    // Benefits copy check (no reading journal specifics in benefits section)
    const benefitsText = await page.locator(".features").innerText();
    assert.match(benefitsText, /Works offline/);
    assert.match(benefitsText, /Stored on your device/);
    assert.match(benefitsText, /Always yours to change/);
    assert.doesNotMatch(benefitsText, /reading|chapter|book/i);

    // Examples: 3 cards with Copy prompt buttons
    assert.equal(await page.locator(".example-card").count(), 3);
    assert.equal(await page.locator(".copy-prompt").count(), 3);

    // Prerequisites appear before the setup prompt in DOM order
    const prereqsBeforePrompt = await page.evaluate(() => {
      const prereqs = document.querySelector(".prereqs");
      const prompt = document.querySelector(".prompt");
      return Boolean(
        prereqs &&
          prompt &&
          (prereqs.compareDocumentPosition(prompt) &
            Node.DOCUMENT_POSITION_FOLLOWING),
      );
    });
    assert(prereqsBeforePrompt, "Prerequisites must appear before setup prompt");
    assert.equal(await page.locator(".prereqs a").getAttribute("href"), "/docs#prerequisites");

    // Exact main prompt
    assert.equal(await page.locator(".prompt code").textContent(), setupPrompt);

    // Terminal section stays focused
    const terminalCommands = await page
      .locator("#terminal .cmd code")
      .allTextContents();
    assert.deepEqual(terminalCommands, [
      "npm install porth-core",
      "npx porth build",
    ]);
    assert.match(await page.locator("#terminal").innerText(), /dist\/app\.apk/);

    // No stale commands or Drizzle guide leaked onto homepage
    assert.doesNotMatch(
      await page.locator("main").innerText(),
      /@npm:|npm install porth(?!-core)|--no-pull|v0\.1\.0|porth-storage-layer-vite|Get the skill|createPorthDrizzle|drizzle-kit|adb install/,
    );
    assert.equal(await page.locator('a[href*="skills/"]').count(), 0);

    // FAQ accordion check
    const faqCount = await page.locator("#faq details").count();
    assert.equal(faqCount, 10);

    // Zero horizontal overflow
    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    assert(
      overflow.scrollWidth <= overflow.innerWidth,
      `Horizontal overflow on / at ${width}px: ${overflow.scrollWidth} > ${overflow.innerWidth}`,
    );

    if ([1440, 768, 390, 320].includes(width)) {
      await sharp(await page.screenshot())
        .resize(Math.min(width, 950))
        .toFile(`${screenshotDir}/porth-home-${width}.png`);
    }

    // Internal hash navigation on homepage
    for (const anchor of ["#examples", "#how", "#setup"]) {
      await page.locator(`header a[href="${anchor}"], .hero a[href="${anchor}"]`).first().click();
      assert(page.url().endsWith(anchor), `Expected ${anchor}, got ${page.url()}`);
    }

    // Copy buttons (setup prompt + terminal commands)
    for (const cmd of await page.locator(".cmd").all()) {
      await cmd.locator("button").click();
      assert.equal(
        await page.evaluate(() => navigator.clipboard.readText()),
        await cmd.locator("code").textContent(),
      );
      assert.equal(await cmd.locator('span[role="status"]').textContent(), "Copied");
    }

    // Example Copy prompt buttons
    for (const exId of ["expense", "workout", "reading"]) {
      const btn = page.locator(`.copy-prompt[data-example="${exId}"]`);
      await btn.click();
      const copied = await page.evaluate(() => navigator.clipboard.readText());
      assert.match(copied, /npm install porth-core && npx porth skill install/);
      assert.match(copied, /read the installed skill/);
      assert.equal(await btn.locator(".copy-text").textContent(), "Copied");
    }

    // Toggle first and second FAQ items to verify accordion works
    for (let i = 0; i < faqCount; i++) {
      const item = page.locator("#faq details").nth(i);
      assert.equal(await item.getAttribute("open"), null);
      await item.locator("summary").click();
      assert.notEqual(await item.getAttribute("open"), null);
      assert((await item.locator("p").innerText()).trim().length > 20);
      await item.locator("summary").click();
      assert.equal(await item.getAttribute("open"), null);
    }

    // Confirm license wording does not misclaim open source
    const licenseFaq = page.locator("#faq details").nth(1);
    await licenseFaq.locator("summary").click();
    assert.match(
      await licenseFaq.locator("p").innerText(),
      /do not declare a software license yet, so we don’t call it open source/i,
    );
    await licenseFaq.locator("summary").click();
  }

  // Dedicated /docs page checks
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(baseUrl + "/docs", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    assert.match(await page.locator("h1").textContent(), /Build with Porth/);
    for (const sectionId of [
      "#prerequisites",
      "#build",
      "#skill",
      "#development",
      "#signing",
      "#storage",
    ]) {
      assert.equal(await page.locator(sectionId).count(), 1);
    }

    const docsCommands = await page.locator(".cmd code").allTextContents();
    for (const command of [
      "colima start --arch x86_64 --vz-rosetta",
      "npx porth doctor",
      "npm install porth-core",
      "npx porth build",
      "adb install ./dist/app.apk",
      "npx porth skill install",
      "npx porth skill print",
      "npx porth skill install --global",
      "npx porth skill install --agent claude",
      "npx porth skill install --agent codex",
      "npx porth dev",
      "npx porth dev-build",
      "npm install drizzle-orm",
      "npm install -D drizzle-kit",
      "npx porth drizzle bundle",
    ]) {
      assert(docsCommands.includes(command), `Missing command on /docs: ${command}`);
    }

    assert.deepEqual(
      (await page.locator("#storage pre code").allTextContents()).map((s) =>
        s.trim(),
      ),
      [
        "import { Storage, DB } from 'porth-core'",
        "import { createPorthDrizzle } from 'porth-core/drizzle'",
      ],
    );

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    assert(
      overflow.scrollWidth <= overflow.innerWidth,
      `Horizontal overflow on /docs at ${width}px: ${overflow.scrollWidth} > ${overflow.innerWidth}`,
    );

    if ([1440, 390].includes(width)) {
      await sharp(await page.screenshot())
        .resize(Math.min(width, 950))
        .toFile(`${screenshotDir}/porth-docs-${width}.png`);
    }

    // Verify all copy buttons on /docs
    for (const cmd of await page.locator(".cmd").all()) {
      await cmd.locator("button").click();
      assert.equal(
        await page.evaluate(() => navigator.clipboard.readText()),
        await cmd.locator("code").textContent(),
      );
    }

    // Test navigating from /docs TOC anchors
    await page.locator('.docs-toc a[href="#signing"]').click();
    assert(page.url().endsWith("#signing"));
  }

  // Cross-page navigation: / -> /docs -> /#setup
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
  await page.locator('header nav a[href="/docs"]').click();
  await page.waitForURL("**/docs");
  await page.locator('header nav a[href="/#setup"]').click();
  await page.waitForURL("**/#setup");

  // Also check homepage word count stays tight
  const homeWords = await page.evaluate(() => {
    const main = document.querySelector("main");
    return main ? main.innerText.trim().split(/\s+/).length : 0;
  });
  console.log(`Homepage visible word count (FAQ collapsed): ${homeWords}`);
  console.log("Layouts, navigation, FAQ, docs and copy buttons passed");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
