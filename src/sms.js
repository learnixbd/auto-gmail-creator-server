const config = require('./config');

async function buyPhoneNumber(country = config.smsCountry) {
  if (!config.smsApiKey) {
    throw new Error('SMS_API_KEY is not configured');
  }
  const url = `https://5sim.net/v1/user/buy/activation/${country}/any/google`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${config.smsApiKey}`, Accept: 'application/json' }
  });
  if (!res.ok) {
    throw new Error(`5sim buy failed: HTTP ${res.status}`);
  }
  const data = await res.json();
  return { id: data.id, phone: data.phone };
}

async function pollSmsCode(orderId, maxWaitMs = 90000) {
  const start = Date.now();
  while (Date.now() - start < maxWaitMs) {
    const res = await fetch(`https://5sim.net/v1/user/check/${orderId}`, {
      headers: { Authorization: `Bearer ${config.smsApiKey}`, Accept: 'application/json' }
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.sms) && data.sms.length > 0) {
        return data.sms[0].code;
      }
    }
    await new Promise((r) => setTimeout(r, 4000));
  }
  throw new Error('SMS OTP timeout');
}

module.exports = { buyPhoneNumber, pollSmsCode };
