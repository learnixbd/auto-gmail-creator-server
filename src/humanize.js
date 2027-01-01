function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function humanPause(minMs = 450, maxMs = 1200) {
  const delay = randomInt(minMs, maxMs);
  return new Promise((resolve) => setTimeout(resolve, delay));
}

async function humanType(page, selector, text) {
  const locator = page.locator(selector).first();
  await locator.waitFor({ state: 'visible', timeout: 20000 });
  await locator.click();
  await humanPause(200, 500);
  await page.keyboard.type(text, { delay: randomInt(55, 130) });
}

module.exports = { randomInt, humanPause, humanType };
