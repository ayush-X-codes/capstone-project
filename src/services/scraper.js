import { chromium } from "playwright-extra";
import StealthPlugin from "puppeteer-extra-plugin-stealth";

chromium.use(StealthPlugin());

chromium.launch({ headless: true }).then(async (browser) => {
  console.log("start");
  const page = await browser.newPage();

  await page.goto("https://github.com/trending", { waitUntil: "load" });

  const count = await page.locator(".Box-row").count();

  let trendings = []

  for (let i = 0; i < count; i++) {
    const repositoryName = await page
      .locator(".lh-condensed > .Link")
      .nth(i)
      .textContent();


    const description = await page.locator(".tmp-pr-4").nth(i).textContent();

    const languageCount = await page
      .locator('.tmp-ml-0 > span[itemprop="programmingLanguage"]')
      .nth(i)
      .count();

    let language;
    if (languageCount > 0) {
      language = await page
        .locator('.tmp-ml-0 > span[itemprop="programmingLanguage"]')
        .nth(i)
        .textContent();
    }

    const totalStars = await page.locator(".mt-2 > .Link").nth(i).textContent();

    const todayStars = await page
      .locator(".mt-2 > .float-sm-right")
      .nth(i)
      .textContent();
    const owner = await page
      .locator(".mt-2 > span.tmp-mr-3.d-inline-block a")
      .nth(i)
      .getAttribute("href");


      const result = {
        repositoryName,
        description,
        language,
        totalStars,
        todayStars,
        owner
      }

      trendings.push(result);
  }

  console.log("trending result are: ", trendings)

  await browser.close();
  console.log("End");
});
