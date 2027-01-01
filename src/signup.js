const config = require('./config');
const { launchStealthBrowser } = require('./browser');
const { fillNameAndBirth } = require('./steps/basicInfo');
const { fillUsernameAndPassword } = require('./steps/credentials');
const { handlePhoneAndTerms } = require('./steps/phoneVerify');

async function createGmailAccount({ username, password, firstName, lastName, proxyUrl }, onProgress = () => {}) {
  const { browser, context } = await launchStealthBrowser(proxyUrl);
  const page = await context.newPage();

  try {
    onProgress('Opening signup page...');
    await page.goto(config.signupUrl, { waitUntil: 'domcontentloaded', timeout: 45000 });

    onProgress('Filling name and birthday...');
    await fillNameAndBirth(page, { firstName, lastName });

    onProgress('Setting username and password...');
    await fillUsernameAndPassword(page, { username, password });

    onProgress('Handling verification and terms...');
    await handlePhoneAndTerms(page, onProgress);

    await page.waitForURL(/myaccount\.google\.com|mail\.google\.com/, { timeout: 30000 }).catch(() => {});
    onProgress('Account flow completed.');
    return { success: true, email: `${username}@gmail.com`, finalUrl: page.url() };
  } catch (err) {
    const screenshot = await page.screenshot({ type: 'png' }).then((b) => b.toString('base64')).catch(() => null);
    return { success: false, error: err.message, finalUrl: page.url(), screenshotBase64: screenshot };
  } finally {
    await browser.close().catch(() => {});
  }
}

module.exports = { createGmailAccount };
