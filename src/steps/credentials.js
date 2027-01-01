const { humanType, humanPause } = require('../humanize');

async function fillUsernameAndPassword(page, { username, password }) {
  const createOwnRadio = page.locator('div[role="radio"]:has-text("Create your own")').first();
  if (await createOwnRadio.isVisible().catch(() => false)) {
    await createOwnRadio.click();
    await humanPause(300, 600);
  }

  await humanType(page, 'input[name="Username"]', username);
  await humanPause(400, 800);
  await page.locator('button:has-text("Next")').first().click();

  await page.locator('input[name="Passwd"]').waitFor({ state: 'visible', timeout: 20000 });
  await humanType(page, 'input[name="Passwd"]', password);
  await humanPause(250, 500);
  await humanType(page, 'input[name="PasswdAgain"]', password);
  await humanPause(400, 800);
  await page.locator('button:has-text("Next")').first().click();
}

module.exports = { fillUsernameAndPassword };
