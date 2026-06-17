import { chromium } from "playwright-extra";
import StealthPlugin from "puppeteer-extra-plugin-stealth";

// register the Playwright Stealth plugin
chromium.use(StealthPlugin())

chromium.launch({ headless: true }).then(async (browser) => {
  console.log("start")
  const page = await browser.newPage();

  // connect to the target Intoli bot detection page
  await page.goto("https://bot.sannysoft.com", { waitUntil: "networkidle" });
  // take a screenshot of the entire page
  await page.screenshot({ path: "screenshot.png", fullPage: true });

  await browser.close();
  console.log("End")
});


// import { chromium, devices } from 'playwright';


// (async () => {
//   // Setup
//   const browser = await chromium.launch();
//   const context = await browser.newContext(devices['iPhone 11']);
//   const page = await context.newPage();

//   // The actual interesting bit
//   await page.goto("https://bot.sannysoft.com", { waitUntil: "networkidle" });
//   await page.screenshot({ path: "screenshot1.png", fullPage: true });


//   // Teardown
//   await context.close();
//   await browser.close();
// })();