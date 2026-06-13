import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
import path from "node:path";

const viewports = [
  { name: "320x568", width: 320, height: 568 },
  { name: "375x667", width: 375, height: 667 },
  { name: "390x844", width: 390, height: 844 },
  { name: "412x915", width: 412, height: 915 },
  { name: "768x1024", width: 768, height: 1024 }
];

const outputDir = path.join(process.cwd(), "test-results", "mobile-audit");
await fs.mkdir(outputDir, { recursive: true });

const browser = await chromium.launch();
const results = [];

for (const viewport of viewports) {
  const page = await browser.newPage({
    viewport: { width: viewport.width, height: viewport.height },
    isMobile: viewport.width < 768,
    hasTouch: true,
    deviceScaleFactor: 2
  });

  const consoleMessages = [];
  const pageErrors = [];
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type())) {
      consoleMessages.push(`${message.type()}: ${message.text()}`);
    }
  });
  page.on("pageerror", (error) => pageErrors.push(error.message));

  await page.goto("http://127.0.0.1:3000", { waitUntil: "networkidle" });
  await page.addStyleTag({
    content: "*, *::before, *::after { animation: none !important; transition: none !important; }"
  });
  await page.screenshot({
    path: path.join(outputDir, `${viewport.name}.png`),
    fullPage: true,
    timeout: 60000
  });

  const metrics = await page.evaluate(() => {
    const doc = document.documentElement;
    const body = document.body;
    const allElements = [...document.querySelectorAll("body *")];
    const overflowElements = allElements
      .map((element) => {
        const rect = element.getBoundingClientRect();
        return {
          selector:
            element.id ||
            element.className?.toString()?.split(" ").filter(Boolean).join(".") ||
            element.tagName.toLowerCase(),
          left: Math.round(rect.left),
          right: Math.round(rect.right),
          width: Math.round(rect.width)
        };
      })
      .filter((item) => item.left < -1 || item.right > window.innerWidth + 1)
      .slice(0, 12);

    const tapTargets = [...document.querySelectorAll("a, button, [role='button']")]
      .map((element) => {
        const rect = element.getBoundingClientRect();
        return {
          text: (element.textContent || element.getAttribute("aria-label") || element.tagName)
            .replace(/\s+/g, " ")
            .trim()
            .slice(0, 80),
          width: Math.round(rect.width),
          height: Math.round(rect.height)
        };
      })
      .filter((item) => item.width < 44 || item.height < 44);

    return {
      scrollWidth: doc.scrollWidth,
      clientWidth: doc.clientWidth,
      bodyScrollWidth: body.scrollWidth,
      horizontalOverflow: doc.scrollWidth > doc.clientWidth + 1,
      overflowElements,
      tapTargets
    };
  });

  results.push({
    viewport: viewport.name,
    ...metrics,
    consoleMessages,
    pageErrors
  });

  await page.close();
}

await browser.close();
console.log(JSON.stringify(results, null, 2));
