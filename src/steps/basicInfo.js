const { humanType, humanPause, randomInt } = require('../humanize');

async function fillNameAndBirth(page, { firstName, lastName }) {
  const fName = firstName || `Alex${randomInt(10, 99)}`;
  const lName = lastName || `Khan${randomInt(10, 99)}`;

  await humanType(page, 'input[name="firstName"]', fName);
  await humanPause(250, 600);
  await humanType(page, 'input[name="lastName"]', lName);
  await humanPause(300, 700);
  await page.locator('button:has-text("Next")').first().click();

  await page.locator('input[name="day"]').waitFor({ state: 'visible', timeout: 20000 });
  await humanType(page, 'input[name="day"]', String(randomInt(1, 28)));
  await humanType(page, 'input[name="year"]', String(randomInt(1988, 2002)));

  await page.locator('#month').selectOption(String(randomInt(1, 12)));
  await page.locator('#gender').selectOption(String(randomInt(1, 2)));
  await humanPause(400, 800);
  await page.locator('button:has-text("Next")').first().click();
}

module.exports = { fillNameAndBirth };
