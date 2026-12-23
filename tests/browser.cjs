const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

(async () => {
  const browser = await chromium.launch({
    channel: process.env.BROWSER_CHANNEL || undefined,
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 1350, height: 860 },
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(
      pathToFileURL(path.resolve(__dirname, "../index.html")).href,
    );
    assert.equal(await page.locator("select").count(), 3);
    await page.locator("select").first().selectOption("NG");
    assert.match(await page.locator("#result").innerText(), /NG/);
    for (let i = 1; i <= 8; i++) {
      await page.locator(".nav button").nth(i).click();
      await page.waitForFunction(
        (i) =>
          location.hash == "#p" + i &&
          document.querySelector("#crumb").textContent ==
            document.querySelectorAll(".nav button")[i].textContent,
        i,
      );
      assert.ok(await page.locator("tbody tr").count());
      if (i === 3) {
        await page.fill("#query", "划痕");
        assert.equal(await page.locator("tbody tr:visible").count(), 1);
      }
      if (i === 4) {
        for (const [v, status] of [
          ["20", "OK"],
          ["20.050", "REVIEW"],
          ["20.080", "NG"],
        ]) {
          await page.fill("#mm", v);
          assert.ok((await page.innerText("#reading")).startsWith(status));
        }
      }
      if (i === 7) {
        await page.getByText("模拟请求", { exact: true }).click();
        assert.match(await page.innerText("#app"), /NG/);
      }
      if (i === 8) {
        await page.getByText("运行 6 个用例").click();
        assert.match(await page.locator("#cases b").innerText(), /6 \/ 6/);
      }
    }
    await page.setViewportSize({ width: 390, height: 850 });
    await page.click("#menu");
    await page.click(".nav button");
    await page.waitForSelector("#result");
    assert.ok(
      await page.evaluate(() => document.body.scrollWidth <= innerWidth),
    );
    assert.deepEqual(errors, []);
    console.log(
      "Passed: 9 views, verdicts, search, measurement, API preview, T08 and mobile menu",
    );
  } finally {
    await browser.close();
  }
})();
