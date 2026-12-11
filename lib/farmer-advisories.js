const crypto = require('node:crypto');
const fs = require('node:fs/promises');
const path = require('node:path');
const { requireAdmin, requireSameOrigin } = require('./team-api');

const ADVISORIES_BLOB = 'farmer-advisories/recipients.json';
const LOCAL_ADVISORIES_FILE = path.join(__dirname, '..', '.data', 'farmer-advisories.json');
const MAX_RECIPIENTS = 500;
const MAX_MESSAGE_LENGTH = 320;
const MAX_BODY_BYTES = 16_000;
const SITE_URL = 'https://ecosynic.or.ke';

function sendJson(response, status, body) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
  });
  response.end(JSON.stringify(body));
}

function storageReady() {
  return Boolean(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN);
}

function isVercel() {
  return process.env.VERCEL === '1';
}

async function getBlobSdk() {
  return import('@vercel/blob');
}

async function readJson(request) {
  let input;
  if (request.body !== undefined) {
    input = Buffer.isBuffer(request.body)
      ? request.body
      : Buffer.from(typeof request.body === 'string' ? request.body : JSON.stringify(request.body));
  } else {
    const chunks = [];
    let size = 0;
    for await (const chunk of request) {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) throw Object.assign(new Error('Request body is too large.'), { status: 413 });
      chunks.push(chunk);
    }
    input = Buffer.concat(chunks);
  }
  if (input.length > MAX_BODY_BYTES) throw Object.assign(new Error('Request body is too large.'), { status: 413 });
  if ((request.headers['content-type'] || '').includes('application/x-www-form-urlencoded')) {
    return Object.fromEntries(new URLSearchParams(input.toString('utf8')));
  }
  try {
    return JSON.parse(input.toString('utf8'));
  } catch {
    throw Object.assign(new Error('Request body must be valid JSON.'), { status: 400 });
  }
}

async function loadState() {
  let state;
  if (!isVercel()) {
    try {
      state = JSON.parse(await fs.readFile(LOCAL_ADVISORIES_FILE, 'utf8'));
    } catch (error) {
      if (error.code === 'ENOENT') return { recipients: [] };
      throw error;
    }
  } else {
    if (!storageReady()) throw Object.assign(new Error('Connect a Vercel Blob store to manage farmer SMS recipients.'), { status: 503 });
    const { get } = await getBlobSdk();
    const result = await get(ADVISORIES_BLOB, { access: 'private', useCache: false });
    if (!result) return { recipients: [] };
    state = JSON.parse(await new Response(result.stream).text());
  }
  if (!state || !Array.isArray(state.recipients)) throw new Error('Farmer SMS recipient data is invalid.');
  return state;
}

async function saveState(state) {
  const data = JSON.stringify(state);
  if (Buffer.byteLength(data) > 2_000_000) throw Object.assign(new Error('Farmer SMS data is too large.'), { status: 413 });
  if (!isVercel()) {
    await fs.mkdir(path.dirname(LOCAL_ADVISORIES_FILE), { recursive: true });
    const temporaryFile = `${LOCAL_ADVISORIES_FILE}.${crypto.randomUUID()}.tmp`;
    await fs.writeFile(temporaryFile, data, { encoding: 'utf8', flag: 'wx' });
    await fs.rename(temporaryFile, LOCAL_ADVISORIES_FILE);
    return;
  }
  if (!storageReady()) throw Object.assign(new Error('Connect a Vercel Blob store to manage farmer SMS recipients.'), { status: 503 });
  const { put } = await getBlobSdk();
  await put(ADVISORIES_BLOB, data, {
    access: 'private',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json; charset=utf-8',
    cacheControlMaxAge: 0,
  });
}

function normalizeKenyanPhone(value) {
  if (typeof value !== 'string') return '';
  let phone = value.trim().replace(/[\s()-]/g, '');
  if (/^0[17]\d{8}$/.test(phone)) phone = `+254${phone.slice(1)}`;
  else if (/^254[17]\d{8}$/.test(phone)) phone = `+${phone}`;
  return /^\+254[17]\d{8}$/.test(phone) ? phone : '';
}

function getNairobiDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Nairobi',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function isScheduledDate(dateString) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) return false;
  const [year, month, day] = dateString.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== dateString) return false;
  if (date.getUTCDay() !== 1 && date.getUTCDay() !== 5) return false;

  const firstDayOffset = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7;
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const weekIndex = Math.floor((firstDayOffset + day - 1) / 7);
  const finalWeekIndex = Math.ceil((firstDayOffset + daysInMonth) / 7) - 1;
  return weekIndex < finalWeekIndex;
}

function formatForecastAdvisory(forecast) {
  if (!forecast || !Array.isArray(forecast.daily) || forecast.daily.length === 0) {
    throw new Error('The weather forecast is incomplete.');
  }
  const totalRain = forecast.daily.reduce((sum, day) => sum + (Number(day.precipitation) || 0), 0);
  const high = Math.max(...forecast.daily.map((day) => Number(day.high)).filter(Number.isFinite));
  if (!Number.isFinite(high)) throw new Error('The weather forecast has no temperature data.');

  const wetDays = forecast.daily.filter((day) => (
    Number(day.precipitation) >= 10 || Number(day.precipitationProbability) >= 70
  ));
  const weatherTip = wetDays.length
    ? 'Rain is likely on some days. Clear drains and protect young crops.'
    : totalRain < 5
      ? 'Little rain is expected. Mulch crops and use water carefully.'
      : 'Check soil moisture before watering and save water where possible.';
  const climateTip = high >= 32
    ? 'For hot days, work in cooler hours and drink water.'
    : 'Protect soil with plant cover and use water wisely.';
  return `7-day weather for ${forecast.region}. Expect about ${Math.round(totalRain)} mm of rain and highs near ${Math.round(high)} degrees C. ${weatherTip} ${climateTip} Check local conditions. Visit ${SITE_URL}. Reply STOP to opt out.`;
}

function configured() {
  return Boolean(process.env.AFRICASTALKING_USERNAME && process.env.AFRICASTALKING_API_KEY);
}

async function sendSms(phoneNumbers, message) {
  const username = process.env.AFRICASTALKING_USERNAME;
  const apiKey = process.env.AFRICASTALKING_API_KEY;
  if (!username || !apiKey) {
    throw Object.assign(new Error('Configure AFRICASTALKING_USERNAME and AFRICASTALKING_API_KEY to send SMS.'), { status: 503 });
  }

  const phones = Array.isArray(phoneNumbers) ? phoneNumbers : [phoneNumbers];
  const body = new URLSearchParams({ username, to: phones.join(','), message });
  if (process.env.AFRICASTALKING_SENDER_ID) body.set('from', process.env.AFRICASTALKING_SENDER_ID);
  const response = await fetch('https://api.africastalking.com/version1/messaging', {
    method: 'POST',
    headers: {
      apiKey,
      Accept: 'application/json',
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body,
    signal: AbortSignal.timeout(15_000),
  });
  const result = await response.json().catch(() => null);
  const recipients = result?.SMSMessageData?.Recipients;
  if (!response.ok || !Array.isArray(recipients) || recipients.length !== phones.length) {
    throw new Error('Africa’s Talking could not accept this message.');
  }
  return recipients.map((recipient, index) => ({
    phone: recipient.number || phones[index],
    accepted: [100, 101, 102].includes(Number(recipient.statusCode)),
  }));
}

function makeErrorMessage(error) {
  const status = Number(error.status);
  return {
    status: Number.isInteger(status) && status >= 400 && status < 600 ? status : 500,
    message: error.message || 'The farmer advisory service could not complete the request.',
  };
}

function sameSecret(expected, supplied) {
  if (!expected || !supplied) return false;
  const expectedBuffer = Buffer.from(expected);
  const suppliedBuffer = Buffer.from(supplied);
  return expectedBuffer.length === suppliedBuffer.length && crypto.timingSafeEqual(expectedBuffer, suppliedBuffer);
}

function createFarmerAdvisoryHandlers({ getForecast, regions }) {
  const kenyaRegions = Object.entries(regions)
    .filter(([, region]) => region.name.endsWith(', Kenya'))
    .map(([id, region]) => ({ id, name: region.name }));

  async function handleAdmin(request, response) {
    if (!requireSameOrigin(request, response) || !requireAdmin(request, response)) return;
    try {
      const url = new URL(request.url, `http://${request.headers.host || 'localhost'}`);
      if (request.method === 'GET') {
        const state = await loadState();
        const recipients = state.recipients.map(({ id, phone, regionId, active, consentAt, createdAt, lastSentAt }) => ({
          id, phone, regionId, active, consentAt, createdAt, lastSentAt,
        }));
        sendJson(response, 200, {
          recipients,
          activeCount: recipients.filter((recipient) => recipient.active).length,
          smsConfigured: configured(),
          scheduleConfigured: Boolean(process.env.CRON_SECRET),
          regions: kenyaRegions,
        });
        return;
      }
      if (request.method !== 'POST') {
        sendJson(response, 405, { error: 'Method not allowed.' });
        return;
      }

      const body = await readJson(request);
      if (body.action === 'draft') {
        const regionId = typeof body.regionId === 'string' ? body.regionId : '';
        if (!kenyaRegions.some((region) => region.id === regionId)) {
          sendJson(response, 400, { error: 'Choose a supported Kenyan forecast location.' });
          return;
        }
        const forecast = await getForecast(regionId);
        sendJson(response, 200, { message: formatForecastAdvisory(forecast) });
        return;
      }
      const state = await loadState();
      if (body.action === 'add') {
        const phone = normalizeKenyanPhone(body.phone);
        const regionId = typeof body.regionId === 'string' ? body.regionId : '';
        if (!phone) {
          sendJson(response, 400, { error: 'Enter a valid Kenyan mobile number, such as 0712 345 678.' });
          return;
        }
        if (!kenyaRegions.some((region) => region.id === regionId)) {
          sendJson(response, 400, { error: 'Choose a supported Kenyan forecast location.' });
          return;
        }
        if (body.consentConfirmed !== true) {
          sendJson(response, 400, { error: 'Confirm that the farmer agreed to receive these SMS advisories.' });
          return;
        }
        const existing = state.recipients.find((recipient) => recipient.phone === phone);
        const now = new Date().toISOString();
        if (existing?.active) {
          sendJson(response, 409, { error: 'This phone number is already active.' });
          return;
        }
        if (existing) {
          existing.active = true;
          existing.regionId = regionId;
          existing.consentAt = now;
          existing.updatedAt = now;
          delete existing.optedOutAt;
        } else {
          if (state.recipients.length >= MAX_RECIPIENTS) {
            sendJson(response, 413, { error: `A maximum of ${MAX_RECIPIENTS} farmer numbers can be registered.` });
            return;
          }
          state.recipients.push({
            id: crypto.randomUUID(),
            phone,
            regionId,
            active: true,
            consentAt: now,
            createdAt: now,
          });
        }
        await saveState(state);
        sendJson(response, 201, { message: 'Farmer number added with consent recorded.' });
        return;
      }
      if (body.action === 'deactivate') {
        const recipient = state.recipients.find((item) => item.id === body.id);
        if (!recipient) {
          sendJson(response, 404, { error: 'Farmer number not found.' });
          return;
        }
        recipient.active = false;
        recipient.optedOutAt = new Date().toISOString();
        await saveState(state);
        sendJson(response, 200, { message: 'Farmer number removed from future SMS sends.' });
        return;
      }
      if (body.action === 'send') {
        const message = typeof body.message === 'string' ? body.message.trim().replace(/\s+/g, ' ') : '';
        const regionId = body.regionId === 'all' ? '' : typeof body.regionId === 'string' ? body.regionId : '';
        if (!message || message.length > MAX_MESSAGE_LENGTH) {
          sendJson(response, 400, { error: `Enter a message between 1 and ${MAX_MESSAGE_LENGTH} characters.` });
          return;
        }
        if (regionId && !kenyaRegions.some((region) => region.id === regionId)) {
          sendJson(response, 400, { error: 'Choose a supported Kenyan forecast location.' });
          return;
        }
        const recipients = state.recipients.filter((recipient) => recipient.active && (!regionId || recipient.regionId === regionId));
        if (recipients.length === 0) {
          sendJson(response, 400, { error: 'There are no active farmer numbers in this audience.' });
          return;
        }
        if (!configured()) {
          sendJson(response, 503, { error: 'Configure AFRICASTALKING_USERNAME and AFRICASTALKING_API_KEY to send SMS.' });
          return;
        }
        const smsMessage = /\bstop\b/i.test(message) ? message : `${message} Reply STOP to opt out.`;
        const deliveries = await sendSms(recipients.map((recipient) => recipient.phone), smsMessage);
        const sentAt = new Date().toISOString();
        let sent = 0;
        const failed = deliveries.filter((delivery, index) => {
          if (!delivery.accepted) return true;
          recipients[index].lastSentAt = sentAt;
          sent += 1;
          return false;
        }).length;
        await saveState(state);
        sendJson(response, failed ? 207 : 200, { sent, failed, message: `Sent ${sent} SMS message(s); ${failed} failed.` });
        return;
      }
      sendJson(response, 400, { error: 'Choose a valid farmer SMS action.' });
    } catch (error) {
      const result = makeErrorMessage(error);
      sendJson(response, result.status, { error: result.message });
    }
  }

  async function handleScheduled(request, response) {
    const expected = process.env.CRON_SECRET;
    if (!sameSecret(expected, request.headers.authorization?.replace(/^Bearer\s+/i, ''))) {
      sendJson(response, 401, { error: 'Scheduled SMS authorization failed.' });
      return;
    }
    if (request.method !== 'GET') {
      sendJson(response, 405, { error: 'Method not allowed.' });
      return;
    }

    const scheduledDate = getNairobiDate();
    if (!isScheduledDate(scheduledDate)) {
      sendJson(response, 200, { sent: 0, skipped: true, reason: 'Outside the configured Monday/Friday send weeks.' });
      return;
    }
    try {
      const state = await loadState();
      const recipients = state.recipients.filter((recipient) => recipient.active && recipient.lastScheduledDate !== scheduledDate);
      if (recipients.length === 0) {
        sendJson(response, 200, { sent: 0, skipped: true, reason: 'No eligible active farmer numbers.' });
        return;
      }
      if (!configured()) {
        sendJson(response, 503, { error: 'Configure Africa’s Talking credentials before scheduled SMS delivery.' });
        return;
      }

      const groups = new Map();
      for (const recipient of recipients) {
        if (!groups.has(recipient.regionId)) groups.set(recipient.regionId, []);
        groups.get(recipient.regionId).push(recipient);
      }
      const batches = await Promise.all([...groups.entries()].map(async ([regionId, group]) => {
        try {
          const forecast = await getForecast(regionId);
          const message = formatForecastAdvisory(forecast);
          return { recipients: group, deliveries: await sendSms(group.map((recipient) => recipient.phone), message) };
        } catch (error) {
          return { recipients: group, error };
        }
      }));
      let failed = 0;
      let sent = 0;
      const sentAt = new Date().toISOString();
      batches.forEach((batch) => {
        if (batch.error) {
          failed += batch.recipients.length;
          console.error(`Scheduled farmer SMS batch failed (${batch.error.name || 'Error'}).`);
          return;
        }
        batch.deliveries.forEach((delivery, index) => {
          if (!delivery.accepted) {
            failed += 1;
            return;
          }
          batch.recipients[index].lastSentAt = sentAt;
          batch.recipients[index].lastScheduledDate = scheduledDate;
          sent += 1;
        });
      });
      await saveState(state);
      sendJson(response, failed ? 500 : 200, { sent, failed, scheduledDate });
    } catch (error) {
      const result = makeErrorMessage(error);
      sendJson(response, result.status, { error: result.message });
    }
  }

  async function handleInbound(request, response) {
    if (request.method !== 'POST') {
      sendJson(response, 405, { error: 'Method not allowed.' });
      return;
    }
    const url = new URL(request.url, `http://${request.headers.host || 'localhost'}`);
    if (!sameSecret(process.env.AFRICASTALKING_WEBHOOK_TOKEN, url.searchParams.get('token'))) {
      sendJson(response, 401, { error: 'SMS callback authorization failed.' });
      return;
    }

    try {
      const body = await readJson(request);
      const phone = normalizeKenyanPhone(body.from);
      const text = typeof body.text === 'string' ? body.text.trim() : '';
      if (!phone || !/^(?:STOP|CANCEL|UNSUBSCRIBE|END|QUIT)$/i.test(text)) {
        sendJson(response, 200, { message: 'No opt-out action was needed.' });
        return;
      }
      const state = await loadState();
      const recipient = state.recipients.find((item) => item.phone === phone && item.active);
      if (recipient) {
        recipient.active = false;
        recipient.optedOutAt = new Date().toISOString();
        await saveState(state);
      }
      sendJson(response, 200, { message: 'Opt-out processed.' });
    } catch (error) {
      const result = makeErrorMessage(error);
      sendJson(response, result.status, { error: result.message });
    }
  }

  return { handleAdmin, handleScheduled, handleInbound };
}

module.exports = {
  createFarmerAdvisoryHandlers,
  formatForecastAdvisory,
  getNairobiDate,
  isScheduledDate,
  normalizeKenyanPhone,
};
