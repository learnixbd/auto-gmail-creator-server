require('dotenv').config();

module.exports = {
  port: parseInt(process.env.PORT || '10000', 10),
  headless: process.env.HEADLESS !== 'false',
  proxyUrl: process.env.PROXY_URL || '',
  smsApiKey: process.env.SMS_API_KEY || '',
  smsService: process.env.SMS_SERVICE || '5sim',
  smsCountry: process.env.SMS_COUNTRY || 'usa',
  apiSecret: process.env.API_SECRET || '',
  signupUrl: process.env.SIGNUP_URL || 'https://accounts.google.com/signup/v2/createaccount?flowName=GlifWebSignIn&flowEntry=SignUp',
  stepTimeoutMs: parseInt(process.env.STEP_TIMEOUT_MS || '25000', 10)
};
