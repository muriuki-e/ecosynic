const test = require('node:test');
const assert = require('node:assert/strict');
const {
  createFarmerAdvisoryHandlers,
  formatForecastAdvisory,
  getNairobiDate,
  isScheduledDate,
  normalizeKenyanPhone,
} = require('../lib/farmer-advisories');

function createResponse() {
  return {
    status: 0,
    body: '',
    writeHead(status) {
      this.status = status;
    },
    end(body) {
      this.body = body;
    },
  };
}

test('normalizes Kenyan mobile numbers and rejects unsupported formats', () => {
  assert.equal(normalizeKenyanPhone('0712 345 678'), '+254712345678');
  assert.equal(normalizeKenyanPhone('254112345678'), '+254112345678');
  assert.equal(normalizeKenyanPhone('+254712345678'), '+254712345678');
  assert.equal(normalizeKenyanPhone('+14155550123'), '');
});

test('runs only on Monday and Friday before the final calendar week of the month', () => {
  assert.equal(isScheduledDate('2026-07-06'), true);
  assert.equal(isScheduledDate('2026-07-10'), true);
  assert.equal(isScheduledDate('2026-07-20'), true);
  assert.equal(isScheduledDate('2026-07-27'), false);
  assert.equal(isScheduledDate('2026-07-31'), false);
  assert.equal(isScheduledDate('2026-07-11'), false);
  assert.equal(isScheduledDate('2026-02-31'), false);
});

test('uses Nairobi calendar dates for the scheduled check', () => {
  assert.equal(getNairobiDate(new Date('2026-07-05T22:00:00.000Z')), '2026-07-06');
});

test('forecast SMS gives clear weather and climate advice without excess punctuation', () => {
  const message = formatForecastAdvisory({
    region: 'Meru, Kenya',
    daily: [
      { precipitation: 12, precipitationProbability: 75, high: 34 },
      { precipitation: 4, precipitationProbability: 30, high: 29 },
    ],
  });
  assert.match(message, /Meru, Kenya/);
  assert.match(message, /about 16 mm of rain/);
  assert.match(message, /Clear drains and protect young crops/);
  assert.match(message, /work in cooler hours and drink water/);
  assert.match(message, /https:\/\/ecosynic\.or\.ke/);
  assert.match(message, /Reply STOP to opt out/);
  assert.doesNotMatch(message.replace(/https:\/\/ecosynic\.or\.ke/, ''), /:/);
  assert.ok(message.length <= 320);
});

test('dry forecast draft stays concise and gives a clear water-saving action', () => {
  const message = formatForecastAdvisory({
    region: 'Nairobi, Kenya',
    daily: [{ precipitation: 0, precipitationProbability: 5, high: 28 }],
  });
  assert.match(message, /Little rain is expected\. Mulch crops and use water carefully\./);
  assert.match(message, /Protect soil with plant cover and use water wisely\./);
  assert.match(message, /https:\/\/ecosynic\.or\.ke/);
  assert.doesNotMatch(message.replace(/https:\/\/ecosynic\.or\.ke/, ''), /:/);
  assert.ok(message.length <= 320);
});

test('protects recipient management and scheduled sends', async () => {
  const handlers = createFarmerAdvisoryHandlers({
    getForecast: async () => {
      throw new Error('Forecast should not be requested for unauthorized traffic.');
    },
    regions: { meru: { name: 'Meru, Kenya' } },
  });
  const previousSessionSecret = process.env.ADMIN_SESSION_SECRET;
  const previousCronSecret = process.env.CRON_SECRET;
  delete process.env.ADMIN_SESSION_SECRET;
  process.env.CRON_SECRET = 'test-secret';
  try {
    const adminResponse = createResponse();
    await handlers.handleAdmin({
      method: 'GET',
      url: '/api/farmer-advisories',
      headers: { host: 'localhost' },
      socket: { remoteAddress: 'local' },
    }, adminResponse);
    assert.equal(adminResponse.status, 401);

    const cronResponse = createResponse();
    await handlers.handleScheduled({
      method: 'GET',
      url: '/api/farmer-advisories-cron',
      headers: { authorization: 'Bearer wrong-secret', host: 'localhost' },
    }, cronResponse);
    assert.equal(cronResponse.status, 401);
  } finally {
    if (previousSessionSecret === undefined) delete process.env.ADMIN_SESSION_SECRET;
    else process.env.ADMIN_SESSION_SECRET = previousSessionSecret;
    if (previousCronSecret === undefined) delete process.env.CRON_SECRET;
    else process.env.CRON_SECRET = previousCronSecret;
  }
});
