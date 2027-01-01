const { humanType, humanPause } = require('../humanize');
const { buyPhoneNumber, pollSmsCode } = require('../sms');

async function handlePhoneAndTerms(page, onProgress) {
  await humanPause(1500, 2500);
  const phoneInput = page.locator('input[type="tel"], input#phoneNumberId').first();

  if (await phoneInput.isVisible().catch(() => false)) {
    onProgress('Purchasing SMS number for phone verification...');
    const order = await buyPhoneNumber();
    await humanType(page, 'input[type="tel"], input#phoneNumberId', order.phone);
    await page.locator('button:has-text("Next")').first().click();

    onProgress(`Waiting for OTP on ${order.phone}...`);
    const code = await pollSmsCode(order.id);
    await humanType(page, 'input[name="code"], input#code', code);
    await page.locator('button:has-text("Next"), button:has-text("Verify")').first().click();
  }

  const skipBtn = page.locator('button:has-text("Skip")').first();
  if (await skipBtn.isVisible({ timeout: 6000 }).catch(() => false)) {
    await skipBtn.click();
    await humanPause(600, 1200);
  }

  const nextBtn = page.locator('button:has-text("Next")').first();
  if (await nextBtn.isVisible({ timeout: 4000 }).catch(() => false)) {
    await nextBtn.click();
    await humanPause(600, 1200);
  }

  const agreeBtn = page.locator('button:has-text("I agree")').first();
  await agreeBtn.waitFor({ state: 'visible', timeout: 20000 });
  await agreeBtn.click();
}

module.exports = { handlePhoneAndTerms };
