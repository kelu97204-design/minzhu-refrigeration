const ALLOWED_ORIGINS = new Set(['https://coolmeike.com', 'https://www.coolmeike.com']);
const PHOTO_LIMIT = 10 * 1024 * 1024;
const ATTACHMENT_LIMIT = 16 * 1024 * 1024;
const REQUEST_LIMIT = ATTACHMENT_LIMIT + 256 * 1024;
const RESEND_KEY_PATTERN = /^re_[A-Za-z0-9_-]+$/;
const FIELD_LIMITS = {
  mode: 16, model: 120, customModel: 300, quantity: 100, email: 254,
  country: 120, powerSupply: 120, refrigerant: 60, application: 1000, lang: 8,
};
const FILE_TYPES = {
  'image/jpeg': { extension: 'jpg', offset: 0, magic: [255, 216, 255] },
  'image/png': { extension: 'png', offset: 0, magic: [137, 80, 78, 71, 13, 10, 26, 10] },
  'image/webp': { extension: 'webp', offset: 8, magic: [87, 69, 66, 80] },
};

class InquiryError extends Error {
  constructor(status, code, message, field) {
    super(message);
    Object.assign(this, { status, code, field });
  }
}

async function readForm(request) {
  const contentType = request.headers.get('Content-Type') || '';
  if (!/^multipart\/form-data\s*;/i.test(contentType) || !request.body) {
    throw new InquiryError(415, 'VALIDATION_ERROR', 'Submit the inquiry as form data.');
  }
  const tooLarge = new InquiryError(413, 'FILE_TOO_LARGE', 'Total photo size must be 16 MB or smaller.', 'photos');
  if (Number(request.headers.get('Content-Length')) > REQUEST_LIMIT) throw tooLarge;

  let bytesRead = 0;
  const boundedBody = request.body.pipeThrough(new TransformStream({
    transform(chunk, controller) {
      bytesRead += chunk.byteLength;
      if (bytesRead > REQUEST_LIMIT) throw tooLarge;
      controller.enqueue(chunk);
    },
  }));
  try {
    return await new Response(boundedBody, { headers: { 'Content-Type': contentType } }).formData();
  } catch {
    if (bytesRead > REQUEST_LIMIT) throw tooLarge;
    throw new InquiryError(400, 'VALIDATION_ERROR', 'The inquiry form could not be read.');
  }
}

function readFields(form) {
  const fields = {};
  if (form.get('website')) {
    throw new InquiryError(400, 'VALIDATION_ERROR', 'Invalid inquiry.');
  }
  for (const [key, limit] of Object.entries(FIELD_LIMITS)) {
    const value = form.get(key) ?? '';
    if (typeof value !== 'string' || value.length > limit || (key !== 'application' && /[\r\n]/.test(value))) {
      throw new InquiryError(400, 'VALIDATION_ERROR', 'Please check this field.', key);
    }
    fields[key] = value.trim();
  }
  if (fields.mode !== 'quote' && fields.mode !== 'replacement') {
    throw new InquiryError(400, 'VALIDATION_ERROR', 'Invalid inquiry mode.', 'mode');
  }
  if (!/^[^\s@<>,;:]+@[^\s@<>,;:]+\.[^\s@<>,;:]+$/.test(fields.email)) {
    throw new InquiryError(400, 'INVALID_EMAIL', 'Enter a valid contact email.', 'email');
  }
  if (fields.mode === 'replacement' && !fields.country) {
    throw new InquiryError(400, 'MISSING_REQUIRED_FIELD', 'Enter your country or region.', 'country');
  }
  return fields;
}

async function readAttachments(photos) {
  if (photos.length > 3) {
    throw new InquiryError(400, 'TOO_MANY_FILES', 'Upload up to three photos.', 'photos');
  }
  const attachments = [];
  let totalBytes = 0;
  for (const photo of photos) {
    const kind = photo instanceof File && Object.hasOwn(FILE_TYPES, photo.type) && FILE_TYPES[photo.type];
    totalBytes += kind ? photo.size : 0;
    if (kind && (photo.size > PHOTO_LIMIT || totalBytes > ATTACHMENT_LIMIT)) {
      throw new InquiryError(413, 'FILE_TOO_LARGE', 'Use at most 10 MB per photo and 16 MB in total.', 'photos');
    }
    const data = kind ? new Uint8Array(await photo.arrayBuffer()) : null;
    const validSignature = kind && kind.magic.every((byte, index) => data[kind.offset + index] === byte);
    const webpContainer = photo.type !== 'image/webp' || [82, 73, 70, 70].every((byte, index) => data?.[index] === byte);
    if (!validSignature || !webpContainer) {
      throw new InquiryError(415, 'INVALID_FILE_TYPE', 'Use a JPEG, PNG or WebP photo.', 'photos');
    }
    attachments.push({ filename: `nameplate-${attachments.length + 1}.${kind.extension}`, content: data.toBase64() });
  }
  return attachments;
}

async function submit(request, env) {
  const apiKey = env.RESEND_API_KEY?.trim();
  if (!RESEND_KEY_PATTERN.test(apiKey || '')) {
    throw new InquiryError(503, 'BACKEND_UNAVAILABLE', 'Please use email or WhatsApp.');
  }
  const clientIp = request.headers.get('CF-Connecting-IP') || 'unknown';
  const { success } = await env.INQUIRY_LIMIT.limit({ key: clientIp });
  if (!success) throw new InquiryError(429, 'RATE_LIMITED', 'Please wait a minute and try again.');

  const form = await readForm(request);
  const fields = readFields(form);
  const attachments = await readAttachments(form.getAll('photos'));
  const ref = `CMK-${crypto.randomUUID().replaceAll('-', '').slice(0, 16).toUpperCase()}`;
  const text = Object.entries(fields).filter(([, value]) => value).map(([name, value]) => `${name}: ${value}`);
  const payload = {
    from: 'COOLMEIKE <inquiries@notify.coolmeike.com>',
    to: ['noahluke1105@gmail.com'],
    reply_to: fields.email,
    subject: `COOLMEIKE inquiry ${ref} | ${fields.model || 'Selection request'}`,
    text: [ref, ...text].join('\n'),
  };
  if (attachments.length) payload.attachments = attachments;

  let upstreamStatus;
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': ref,
      },
      body: JSON.stringify(payload),
      redirect: 'manual',
      signal: AbortSignal.timeout(25000),
    });
    if (response.ok && typeof (await response.json()).id === 'string') {
      return { ok: true, inquiryId: ref, receivedAt: new Date().toISOString() };
    }
    upstreamStatus = response.status;
    console.warn('Resend did not confirm acceptance', ref, response.status);
  } catch {
    console.warn('Resend unavailable', ref);
  }
  const code = upstreamStatus ? `DELIVERY_HTTP_${upstreamStatus}` : 'DELIVERY_UNAVAILABLE';
  throw new InquiryError(503, code, 'Delivery could not be confirmed. Please use email or WhatsApp.');
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    const headers = new Headers({ 'Cache-Control': 'no-store' });
    const json = (payload, status = 200) => Response.json(payload, { status, headers });
    if (pathname === '/api/health' && request.method === 'GET') {
      return json({ ok: true, service: 'coolmeike-inquiry', configured: RESEND_KEY_PATTERN.test(env.RESEND_API_KEY?.trim() || '') });
    }
    if (pathname !== '/api/inquiries') return json({ ok: false }, 404);
    const origin = request.headers.get('Origin');
    headers.set('Vary', 'Origin');
    if (!ALLOWED_ORIGINS.has(origin)) {
      return json({ ok: false, error: { code: 'ORIGIN_NOT_ALLOWED', message: 'Use the COOLMEIKE website.' } }, 403);
    }
    headers.set('Access-Control-Allow-Origin', origin);
    headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
    headers.set('Access-Control-Allow-Headers', 'Content-Type');
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    if (request.method !== 'POST') return json({ ok: false }, 405);
    try {
      return json(await submit(request, env), 201);
    } catch (error) {
      if (error instanceof InquiryError) {
        const { status, code, message, field } = error;
        return json({ ok: false, error: { code, message, field } }, status);
      }
      return json({ ok: false, error: { code: 'BACKEND_UNAVAILABLE', message: 'Please use email or WhatsApp.' } }, 503);
    }
  },
};
