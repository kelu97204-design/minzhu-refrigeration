# COOLMEIKE Backend API Contract (For Codex)

This document defines the HTTP API contract between the **COOLMEIKE** frontend (`minyou-website`) and the backend service to be implemented by Codex.

- **Frontend repository**: `C:\Users\Noah\Documents\Codex\2026-09-22\new-chat\outputs\minyou-website`
- **Target notification recipient**: `noahluke1105@gmail.com`
- **CSP compatibility**: Production builds enforce `connect-src 'self'` and `form-action 'none'` in `vite.config.mjs`. The frontend uses `fetch()` with `e.preventDefault()`. Serving `/api/*` from the same origin (e.g., via `worker/index.js` or a reverse proxy) works with zero CSP changes. If hosted on a separate origin, set `VITE_API_BASE` at build time and add that origin to `connect-src` in `vite.config.mjs`.

---

## 1. Health Check

`GET /api/health`

**Response `200 OK`** (`application/json`):
```json
{
  "ok": true,
  "service": "coolmeike-api",
  "features": {
    "inquiries": true,
    "datasheets": true
  }
}
```

---

## 2. Submit Inquiry & Nameplate Photos

`POST /api/inquiries`  
`Content-Type: multipart/form-data`

Supports both standard model quotation requests (`mode: "quote"`) and nameplate replacement checks (`mode: "replacement"`).

### Form Fields
| Field | Type | Required | Constraints / Notes |
| --- | --- | --- | --- |
| `mode` | string | Yes | `"quote"` or `"replacement"` |
| `model` | string | No | Selected catalog model (e.g. `"4DC-5.2"`) or `"other"` |
| `customModel` | string | No | Max 300 chars. Old model number or free-text requirements |
| `quantity` | string | No | Positive integer or quantity description |
| `email` | string | Conditional | Required for `mode === "replacement"` or direct submission; valid email format |
| `country` | string | Conditional | Required for `mode === "replacement"` (max 120 chars) |
| `powerSupply` | string | No | e.g. `"380V / 3Ph / 50Hz"` (max 120 chars) |
| `refrigerant` | string | No | e.g. `"R404A"`, `"R22"`, `"R134a"` (max 60 chars) |
| `application` | string | No | Application / operating conditions (max 1000 chars) |
| `lang` | string | No | `"en"` or `"zh"` (default `"en"`) |
| `website` | string | No | Honeypot field — MUST be empty; non-empty requests should be rejected silently or with `400` |
| `photos` | File[] | No | Repeated `photos` field, 0–3 files (1–3 recommended for `replacement`). Allowed MIME: `image/jpeg`, `image/png`, `image/webp`. Max `10 MB` (`10485760` bytes) per file |

### Server Responsibilities
1. Validate MIME type **and** file magic bytes (JPEG/PNG/WebP), filename sanitization, and size (`<= 10 MB` per file, max 3 files).
2. Enforce rate limiting / anti-spam (honeypot + IP throttle).
3. Store uploaded nameplate photos privately (never expose public directory listing or unauthenticated public URLs) with a clear retention policy (e.g., 30–90 days).
4. Deliver an email notification (including inquiry fields and attached/linked nameplate photos) to `noahluke1105@gmail.com`.
5. Never automatically promise drop-in compatibility or fabricated response times; sales engineers verify operating conditions manually.

### Success Response `201 Created`
```json
{
  "ok": true,
  "inquiryId": "CMK-20261129-A1B2",
  "receivedAt": "2026-11-29T05:30:00.000Z",
  "message": "Inquiry received. Our engineering team will review your operating conditions."
}
```

### Error Responses (`400`, `413`, `415`, `429`, `500`)
```json
{
  "ok": false,
  "error": {
    "code": "INVALID_FILE_TYPE",
    "message": "Only JPG, PNG, and WebP images up to 10 MB are accepted.",
    "field": "photos"
  }
}
```
Recommended error codes: `VALIDATION_ERROR`, `MISSING_REQUIRED_FIELD`, `INVALID_EMAIL`, `TOO_MANY_FILES`, `FILE_TOO_LARGE`, `INVALID_FILE_TYPE`, `RATE_LIMITED`, `DELIVERY_FAILED`.

---

## 3. Product Catalog (Optional Dynamic Sync)

`GET /api/products`

**Response `200 OK`**:
```json
{
  "ok": true,
  "products": [
    {
      "model": "4DC-5.2",
      "slug": "4dc-5-2-compatible-compressor",
      "cylinders": 4,
      "nominalPower": { "hp": 5, "kw": 3.7 },
      "displacementM3H": 26.8,
      "netWeightKg": 86,
      "datasheetUrl": "/api/products/4dc-5-2-compatible-compressor/datasheet?lang=en",
      "drawingUrl": "/api/products/4dc-5-2-compatible-compressor/drawing"
    }
  ]
}
```

---

## 4. Model Technical Datasheet Download (Open Access)

`GET /api/products/:slug/datasheet?lang=en|zh`

- **Access**: Open (no login required).
- **Behavior**: Returns an official PDF datasheet for the requested model (`4dc-5-2-compatible-compressor`, `4tcs-8-2-compatible-compressor`, `4pcs-10-2-compatible-compressor`, `4pcs-15-2-compatible-compressor`, `4g-20-2-compatible-compressor`, `6g-30-2-compatible-compressor`, `6f-40-2-compatible-compressor`).
- **Headers**:
  - `Content-Type: application/pdf`
  - `Content-Disposition: attachment; filename="COOLMEIKE-4DC-5.2-datasheet-en.pdf"`
- **Fallback behavior**: Until this endpoint returns `200` with `application/pdf`, the frontend automatically falls back to generating and downloading a clean, print-ready engineering datasheet (`.html`) and full-lineup `.csv` from `src/products.js`.

---

## 5. Outline Drawing Download (Open Access)

`GET /api/products/:slug/drawing`

- **Access**: Open (no login required).
- **Headers**:
  - `Content-Type: application/pdf` (or `image/jpeg` / `application/dxf` as available)
  - `Content-Disposition: attachment; filename="COOLMEIKE-4DC-5.2-outline.pdf"`

---

## 6. Deployment & `worker/index.js` Routing Notes

If deploying via Cloudflare Workers / Sites (`worker/index.js`):
- Route `/api/*` before `env.ASSETS.fetch(request)` so API requests are never treated as static assets or rewritten to `/index.html`.
- Note that `tests/sites-worker.test.mjs` already tests that missing `/api/*` requests return `404` instead of `/index.html`. Keep that invariant intact.
