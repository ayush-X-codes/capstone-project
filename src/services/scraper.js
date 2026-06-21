import { chromium } from "playwright-extra";
import StealthPlugin from "puppeteer-extra-plugin-stealth";

// register the Playwright Stealth plugin
chromium.use(StealthPlugin());

chromium.launch({ headless: true }).then(async (browser) => {
  console.log("start");
  const page = await browser.newPage();

  // connect to the target Intoli bot detection page
  await page.goto("https://github.com/trending", { waitUntil: "load" });

  const count = await page.locator(".Box-row").count();

  for (let i = 0; i < count; i++) {
    // const repositoryNameFirst = await page.locator(".lh-condensed > .Link > .text-normal").nth(i).textContent();
    // console.log("repository name is: ", repositoryNameFirst.trim())
    const repositoryNameSec = await page
      .locator(".lh-condensed > .Link")
      .nth(i)
      .textContent();
    // console.log("repository name is: ", repositoryNameSec.trim());
    const description = await page.locator(".tmp-pr-4").nth(i).textContent();
    // console.log("description is: ", description);
    // const language = await page.locator(".tmp-ml-0 > span:nth-child(2)").nth(i).textContent()
    // console.log("language is: ", language)
    const totalStars = await page.locator(".mt-2 > .Link").nth(i).textContent();
    console.log("stars is: ", totalStars.trim());
    const todayStars = await page
      .locator(".mt-2 > .float-sm-right")
      .nth(i)
      .textContent();
    console.log("stars is: ", todayStars.trim());

    const owner = await page.locator(".mt-2").nth(4).locator("a").nth(i).count();
    console.log("owner of the repository is: ", owner)
  }

  await browser.close();
  console.log("End");
});
