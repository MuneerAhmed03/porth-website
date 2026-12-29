import { chromium } from "playwright";
import assert from "node:assert/strict";
import sharp from "sharp";

const baseUrl = (process.argv[2] || "http://localhost:4287").replace(/\/$/, "");
const skillUrl = "https://porth.nrdy.cc/skill";
const setupPrompt =
  "Turn this project into an Android app using Porth. Run npm install porth-core && npx porth skill install, read the installed skill, and follow its instructions to build my app.";
const prereqCopy =
  "Install Node.js and start Docker. Porth handles the Android build environment for you.";
const forbiddenCopy =
  /export(?!s, and automations\.)|download your source|share link|transfer automatically|starting from a chat|made in chat|apple silicon|amd64|x86_64|colima|rosetta|emulat|how much does porth cost|is porth open source|does it work with claude and codex|software license|the porth skill teaches your coding agent|to skip the shared cache volume|--builder-image|ghcr\.io\/muneerahmed03\/porth-builder|if your project isn’t set up with vite yet|open your project|@npm:|npm install porth(?!-core)|--no-pull|v0\.1\.0|porth-storage-layer-vite|get the skill/i;
const expectedFaqs = [
  "Do I need coding experience?",
  "Do I need to host my app anywhere?",
  "How do I update my app later?",
  "Does Porth send my app data anywhere?",
  "Are there offline limits?",
  "What about iOS?",
];
const screenshotDir = process.env.SCREENSHOT_DIR || "/tmp";
const widths = [1440, 1024, 768, 741, 412, 390, 320];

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

  // Collect all anchors and ids across both routes to check for broken anchors
  const pageIds = {};
  const pageLinks = {};

  // Homepage checks across desktop, tablet, and mobile viewports
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.locator(".diagram").evaluate((image) => image.decode());

    if (width === 1440) {
      pageIds["/"] = await page.evaluate(() =>
        Array.from(document.querySelectorAll("[id]")).map((el) => el.id),
      );
      pageLinks["/"] = await page.evaluate(() =>
        Array.from(document.querySelectorAll("a[href]")).map((a) =>
          a.getAttribute("href"),
        ),
      );
    }

    // Header order
    const navLabels = (
      await page.locator("header nav a").allTextContents()
    ).map((t) => t.trim());
    assert.deepEqual(navLabels, ["Docs", "GitHub", "Get started"]);
    assert.equal(
      await page.locator("header nav .nav-cta").getAttribute("href"),
      "#how",
    );

    // Header stays on a single vertically centered row with no clipping
    const headerAlignment = await page.evaluate(() => {
      const header = document.querySelector("header").getBoundingClientRect();
      const items = Array.from(
        document.querySelectorAll("header .brand, header nav a"),
      ).map((el) => {
        const r = el.getBoundingClientRect();
        return {
          text: el.textContent.trim(),
          centerY: r.top + r.height / 2,
          right: r.right,
          left: r.left,
        };
      });
      return { headerLeft: header.left, headerRight: header.right, items };
    });
    const refCenterY = headerAlignment.items[0].centerY;
    for (const item of headerAlignment.items) {
      assert(
        Math.abs(item.centerY - refCenterY) <= 3,
        `Header item "${item.text}" misaligned vertically at ${width}px (${item.centerY} vs ${refCenterY})`,
      );
      assert(
        item.left >= headerAlignment.headerLeft - 1 &&
          item.right <= headerAlignment.headerRight + 1,
        `Header item "${item.text}" overflows header bounds at ${width}px`,
      );
    }

    // Footer order and links
    const footerLabels = (
      await page.locator("footer .footer-links a").allTextContents()
    ).map((t) => t.trim());
    assert.deepEqual(footerLabels, [
      "Docs",
      "GitHub",
      "Skill",
      "MIT License",
      "npm",
    ]);
    assert.equal(
      await page.locator('footer .footer-links a:has-text("Skill")').getAttribute("href"),
      skillUrl,
    );
    assert.equal(
      await page.locator('footer .footer-links a:has-text("MIT License")').getAttribute("href"),
      "/license.txt",
    );

    // Hero copy, alt text, and buttons
    assert.match(
      await page.locator("h1").textContent(),
      /From your chat\s*to your home screen\./,
    );
    assert.equal(
      (await page.locator(".hero p").textContent()).trim(),
      "Take your agent’s artifacts beyond the chat window. Install them on Android. Use them offline. Keep your data on your device.",
    );
    assert.equal(await page.locator(".label").count(), 0);
    assert.doesNotMatch(
      await page.locator(".diagram").getAttribute("alt"),
      /made in chat|export/i,
    );
    assert.equal(
      await page.locator(".hero .start").getAttribute("href"),
      "#setup",
    );
    assert.equal(
      await page
        .locator('.hero a:has-text("See how it works")')
        .getAttribute("href"),
      "#how",
    );

    // Benefits copy check
    const benefitsText = await page.locator(".features").innerText();
    assert.equal(await page.locator('.features article:has(> svg[aria-hidden="true"])').count(), 3);
    assert.equal(await page.locator(".section-lead:has(+ .features)").innerText(), "Your data. Your structure. Your integrations.");
    assert.match(benefitsText, /Build with what you know/);
    assert.match(benefitsText, /Your data, your possibilities/);
    assert.match(benefitsText, /Always yours to change/);
    assert.doesNotMatch(benefitsText, /reading|chapter|book/i);

    // Examples: 3 cards with Copy prompt buttons and no subheading copy
    assert.equal(await page.locator("#examples .section-lead").count(), 0);
    assert.doesNotMatch(
      await page.locator("#examples").innerText(),
      /illustrative previews/i,
    );
    assert.equal(await page.locator(".example-card").count(), 3);
    assert.equal(await page.locator(".copy-prompt").count(), 3);

    // Exact prerequisite wording appears before the setup prompt
    assert.match(await page.locator(".prereqs").innerText(), new RegExp(prereqCopy.replace(".", "\\.")));
    const prereqsBeforePrompt = await page.evaluate(() => {
      const prereqs = document.querySelector(".prereqs");
      const prompt = document.querySelector(".prompt");
      return Boolean(
        prereqs &&
          prompt &&
          prereqs.compareDocumentPosition(prompt) &
            Node.DOCUMENT_POSITION_FOLLOWING,
      );
    });
    assert(prereqsBeforePrompt, "Prerequisites must appear before setup prompt");
    assert.equal(
      await page.locator(".prereqs a").getAttribute("href"),
      "/docs#prerequisites",
    );

    // Get started (#setup) targets the full setup section including heading & prerequisites
    assert.equal(
      (await page.locator("#setup h2").textContent()).trim(),
      "Let your agent do the work.",
    );
    assert.equal(await page.locator("#setup .prereqs").count(), 1);
    assert.equal(await page.locator("#setup .step-list li").count(), 3);

    // Step 1 and Step 2 updated wording
    assert.equal(
      (await page.locator("#setup li").first().locator("h3").textContent()).trim(),
      "Describe what you want to build",
    );
    assert.equal(
      (await page.locator("#setup li").first().locator("p").textContent()).trim(),
      "Tell your coding agent what your app should do. For example, ‘Build me a workout log that tracks my sets and reps.’",
    );
    assert.equal(
      (await page.locator("#setup li").nth(1).locator("p").first().textContent()).trim(),
      "Once your agent has built the app, paste this into the same conversation.",
    );

    // Subtle standalone SKILL line directly beneath the Step 2 prompt
    const stepAlt = page.locator("#setup li").nth(1).locator(".step-alt");
    assert.equal(await stepAlt.count(), 1);
    assert.equal(
      (await stepAlt.textContent()).replace(/\s+/g, " ").trim(),
      "Or give the SKILL directly to your agent.",
    );
    assert.equal(await stepAlt.locator("a").count(), 1);
    assert.equal(await stepAlt.locator("a").textContent(), "SKILL");
    assert.equal(await stepAlt.locator("a").getAttribute("href"), skillUrl);
    const promptBeforeAlt = await page.evaluate(() => {
      const prompt = document.querySelector("#setup li:nth-child(2) .prompt");
      const alt = document.querySelector("#setup li:nth-child(2) .step-alt");
      return Boolean(
        prompt &&
          alt &&
          prompt.compareDocumentPosition(alt) &
            Node.DOCUMENT_POSITION_FOLLOWING,
      );
    });
    assert(promptBeforeAlt, "Step 2 SKILL line must appear directly below the prompt");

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
    assert.equal(
      (await page.locator("#terminal p").first().textContent()).trim(),
      "Install npm packages in your Vite project.",
    );

    // No removed/stale text or Drizzle guide on homepage
    const homeBodyText = await page.evaluate(() => document.body.innerText);
    assert.doesNotMatch(homeBodyText, forbiddenCopy);
    assert.doesNotMatch(
      await page.locator("main").innerText(),
      /createPorthDrizzle|drizzle-kit|adb install/,
    );
    assert.equal(await page.locator('a[href*="skills/"]').count(), 0);
    assert.equal(await page.locator('a[href="/skills"]').count(), 0);

    // Metadata description check
    assert.doesNotMatch(
      await page.locator('meta[name="description"]').getAttribute("content"),
      forbiddenCopy,
    );

    // Remaining 6 FAQ items exact match
    const faqQuestions = (
      await page.locator("#faq details summary span").allTextContents()
    ).map((t) => t.trim());
    assert.deepEqual(faqQuestions, expectedFaqs);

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
    for (const anchor of ["#how", "#setup"]) {
      await page
        .locator(`header a[href="${anchor}"], .hero a[href="${anchor}"]`)
        .first()
        .click();
      assert(page.url().endsWith(anchor), `Expected ${anchor}, got ${page.url()}`);
    }

    // Copy buttons (setup prompt + terminal commands)
    for (const cmd of await page.locator(".cmd").all()) {
      await cmd.locator("button").click();
      assert.equal(
        await page.evaluate(() => navigator.clipboard.readText()),
        await cmd.locator("code").textContent(),
      );
      assert.equal(
        await cmd.locator('span[role="status"]').textContent(),
        "Copied",
      );
    }

    // Inline SKILL copy URL button
    const skillCopyBtn = page.locator("#setup .step-alt .copy-url-inline");
    assert.equal(await skillCopyBtn.getAttribute("aria-label"), "Copy skill URL");
    await skillCopyBtn.click();
    assert.equal(
      await page.evaluate(() => navigator.clipboard.readText()),
      skillUrl,
    );
    assert.equal(
      await skillCopyBtn.locator('span[role="status"]').textContent(),
      "Copied",
    );

    // Example Copy prompt buttons
    for (const exId of ["expense", "workout", "reading"]) {
      const btn = page.locator(`.copy-prompt[data-example="${exId}"]`);
      await btn.click();
      const copied = await page.evaluate(() => navigator.clipboard.readText());
      assert.match(copied, /npm install porth-core && npx porth skill install/);
      assert.match(copied, /read the installed skill/);
      assert.doesNotMatch(copied, forbiddenCopy);
      assert.equal(await btn.locator(".copy-text").textContent(), "Copied");
    }

    // Toggle all 6 FAQ items open and closed and check answers for stale text
    for (let i = 0; i < expectedFaqs.length; i++) {
      const item = page.locator("#faq details").nth(i);
      assert.equal(await item.getAttribute("open"), null);
      await item.locator("summary").click();
      assert.notEqual(await item.getAttribute("open"), null);
      const answer = (await item.locator("p").innerText()).trim();
      assert(answer.length > 20);
      assert.doesNotMatch(answer, forbiddenCopy);
      await item.locator("summary").click();
      assert.equal(await item.getAttribute("open"), null);
    }
  }

  // Dedicated /docs page checks
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(baseUrl + "/docs", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    if (width === 1440) {
      pageIds["/docs"] = await page.evaluate(() =>
        Array.from(document.querySelectorAll("[id]")).map((el) => el.id),
      );
      pageLinks["/docs"] = await page.evaluate(() =>
        Array.from(document.querySelectorAll("a[href]")).map((a) =>
          a.getAttribute("href"),
        ),
      );
    }

    assert.match(await page.locator("h1").textContent(), /Build with Porth/);
    assert.match(
      await page.locator("#prerequisites").innerText(),
      new RegExp(prereqCopy.replace(".", "\\.")),
    );
    assert.doesNotMatch(
      await page.locator("#prerequisites").innerText(),
      /Node\.js and Docker|Android SDK|JDK/i,
    );
    assert.doesNotMatch(
      await page.evaluate(() => document.body.innerText),
      forbiddenCopy,
    );
    assert.doesNotMatch(
      await page.locator('meta[name="description"]').getAttribute("content"),
      forbiddenCopy,
    );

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

    // Footer order and Skill link on /docs
    assert.deepEqual(
      (await page.locator("footer .footer-links a").allTextContents()).map((t) =>
        t.trim(),
      ),
      ["Docs", "GitHub", "Skill", "MIT License", "npm"],
    );
    assert.equal(
      await page.locator('footer .footer-links a:has-text("Skill")').getAttribute("href"),
      skillUrl,
    );

    // Docs -> Agent skill options direct SKILL.md intro before install commands
    const skillSection = page.locator("#skill");
    assert.equal(
      (await skillSection.locator("h3").first().textContent()).trim(),
      "Use the skill directly",
    );
    assert.equal(
      (await skillSection.locator("h3").first().locator("+ p").textContent()).replace(/\s+/g, " ").trim(),
      "Give SKILL.md to your coding agent and describe what you want to build. Your agent will take care of the setup.",
    );
    assert.equal(
      await skillSection.locator('h3:has-text("Use the skill directly") + p a').textContent(),
      "SKILL.md",
    );
    assert.equal(
      await skillSection.locator('h3:has-text("Use the skill directly") + p a').getAttribute("href"),
      skillUrl,
    );
    const directBeforeInstall = await page.evaluate(() => {
      const direct = document.querySelector("#skill h3");
      const cmd = document.querySelector("#skill .cmd");
      return Boolean(
        direct &&
          cmd &&
          direct.compareDocumentPosition(cmd) &
            Node.DOCUMENT_POSITION_FOLLOWING,
      );
    });
    assert(directBeforeInstall, "Use the skill directly must appear before install commands");

    const docsCommands = await page.locator(".cmd code").allTextContents();
    for (const command of [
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
      assert(
        docsCommands.includes(command),
        `Missing command on /docs: ${command}`,
      );
    }
    assert(!docsCommands.some((c) => /colima|rosetta|x86_64|amd64/i.test(c)));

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

  // Verify every internal anchor resolves to a real id
  for (const [route, hrefs] of Object.entries(pageLinks)) {
    for (const href of hrefs) {
      if (href.startsWith("#")) {
        const id = href.slice(1);
        assert(pageIds[route].includes(id), `Broken anchor ${href} on ${route}`);
      } else if (href.startsWith("/#")) {
        const id = href.slice(2);
        assert(pageIds["/"].includes(id), `Broken anchor ${href} on ${route}`);
      } else if (href.startsWith("/docs#")) {
        const id = href.slice(6);
        assert(
          pageIds["/docs"].includes(id),
          `Broken anchor ${href} on ${route}`,
        );
      }
    }
  }

  // Cross-page navigation: / -> /docs#prerequisites -> /#how
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
  await page.locator(".prereqs a").click();
  await page.waitForURL("**/docs#prerequisites");
  assert.equal(
    await page.locator("header nav .nav-cta").getAttribute("href"),
    "/#how",
  );
  await page.locator('header nav a[href="/#how"]').click();
  await page.waitForURL("**/#how");

  const homeWords = await page.evaluate(() => {
    const main = document.querySelector("main");
    return main ? main.innerText.trim().split(/\s+/).length : 0;
  });
  console.log(`Homepage visible word count (FAQ collapsed): ${homeWords}`);
  console.log("Layouts, anchors, FAQ (6), docs and copy buttons passed");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
