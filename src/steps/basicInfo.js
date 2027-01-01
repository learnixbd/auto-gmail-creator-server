const { humanType, humanPause, randomInt } = require('../humanize');

async function selectField(page, selector, value) {
  const el = page.locator(selector).first();
  await el.waitFor({ state: 'visible', timeout: 20000 });
  const tagName = await el.evaluate((node) => node.tagName.toLowerCase());
  if (tagName === 'select') {
    await el.selectOption(String(value));
    return;
  }
  await el.click();
  await humanPause(250, 500);
  const byDataVal = el.locator(`[data-value="${value}"]`).first();
  if (await byDataVal.isVisible({ timeout: 2000 }).catch(() => false)) {
    await byDataVal.click();
    return;
  }
  const options = page.locator('[role="listbox"]:visible [role="option"], ul[role="listbox"]:visible li');
  const count = await options.count();
  const idx = Math.min(Number(value), Math.max(count - 1, 0));
  await options.nth(idx).click();
}

async function fillNameAndBirth(page, { firstName, lastName }) {
  const fName = firstName || `Alex${randomInt(10, 99)}`;
  const lName = lastName || `Khan${randomInt(10, 99)}`;

  await humanType(page, 'input[name="firstName"]', fName);
  await humanPause(250, 600);
  await humanType(page, 'input[name="lastName"]', lName);
  await humanPause(300, 700);
  await page.locator('button:has-text("Next")').first().click();

  await page.locator('input[name="day"]').waitFor({ state: 'visible', timeout: 20000 });
  await selectField(page, '#month', randomInt(1, 12));
  await humanPause(200, 450);
  await humanType(page, 'input[name="day"]', String(randomInt(1, 28)));
  await humanType(page, 'input[name="year"]', String(randomInt(1988, 2002)));

  await selectField(page, '#gender', randomInt(1, 2));
  await humanPause(400, 800);
  await page.locator('button:has-text("Next")').first().click();
}

module.exports = { fillNameAndBirth };
