import { nominalPowerText, productDescription, productTitle, specificationGroups } from './products.js';

const API_BASE = ((typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE) || '').replace(/\/$/, '');
const INQUIRY_BASE = (typeof __INQUIRY_ORIGIN__ !== 'undefined' && __INQUIRY_ORIGIN__) || API_BASE;

export class ApiError extends Error {
  constructor(code, message, field) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.field = field;
  }
}

export function apiUrl(path) {
  return `${API_BASE}${path}`;
}

/**
 * Submit an inquiry (quote or nameplate replacement) to POST /api/inquiries.
 * Throws ApiError('BACKEND_UNAVAILABLE', ...) when running on static hosting without the backend.
 */
export async function submitInquiry(formData) {
  let response;
  try {
    response = await fetch(`${INQUIRY_BASE}/api/inquiries`, {
      method: 'POST',
      body: formData,
      headers: { Accept: 'application/json' },
    });
  } catch {
    throw new ApiError(
      'BACKEND_UNAVAILABLE',
      'Unable to reach the inquiry server right now. Please use WhatsApp or Email below to send your inquiry.',
    );
  }

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new ApiError(
      'BACKEND_UNAVAILABLE',
      'Unable to reach the inquiry server right now. Please use WhatsApp or Email below to send your inquiry.',
    );
  }

  const payload = await response.json();
  if (!response.ok || !payload?.ok) {
    const err = payload?.error || {};
    throw new ApiError(
      err.code || `HTTP_${response.status}`,
      err.message || `Request failed (${response.status}).`,
      err.field,
    );
  }

  return payload;
}

function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function escapeHtml(text) {
  return String(text ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function buildDatasheetHtml(product, lang) {
  const groups = specificationGroups(product, lang);
  const title = productTitle(product, lang);
  const desc = productDescription(product, lang);
  const d = product.dimensions;
  const isZh = lang === 'zh';

  const tablesHtml = groups
    .map(
      (g) => `
      <section class="spec-card">
        <h2>${escapeHtml(g.title)}</h2>
        <table>
          <tbody>
            ${g.rows
              .map(
                ([k, v]) => `
              <tr>
                <th>${escapeHtml(k)}</th>
                <td>${escapeHtml(v).replaceAll('\n', '<br/>')}</td>
              </tr>`,
              )
              .join('')}
          </tbody>
        </table>
      </section>`,
    )
    .join('');

  return `<!doctype html>
<html lang="${isZh ? 'zh-CN' : 'en'}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(product.model)} — COOLMEIKE ${isZh ? '技术参数规格书' : 'Technical Datasheet'}</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 32px; font-family: 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', Arial, sans-serif; color: #0f172a; background: #fff; }
    .sheet { max-width: 960px; margin: 0 auto; border: 1px solid #cbd5e1; }
    .sheet-head { background: #0c1219; color: #fff; padding: 24px 28px; display: flex; justify-content: space-between; gap: 20px; align-items: flex-end; }
    .eyebrow { font-family: Consolas, monospace; font-size: 11px; letter-spacing: 0.14em; color: #38bdf8; margin: 0 0 8px; text-transform: uppercase; }
    h1 { margin: 0; font-size: 28px; font-weight: 600; letter-spacing: -0.02em; }
    .head-meta { text-align: right; font-family: Consolas, monospace; font-size: 12px; color: #cbd5e1; line-height: 1.6; }
    .lead { padding: 20px 28px; border-bottom: 1px solid #d4dce5; background: #f8fafc; font-size: 14px; line-height: 1.65; color: #334155; }
    .metrics { display: grid; grid-template-columns: repeat(4, 1fr); border-bottom: 1px solid #d4dce5; }
    .metrics div { padding: 16px 20px; border-right: 1px solid #d4dce5; }
    .metrics div:last-child { border-right: 0; }
    .metrics span { display: block; font-size: 11px; color: #64748b; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 6px; }
    .metrics strong { font-family: Consolas, monospace; font-size: 18px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; padding: 24px 28px; }
    .spec-card { border: 1px solid #d4dce5; }
    .spec-card h2 { margin: 0; padding: 11px 14px; background: #eef2f6; border-bottom: 1px solid #d4dce5; font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; }
    table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
    th, td { padding: 9px 14px; border-bottom: 1px solid #e2e8f0; text-align: left; vertical-align: top; }
    th { color: #475569; font-weight: 500; width: 46%; }
    td { font-family: Consolas, monospace; font-variant-numeric: tabular-nums; }
    tr:last-child th, tr:last-child td { border-bottom: 0; }
    .outline-bar { margin: 0 28px 20px; padding: 12px 16px; border: 1px solid #d4dce5; background: #f8fafc; font-family: Consolas, monospace; font-size: 12.5px; }
    .notice { margin: 0 28px 24px; padding: 12px 16px; border-left: 3px solid #0066b3; background: #f1f5f9; font-size: 11.5px; line-height: 1.6; color: #334155; }
    .sheet-foot { padding: 14px 28px; border-top: 1px solid #d4dce5; font-size: 11.5px; color: #475569; display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
    @media print { body { padding: 0; } .sheet { border: 0; } }
    @media (max-width: 700px) { .metrics, .grid { grid-template-columns: 1fr; } .sheet-head { flex-direction: column; align-items: flex-start; } .head-meta { text-align: left; } }
  </style>
</head>
<body>
  <article class="sheet">
    <header class="sheet-head">
      <div>
        <p class="eyebrow">COOLMEIKE · ${isZh ? '技术规格书' : 'TECHNICAL DATASHEET'}</p>
        <h1>${escapeHtml(title)}</h1>
      </div>
      <div class="head-meta">
        <div>MODEL: ${escapeHtml(product.model)}</div>
        <div>${escapeHtml(isZh ? '玉环民主制冷实业有限公司' : 'Yuhuan Minzhu Refrigeration Industrial Co., Ltd.')}</div>
      </div>
    </header>
    <p class="lead">${escapeHtml(desc)}</p>
    <div class="metrics">
      <div><span>${isZh ? '名义功率' : 'Nominal Power'}</span><strong>${escapeHtml(nominalPowerText(product))}</strong></div>
      <div><span>${isZh ? '气缸数量' : 'Cylinders'}</span><strong>${product.cylinders}</strong></div>
      <div><span>${isZh ? '排气量' : 'Displacement'}</span><strong>${product.displacementM3H} m³/h</strong></div>
      <div><span>${isZh ? '净重' : 'Net Weight'}</span><strong>${product.netWeightKg} kg</strong></div>
    </div>
    <div class="grid">${tablesHtml}</div>
    <div class="outline-bar">
      ${isZh ? '外形尺寸参考' : 'OUTLINE DIMENSIONS'}: A ${d.lengthMm} · B ${d.widthMm} · C ${d.heightMm} · D ${d.footingLengthMm} · E ${d.footingWidthMm} mm
    </div>
    <aside class="notice">
      <strong>${isZh ? '兼容性说明' : 'Compatibility Notice'}:</strong>
      BITZER® is a trademark of its respective owner. BITZER model references are used solely for compatibility and product identification purposes. COOLMEIKE compressors are independently manufactured and are not original BITZER products. COOLMEIKE is not affiliated with, authorized by, sponsored by, or endorsed by BITZER.
      ${isZh ? ' 订购或安装前请与我方确认实际工况、电源、制冷剂及安装尺寸。' : ' Confirm operating conditions, power supply, refrigerant, and mounting dimensions with our team before ordering.'}
    </aside>
    <footer class="sheet-foot">
      <span>WhatsApp: +86 19557964334 · Email: noahluke1105@gmail.com · Tel: +86 13905866435</span>
      <span>coolmeike.com</span>
    </footer>
  </article>
</body>
</html>`;
}

/**
 * Open model datasheet download.
 * Tries GET /api/products/:slug/datasheet first; falls back to generating a clean
 * self-contained HTML engineering datasheet from verified factory data.
 */
export async function downloadProductDatasheet(product, lang = 'en') {
  const safeModel = product.model.replace(/[^a-zA-Z0-9._-]/g, '-');
  try {
    const res = await fetch(
      apiUrl(`/api/products/${encodeURIComponent(product.slug)}/datasheet?lang=${encodeURIComponent(lang)}`),
      { method: 'GET' },
    );
    const type = res.headers.get('content-type') || '';
    if (res.ok && (type.includes('application/pdf') || type.includes('application/octet-stream'))) {
      const blob = await res.blob();
      triggerBlobDownload(blob, `COOLMEIKE-${safeModel}-datasheet-${lang}.pdf`);
      return { source: 'server-pdf' };
    }
  } catch {
    // Fall back cleanly to local datasheet generation when backend is offline/unavailable.
  }

  const html = buildDatasheetHtml(product, lang);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  triggerBlobDownload(blob, `COOLMEIKE-${safeModel}-datasheet-${lang}.html`);
  return { source: 'local-html' };
}

function csvCell(value) {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replaceAll('"', '""')}"`;
  }
  return str;
}

/**
 * Open CSV specification matrix download for all catalog models.
 */
export function downloadCatalogCsv(products, lang = 'en') {
  const isZh = lang === 'zh';
  const headers = isZh
    ? [
        '型号',
        '系列',
        '名义功率 (HP)',
        '名义功率 (kW)',
        '气缸数',
        '缸径 (mm)',
        '排气量 (m3/h)',
        '最大运行电流 (A)',
        '最大功率消耗 (kW)',
        '启动电流 (A)',
        '电源 50Hz',
        '电源 60Hz',
        '排气接口 (mm / inch)',
        '吸气接口 (mm / inch)',
        '外形尺寸 LxWxH (mm)',
        '底脚尺寸 (mm)',
        '油量 (L)',
        '净重 (kg)',
      ]
    : [
        'Model',
        'Series',
        'Nominal Power (HP)',
        'Nominal Power (kW)',
        'Cylinders',
        'Cylinder Diameter (mm)',
        'Displacement (m3/h)',
        'Max Operating Current (A)',
        'Max Power Consumption (kW)',
        'Starting Current (A)',
        'Power Supply 50Hz',
        'Power Supply 60Hz',
        'Discharge Connection',
        'Suction Connection',
        'Dimensions LxWxH (mm)',
        'Footing Size (mm)',
        'Oil Volume (L)',
        'Net Weight (kg)',
      ];

  const rows = products.map((p) => [
    p.model,
    p.series,
    p.nominalPower.hp,
    p.nominalPower.kw.toFixed(1),
    p.cylinders,
    p.cylinderDiameterMm,
    p.displacementM3H,
    p.electrical.maxOperatingCurrentA,
    p.electrical.maxPowerConsumptionKw,
    p.electrical.startingCurrentA,
    p.electrical.powerSupply50Hz,
    p.electrical.powerSupply60Hz,
    `${p.connections.dischargeMm} mm / ${p.connections.dischargeInch}"`,
    `${p.connections.suctionMm} mm / ${p.connections.suctionInch}"`,
    `${p.dimensions.lengthMm} x ${p.dimensions.widthMm} x ${p.dimensions.heightMm}`,
    `${p.dimensions.footingLengthMm} x ${p.dimensions.footingWidthMm}`,
    Number.isInteger(p.oilVolumeL) ? p.oilVolumeL.toFixed(1) : p.oilVolumeL,
    p.netWeightKg,
  ]);

  const csv = '\uFEFF' + [headers, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  triggerBlobDownload(blob, `COOLMEIKE-compressor-specs-${lang}.csv`);
}
