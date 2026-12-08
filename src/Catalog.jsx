import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileSpreadsheet,
  Menu,
  Upload,
  X,
} from 'lucide-react';
import { BrandMark } from './BrandMark.jsx';
import { asset } from './assets.js';
import { trackEvent } from './analytics.js';
import { ApiError, downloadCatalogCsv, downloadProductDatasheet, submitInquiry } from './api.js';
import {
  nominalPowerText,
  popularProducts,
  productDescription,
  productSeo,
  productTitle,
  specificationGroups,
} from './products.js';

// Every fresh page load starts in English; the language switch still works in-page.
export const initialLanguage = () => 'en';
export const detailUrl = (p) => asset(`products/${p.slug}/`);
const choose = (lang, en, zh) => (lang === 'zh' ? zh : en);

export function productWhatsAppUrl(p, lang = 'en') {
  const message =
    lang === 'zh'
      ? `您好，我需要了解 COOLMEIKE ${p.model}（${p.nominalPower.hp} HP）兼容型半封闭压缩机的报价与货期：https://coolmeike.com/products/${p.slug}/`
      : `Hi COOLMEIKE, I need a quote and lead time for the ${p.model} (${p.nominalPower.hp} HP) compatible semi-hermetic compressor: https://coolmeike.com/products/${p.slug}/`;
  return `https://wa.me/8619557964334?text=${encodeURIComponent(message)}`;
}

function getRelatedProducts(product) {
  const index = popularProducts.findIndex((item) => item.slug === product.slug);
  if (index === -1) return popularProducts.slice(0, 3);
  const picked = [];
  for (let offset = 1; offset < popularProducts.length && picked.length < 3; offset += 1) {
    if (index - offset >= 0) picked.push(popularProducts[index - offset]);
    if (picked.length < 3 && index + offset < popularProducts.length) {
      picked.push(popularProducts[index + offset]);
    }
  }
  return picked;
}

// Source-page coordinates at 1344 px width; CSS windows preserve every source pixel.
const photos = {
  small: [24, 450, 438, 345, 274],
  medium: [24, 832, 292, 410, 270],
  large: [26, 112, 894, 452, 295],
};
const drawings = {
  small: [25, 155, 327, 1035, 590],
  medium: [25, 155, 327, 1035, 590],
  large: [27, 95, 403, 1150, 352],
  six: [27, 95, 869, 1150, 345],
};

export function SourceFigure({ product, drawing = false, lang = 'en' }) {
  if (!drawing && product.photo) {
    const { src, width, height } = product.photo;
    return (
      <div className="source-figure product-photo" style={{ width: '100%' }}>
        <img
          src={asset(src)}
          width={width}
          height={height}
          alt={choose(lang, `${product.model} product photograph`, `${product.model} 产品实拍`)}
          loading="eager"
          style={{ position: 'static', display: 'block', width: '100%', height: 'auto', maxWidth: '100%' }}
        />
      </div>
    );
  }
  const [page, x, y, w, h] = drawing ? drawings[product.drawingFamily] : photos[product.photoFamily];
  return (
    <div className={'source-figure ' + (drawing ? 'drawing' : '')} style={{ width: '100%' }}>
      <svg width={w} height={h} aria-hidden="true" style={{ display: 'block', width: '100%', height: 'auto' }} />
      <img
        src={asset(`assets/catalog/page-${page}.jpg`)}
        alt={choose(
          lang,
          drawing ? 'Factory series outline drawing' : 'Factory series product photograph',
          drawing ? '工厂样本系列外形图' : '工厂样本系列产品照片',
        )}
        loading="eager"
        style={{
          width: `${(1344 / w) * 100}%`,
          left: `${(-x / w) * 100}%`,
          top: `${(-y / h) * 100}%`,
        }}
      />
    </div>
  );
}

export function CompatibilityNotice({ lang = 'en' }) {
  return (
    <aside className="compatibility">
      <strong>{choose(lang, 'Compatibility notice', '兼容性说明')}</strong>
      <p>
        BITZER® is a trademark of its respective owner.
        <br />
        BITZER model references are used solely for compatibility and product identification purposes.
        <br />
        COOLMEIKE compressors are independently manufactured and are not original BITZER products.
        <br />
        COOLMEIKE is not affiliated with, authorized by, sponsored by, or endorsed by BITZER.
      </p>
      {lang === 'zh' && (
        <p>
          BITZER® 商标归其所有者所有，型号仅用于兼容参考及产品识别。COOLMEIKE 产品独立制造，非 BITZER 原厂产品，与 BITZER 无关联、授权、赞助或背书关系。
        </p>
      )}
    </aside>
  );
}

export function ProductCard({ product: p, lang, onQuote }) {
  const [downloading, setDownloading] = useState(false);

  async function handleDownload() {
    setDownloading(true);
    try {
      await downloadProductDatasheet(p, lang);
      trackEvent('datasheet_download', { model: p.model, format: 'datasheet' });
    } finally {
      setTimeout(() => setDownloading(false), 600);
    }
  }

  return (
    <article className="catalog-card">
      <a className="catalog-card-media" href={detailUrl(p)} aria-label={productTitle(p, lang)}>
        <span className="scope-badge">
          {p.photo ? choose(lang, 'ACTUAL UNIT', '实机实拍') : choose(lang, 'SERIES PHOTO', '系列图')}
        </span>
        <SourceFigure product={p} lang={lang} />
      </a>
      <div className="catalog-card-body">
        <span className="eyebrow">
          COOLMEIKE · {p.cylinders} {choose(lang, 'CYL', '缸')}
        </span>
        <h3>
          <a href={detailUrl(p)}>{p.model}</a>
        </h3>
        <dl className="catalog-spec-list">
          <div>
            <dt>{choose(lang, 'Power', '名义功率')}</dt>
            <dd>{nominalPowerText(p)}</dd>
          </div>
          <div>
            <dt>{choose(lang, 'Displacement', '排气量')}</dt>
            <dd>{p.displacementM3H} m³/h</dd>
          </div>
          <div>
            <dt>{choose(lang, 'Net Weight', '净重')}</dt>
            <dd>{p.netWeightKg} kg</dd>
          </div>
        </dl>
        <div className="catalog-actions">
          <a href={detailUrl(p)}>
            {choose(lang, 'Details', '详情')}
            <ArrowUpRight size={14} />
          </a>
          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            title={choose(lang, `Download ${p.model} datasheet`, `下载 ${p.model} 规格书`)}
          >
            <Download size={14} />
            {downloading ? choose(lang, 'Saved', '已下载') : choose(lang, 'Spec', '规格书')}
          </button>
          <a
            className="action-primary"
            href="#contact"
            onClick={(e) => {
              if (onQuote) {
                e.preventDefault();
                onQuote(p.model);
              }
            }}
          >
            {choose(lang, 'Quote', '询价')}
            <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </article>
  );
}

export function CompareModels({ lang }) {
  return (
    <div id="compare-models" className="compare-block">
      <div className="compare-header">
        <div>
          <h3>{choose(lang, 'Model Specification Matrix', '型号参数对比表')}</h3>
          <p className="compare-sub">
            {choose(
              lang,
              'Factory sample specifications across all seven models. Open datasheet downloads available per model or as CSV.',
              '七款主推型号工厂样本参数对照，支持单型号规格书及全系列 CSV 表格开放下载。',
            )}
          </p>
        </div>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => {
            downloadCatalogCsv(popularProducts, lang);
            trackEvent('datasheet_download', { model: 'All models', format: 'csv' });
          }}
        >
          <FileSpreadsheet size={15} />
          {choose(lang, 'Download CSV Matrix', '下载参数总表 (CSV)')}
        </button>
      </div>
      <div className="table-scroll" tabIndex="0" role="region" aria-label={choose(lang, 'Model comparison', '型号对比')}>
        <table>
          <thead>
            <tr>
              {choose(
                lang,
                ['Model', 'HP', 'kW', 'Cylinders', 'Displacement (m³/h)', 'Net Weight (kg)', 'Datasheet'],
                ['型号', 'HP', 'kW', '气缸数', '排气量 (m³/h)', '净重 (kg)', '规格书'],
              ).map((t) => (
                <th key={t} scope="col">
                  {t}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {popularProducts.map((p) => (
              <tr key={p.model}>
                <th scope="row">
                  <a href={detailUrl(p)}>{p.model} ↗</a>
                </th>
                <td>{p.nominalPower.hp}</td>
                <td>{p.nominalPower.kw.toFixed(1)}</td>
                <td>{p.cylinders}</td>
                <td>{p.displacementM3H}</td>
                <td>{p.netWeightKg}</td>
                <td>
                  <button
                    type="button"
                    className="table-download-btn"
                    onClick={() => downloadProductDatasheet(p, lang)}
                  >
                    <Download size={13} />
                    {choose(lang, 'Download', '下载')}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function FeaturedProducts({ lang, onQuote }) {
  const [cylinders, setCylinders] = useState(0);
  const [query, setQuery] = useState('');
  const matches = popularProducts.filter(
    (p) => (!cylinders || p.cylinders === cylinders) && p.model.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const fourCount = popularProducts.filter((p) => p.cylinders === 4).length;
  const sixCount = popularProducts.filter((p) => p.cylinders === 6).length;

  return (
    <div className="featured">
      <div className="catalog-heading">
        <div>
          <p className="eyebrow">01 / {choose(lang, 'COMPRESSOR LINEUP', '核心压缩机系列')}</p>
          <h2>{choose(lang, 'Seven Standard Models', '七款标准主推型号')}</h2>
        </div>
        <div className="catalog-heading-actions">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              downloadCatalogCsv(popularProducts, lang);
              trackEvent('datasheet_download', { model: 'All models', format: 'csv' });
            }}
          >
            <FileSpreadsheet size={15} />
            {choose(lang, 'Download Spec Table (CSV)', '下载全系参数表 (CSV)')}
          </button>
          <a className="quiet-link" href="#compare-models">
            {choose(lang, 'Compare specifications', '参数对比表')} ↓
          </a>
        </div>
      </div>

      <p className="catalog-lead">
        {choose(
          lang,
          `${popularProducts.length} independently manufactured semi-hermetic models covering 5–40 HP. Inspect full technical parameters, download individual datasheets, or jump directly to quotation.`,
          `精选 ${popularProducts.length} 款自主制造半封闭压缩机型号，覆盖 5–40 HP。支持查看详细参数、开放下载单型号规格书或直接发起询价。`,
        )}
      </p>

      <div className="model-toolbar">
        <div className="model-filters" role="group" aria-label={choose(lang, 'Filter compressor series', '筛选压缩机系列')}>
          {[
            [0, choose(lang, `All (${popularProducts.length})`, `全部型号 (${popularProducts.length})`)],
            [4, choose(lang, `4-Cylinder (${fourCount})`, `4 缸系列 (${fourCount})`)],
            [6, choose(lang, `6-Cylinder (${sixCount})`, `6 缸系列 (${sixCount})`)],
          ].map(([n, text]) => (
            <button key={n} type="button" aria-pressed={cylinders === n} onClick={() => setCylinders(n)}>
              {text}
            </button>
          ))}
        </div>

        <label className="model-search">
          <span>{choose(lang, 'Find a model', '搜索型号')}</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. 4G-20.2"
          />
        </label>
      </div>

      <p className="model-results" role="status">
        {choose(
          lang,
          `${matches.length} ${matches.length === 1 ? 'model' : 'models'} shown`,
          `当前显示 ${matches.length} 个型号`,
        )}
      </p>

      <div className="catalog-grid">
        {matches.map((p) => (
          <ProductCard key={p.model} product={p} lang={lang} onQuote={onQuote} />
        ))}
      </div>

      {matches.length === 0 && (
        <div className="catalog-empty">
          <h3>{choose(lang, 'No matching model in this selection.', '当前筛选中没有匹配型号。')}</h3>
          <p>
            {choose(
              lang,
              'Reset filters or switch to nameplate replacement inquiry if you are matching another model.',
              '请重置筛选条件，或在下方上传铭牌照片查询其他替代型号。',
            )}
          </p>
          <div className="catalog-empty-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setQuery('');
                setCylinders(0);
              }}
            >
              {choose(lang, 'Reset filters', '重置筛选')}
            </button>
            <a className="btn btn-sm" href="#contact">
              {choose(lang, 'Ask about another model', '咨询其他型号')}
            </a>
          </div>
        </div>
      )}

      <CompareModels lang={lang} />
      <CompatibilityNotice lang={lang} />
    </div>
  );
}

export function SpecificationTable({ product, lang }) {
  return (
    <div className="spec-grid">
      {specificationGroups(product, lang).map((g) => (
        <section key={g.title}>
          <h3>{g.title}</h3>
          <table>
            <tbody>
              {g.rows.map(([k, v]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </div>
  );
}

const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const MAX_ATTACHMENT_BYTES = 16 * 1024 * 1024;
const MAX_FILES = 3;

export function InquirySummary({ lang, context, defaultModel = '' }) {
  const [mode, setMode] = useState('quote');
  const [model, setModel] = useState(() => {
    if (defaultModel && popularProducts.some((p) => p.model === defaultModel)) {
      return defaultModel;
    }
    if (typeof window === 'undefined') return '';
    const q = new URLSearchParams(window.location.search).get('model');
    return popularProducts.some((p) => p.model === q) ? q : '';
  });
  const [customModel, setCustomModel] = useState('');
  const [quantity, setQuantity] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [powerSupply, setPowerSupply] = useState('');
  const [refrigerant, setRefrigerant] = useState('');
  const [application, setApplication] = useState('');
  const [website, setWebsite] = useState('');
  const [photosList, setPhotosList] = useState([]);
  const [fileError, setFileError] = useState('');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);
  const [backendFallback, setBackendFallback] = useState(false);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (context?.model && popularProducts.some((p) => p.model === context.model)) {
      setMode('quote');
      setModel(context.model);
      setCustomModel('');
      setCopied(false);
      setSubmitResult(null);
      setFormError('');
    } else if (context?.text) {
      if (context.mode) setMode(context.mode);
      setModel('other');
      setCustomModel(context.text);
      setCopied(false);
      setSubmitResult(null);
      setFormError('');
    }
  }, [context]);

  useEffect(() => {
    return () => {
      photosList.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    };
  }, [photosList]);

  const selectedModel =
    mode === 'replacement'
      ? customModel.trim() || 'Replacement check (see nameplate / operating notes)'
      : model === 'other'
        ? customModel.trim() || 'Other models - please advise'
        : model;

  const summaryLines = [
    'COOLMEIKE Inquiry',
    `Mode: ${mode === 'replacement' ? 'Find a Replacement' : 'Model Quotation'}`,
    `Model: ${selectedModel || 'Please advise'}`,
    `Quantity: ${quantity || 'To be confirmed'}`,
    country.trim() ? `Country/Region: ${country.trim()}` : null,
    email.trim() ? `Customer Email: ${email.trim()}` : null,
    powerSupply.trim() ? `Power Supply: ${powerSupply.trim()}` : null,
    refrigerant.trim() ? `Refrigerant: ${refrigerant.trim()}` : null,
    application.trim() ? `Notes: ${application.trim()}` : null,
    photosList.length > 0 ? `Nameplate photos selected on web: ${photosList.length} (attach in chat/email)` : null,
  ].filter(Boolean);

  const summary = summaryLines.join('\n');
  const whatsappUrl = `https://wa.me/8619557964334?text=${encodeURIComponent(summary)}`;
  const mailtoUrl = `mailto:noahluke1105@gmail.com?subject=${encodeURIComponent(
    'COOLMEIKE inquiry' + (selectedModel ? ' - ' + selectedModel : ''),
  )}&body=${encodeURIComponent(summary)}`;

  function handleFileSelect(event) {
    const incoming = Array.from(event.target.files || []);
    event.target.value = '';
    if (incoming.length === 0) return;

    setFileError('');
    const next = [...photosList];

    for (const file of incoming) {
      if (next.length >= MAX_FILES) {
        setFileError(
          choose(
            lang,
            `Maximum ${MAX_FILES} photos allowed per inquiry.`,
            `单次询盘最多支持上传 ${MAX_FILES} 张照片。`,
          ),
        );
        break;
      }
      if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
        setFileError(
          choose(
            lang,
            `${file.name}: only JPG, PNG, or WebP images are supported.`,
            `${file.name}：仅支持 JPG、PNG 或 WebP 图片格式。`,
          ),
        );
        continue;
      }
      if (file.size > MAX_FILE_BYTES) {
        setFileError(
          choose(
            lang,
            `${file.name} exceeds the 10 MB size limit.`,
            `${file.name} 超过单张 10 MB 限制。`,
          ),
        );
        continue;
      }
      if (next.reduce((total, item) => total + item.file.size, file.size) > MAX_ATTACHMENT_BYTES) {
        setFileError(choose(lang, 'Photos must be 16 MB or smaller in total.', '照片总大小不能超过 16 MB。'));
        continue;
      }
      next.push({
        id: `${file.name}-${file.size}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        file,
        previewUrl: URL.createObjectURL(file),
      });
    }
    setPhotosList(next);
  }

  function removePhoto(id) {
    setPhotosList((prev) => {
      const removed = prev.find((p) => p.id === id);
      if (removed) URL.revokeObjectURL(removed.previewUrl);
      return prev.filter((p) => p.id !== id);
    });
    setFileError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError('');
    setBackendFallback(false);
    setSubmitResult(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError(
        choose(
          lang,
          'Please enter a valid contact email address so our team can reply.',
          '请填写有效的联系邮箱，以便我们回复报价或适配结果。',
        ),
      );
      return;
    }

    if (mode === 'replacement' && !country.trim()) {
      setFormError(
        choose(
          lang,
          'Please enter your country or region for replacement inquiries.',
          '替换选型请填写所在国家或地区。',
        ),
      );
      return;
    }

    const fd = new FormData();
    fd.append('mode', mode);
    fd.append('model', mode === 'replacement' ? 'other' : model || 'other');
    fd.append('customModel', customModel.trim());
    fd.append('quantity', quantity.trim());
    fd.append('email', trimmedEmail);
    fd.append('country', country.trim());
    fd.append('powerSupply', powerSupply.trim());
    fd.append('refrigerant', refrigerant.trim());
    fd.append('application', application.trim());
    fd.append('lang', lang);
    fd.append('website', website);
    photosList.forEach((item) => fd.append('photos', item.file, item.file.name));

    setSubmitting(true);
    try {
      const result = await submitInquiry(fd);
      trackEvent('inquiry_submit', { mode, model: selectedModel || 'Please advise' });
      setSubmitResult(result);
    } catch (err) {
      if (err instanceof ApiError && err.code === 'BACKEND_UNAVAILABLE') {
        setBackendFallback(true);
        setFormError(
          choose(
            lang,
            'Unable to reach the inquiry server right now. Your entered information is kept below — please send it directly via WhatsApp or Email (attach your nameplate photo in the chat/email).',
            '暂时无法连接表单服务器。您填写的内容已完整保留，请点击下方 WhatsApp 或邮件直接发送（可在聊天或邮件中附上铭牌照片）。',
          ),
        );
      } else {
        setFormError(
          err?.message ||
            choose(
              lang,
              'Submission failed. Your information is preserved — please retry or use WhatsApp/Email.',
              '提交未成功，您的输入已保留，请重试或改用 WhatsApp / 邮件发送。',
            ),
        );
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="inquiry-summary" onSubmit={handleSubmit} noValidate>
      <h3>{choose(lang, 'Engineering Inquiry & Nameplate Check', '技术询价与铭牌替换')}</h3>

      <div className="inquiry-paths" role="group" aria-label={choose(lang, 'Inquiry mode', '选择咨询方式')}>
        <button
          type="button"
          aria-pressed={mode === 'quote'}
          onClick={() => {
            setMode('quote');
            setFormError('');
            setBackendFallback(false);
          }}
        >
          {choose(lang, 'Request a Quote', '型号报价')}
        </button>
        <button
          type="button"
          aria-pressed={mode === 'replacement'}
          onClick={() => {
            setMode('replacement');
            setFormError('');
            setBackendFallback(false);
          }}
        >
          {choose(lang, 'Find a Replacement', '上传铭牌找替换')}
        </button>
      </div>

      {mode === 'replacement' && (
        <div className="upload-box">
          <div className="upload-box-head">
            <div>
              <strong>{choose(lang, 'Nameplate or Equipment Photos (1–3)', '铭牌或设备照片（1–3 张）')}</strong>
              <span className="field-hint">
                {choose(
                  lang,
                  'JPG, PNG, WebP · 10 MB per photo, 16 MB total. Show the model, voltage and refrigerant.',
                  '支持 JPG / PNG / WebP，单张限 10 MB，总计限 16 MB。请拍清型号、电源与制冷剂。',
                )}
              </span>
            </div>
            <button
              type="button"
              className="upload-trigger"
              onClick={() => fileInputRef.current?.click()}
              disabled={photosList.length >= MAX_FILES}
            >
              <Upload size={15} />
              {choose(lang, 'Select Photos', '选择照片')}
            </button>
            <input
              ref={fileInputRef}
              className="upload-input-hidden"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              onChange={handleFileSelect}
            />
          </div>

          {fileError && (
            <div className="status-banner error" role="alert">
              {fileError}
            </div>
          )}

          {photosList.length > 0 && (
            <div className="upload-thumbs">
              {photosList.map((item) => (
                <div className="upload-thumb" key={item.id}>
                  <img src={item.previewUrl} alt={item.file.name} />
                  <span>{item.file.name}</span>
                  <button
                    type="button"
                    className="upload-remove"
                    aria-label={choose(lang, `Remove ${item.file.name}`, `删除 ${item.file.name}`)}
                    onClick={() => removePhoto(item.id)}
                  >
                    <X size={13} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {mode === 'quote' && (
        <>
          <label className="inquiry-field" htmlFor="inquiry-model">
            {choose(lang, 'Compressor Model', '压缩机型号')}
            <select
              id="inquiry-model"
              value={model}
              onChange={(e) => {
                setModel(e.target.value);
                setCopied(false);
              }}
            >
              <option value="">{choose(lang, 'Select a model or advise', '请选择型号或由我们协助选型')}</option>
              {popularProducts.map((p) => (
                <option key={p.model} value={p.model}>
                  {p.model} ({p.nominalPower.hp} HP · {p.displacementM3H} m³/h)
                </option>
              ))}
              <option value="other">{choose(lang, 'Other models / Custom inquiry', '其他型号 / 定制需求')}</option>
            </select>
          </label>

          {model !== 'other' && (
            <button
              type="button"
              className="other-model-link"
              onClick={() => {
                setModel('other');
                setCopied(false);
              }}
            >
              {choose(lang, 'Looking for another model? Enter it here →', '没有找到所需型号？点此手动填写 →')}
            </button>
          )}
        </>
      )}

      {(mode === 'replacement' || model === 'other') && (
        <label className="inquiry-field">
          {mode === 'replacement'
            ? choose(lang, 'Existing / Old Model (optional)', '现有或旧机型号（选填）')
            : choose(lang, 'Model or Requirements (optional)', '型号或需求说明（选填）')}
          <input
            type="text"
            maxLength={300}
            value={customModel}
            onChange={(e) => {
              setCustomModel(e.target.value);
              setCopied(false);
            }}
            placeholder={choose(lang, 'e.g. 4EC-6.2Y or cold room -18°C', '例如：4EC-6.2Y 或 -18°C 冷库配套')}
          />
        </label>
      )}

      <div className="inquiry-grid">
        <label className="inquiry-field">
          {choose(lang, 'Contact Email', '联系邮箱')}
          <span className="inquiry-field-req">*</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="buyer@company.com"
          />
        </label>

        <label className="inquiry-field">
          {choose(lang, 'Country / Region', '国家 / 地区')}
          {mode === 'replacement' && <span className="inquiry-field-req">*</span>}
          <input
            type="text"
            maxLength={120}
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder={choose(lang, 'e.g. Germany / UAE / China', '例如：中国 / 德国 / 阿联酋')}
          />
        </label>

        <label className="inquiry-field">
          {choose(lang, 'Quantity (optional)', '数量（选填）')}
          <input
            type="number"
            min="1"
            step="1"
            value={quantity}
            onChange={(e) => {
              setQuantity(e.target.value);
              setCopied(false);
            }}
            placeholder="1"
          />
        </label>

        <label className="inquiry-field">
          {choose(lang, 'Power Supply / Refrigerant (optional)', '电源 / 制冷剂（选填）')}
          <input
            type="text"
            maxLength={120}
            value={powerSupply}
            onChange={(e) => setPowerSupply(e.target.value)}
            placeholder="380V 50Hz / R404A"
          />
        </label>

        {mode === 'replacement' && (
          <label className="inquiry-field full">
            {choose(lang, 'Refrigerant & Operating Notes (optional)', '制冷剂与工况备注（选填）')}
            <textarea
              maxLength={1000}
              value={application}
              onChange={(e) => setApplication(e.target.value)}
              placeholder={choose(
                lang,
                'Evaporating/condensing temperature, cabinet type, or installation constraints',
                '可补充蒸发/冷凝温度、设备类型或安装空间限制',
              )}
            />
          </label>
        )}
      </div>

      {mode === 'replacement' && (
        <input
          type="hidden"
          value={refrigerant}
          onChange={(e) => setRefrigerant(e.target.value)}
        />
      )}

      <div className="honeypot-field" aria-hidden="true">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>

      {formError && (
        <div className={`status-banner ${backendFallback ? 'info' : 'error'}`} role="alert">
          {formError}
        </div>
      )}

      {submitResult && (
        <div className="status-banner success" role="status">
          <strong>{choose(lang, 'Inquiry submitted', '询盘已提交')}</strong> — {choose(lang, 'Reference ID:', '询盘编号：')}{' '}
          <span className="mono">{submitResult.inquiryId}</span>.{' '}
          {choose(
            lang,
            'Our sales engineering team will review compatibility and operating conditions before quoting.',
            '我们的工程销售团队将人工复核工况与适配性后为您提供报价。',
          )}
        </div>
      )}

      <div className="inquiry-submit-row">
        <button type="submit" className="btn" disabled={submitting}>
          {submitting
            ? choose(lang, 'Submitting…', '提交中…')
            : mode === 'replacement'
              ? choose(lang, 'Submit Nameplate Inquiry', '提交铭牌选型询盘')
              : choose(lang, 'Submit Direct Inquiry', '直接提交询盘')}
          <ArrowRight size={16} />
        </button>

        {(formError || backendFallback) && (
          <button type="submit" className="btn btn-secondary btn-sm" disabled={submitting}>
            {choose(lang, 'Retry', '重试')}
          </button>
        )}
      </div>

      <div className="inquiry-channels">
        <a
          className="btn btn-secondary btn-sm"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { model: selectedModel || 'Please advise', location: 'inquiry_summary' })}
        >
          {choose(lang, 'Chat on WhatsApp', 'WhatsApp 咨询')} ↗
        </a>
        <a className="btn btn-secondary btn-sm" href={mailtoUrl}>
          {choose(lang, 'Email Inquiry', '邮件询价')} ↗
        </a>
        <button
          type="button"
          className="copy-button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(summary);
              setCopied(true);
              setTimeout(() => setCopied(false), 2200);
            } catch {
              window.prompt(choose(lang, 'Copy inquiry', '复制询价内容'), summary);
            }
          }}
        >
          {copied ? <Check size={15} /> : <Copy size={15} />}
          {copied ? choose(lang, 'Copied', '已复制') : choose(lang, 'Copy inquiry details', '复制询价内容')}
        </button>
      </div>

      <div className="nameplate-contact">
        <h4>{choose(lang, 'Manual compatibility review', '人工适配确认说明')}</h4>
        <p>
          {choose(
            lang,
            'Opening WhatsApp or email pre-fills your model and parameters; attach clear nameplate photos directly inside the chat or email if you use external messaging.',
            '点击 WhatsApp 或邮件会自动带入型号与参数；如使用外部聊天或邮件客户端发送，请在会话中附上清晰铭牌照片。',
          )}
        </p>
      </div>
    </form>
  );
}

export function ProductDetail({ product: p, staticLang }) {
  const [lang, setLang] = useState(staticLang || initialLanguage);
  const [menu, setMenu] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const l = (en, zh) => choose(lang, en, zh);

  useEffect(() => {
    const seo = productSeo(p, lang);
    document.title = seo.title;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelector('meta[name="description"]')?.setAttribute('content', seo.description);
  }, [lang, p]);

  const quote = '#product-inquiry';
  const whatsappUrl = productWhatsAppUrl(p, lang);
  const related = getRelatedProducts(p);

  async function handleDatasheetDownload() {
    setDownloading(true);
    try {
      await downloadProductDatasheet(p, lang);
      trackEvent('datasheet_download', { model: p.model, format: 'datasheet' });
    } finally {
      setTimeout(() => setDownloading(false), 600);
    }
  }

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <a className="brand" href={asset('')} aria-label={l('COOLMEIKE home', '库美克首页')}>
            <BrandMark />
          </a>
          <nav className="desktop-nav" aria-label="Main">
            <a href={asset('#products')}>{l('All Models', '全部型号')}</a>
            <a href="#technical">{l('Specifications', '技术参数')}</a>
            <a href="#drawing">{l('Outline Drawing', '外形尺寸')}</a>
          </nav>
          <div className="header-actions">
            <button
              type="button"
              className="language"
              onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}
              aria-label={lang === 'zh' ? 'Switch to English' : '切换中文'}
            >
              <span className={lang === 'zh' ? 'selected' : ''}>中</span>
              <span className="slash">/</span>
              <span className={lang === 'en' ? 'selected' : ''}>EN</span>
            </button>
            <a className="contact-pill" href={quote}>
              {l('Request a Quote', '获取报价')}
              <ArrowUpRight size={16} />
            </a>
            <button
              type="button"
              className="menu-toggle icon-button"
              aria-label={l('Open navigation', '打开导航')}
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {menu && (
        <nav className="mobile-nav">
          <a href={asset('#products')} onClick={() => setMenu(false)}>
            {l('All Models', '全部型号')}
          </a>
          <a href="#technical" onClick={() => setMenu(false)}>
            {l('Specifications', '技术参数')}
          </a>
          <a href="#drawing" onClick={() => setMenu(false)}>
            {l('Outline Drawing', '外形尺寸')}
          </a>
          <a href={quote} onClick={() => setMenu(false)}>
            {l('Request a Quote', '获取报价')}
          </a>
        </nav>
      )}

      <main>
        <section className="detail-hero-band">
          <div className="detail-container">
            <a className="breadcrumb" href={asset('#products')}>
              <ArrowLeft size={14} />
              {l('Products', '产品中心')} / {p.model}
            </a>

            <div className="detail-hero">
              <div className="detail-media-card">
                <SourceFigure product={p} lang={lang} />
                <p className="image-caption">
                  {p.photo
                    ? l(
                        'Product photograph. Confirm the final configuration before ordering.',
                        '产品实拍；订购前请确认最终配置。',
                      )
                    : l(
                        'Factory series photograph. Model configuration may vary.',
                        '工厂样本系列照片；具体型号配置可能不同。',
                      )}
                </p>
              </div>

              <div>
                <p className="eyebrow">
                  COOLMEIKE · {p.cylinders} {l('CYLINDERS', '缸')} · {l('INDEPENDENTLY MANUFACTURED', '独立制造')}
                </p>
                <h1>{productTitle(p, lang)}</h1>
                <p className="detail-hero-desc">{productDescription(p, lang)}</p>
                <div className="detail-actions">
                  <a className="btn" href={quote}>
                    {l('Request a Quote', '获取报价')}
                    <ArrowUpRight size={17} />
                  </a>
                  <a
                    className="btn btn-whatsapp"
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { model: p.model, location: 'product_detail_hero' })}
                  >
                    {l('Chat on WhatsApp', 'WhatsApp 询价')} ↗
                  </a>
                  <button
                    type="button"
                    className="btn btn-ghost-dark"
                    onClick={handleDatasheetDownload}
                    disabled={downloading}
                  >
                    <Download size={16} />
                    {downloading ? l('Datasheet Saved', '规格书已下载') : l('Download Datasheet', '下载规格书')}
                  </button>
                  <a className="btn btn-ghost-dark" href="#drawing">
                    {l('Outline Drawing', '外形图')} ↓
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="detail-page-body">
          <div className="metric-grid">
            {[
              [l('Nominal Power', '名义功率'), nominalPowerText(p)],
              [l('Cylinders', '气缸数'), p.cylinders],
              [l('Displacement', '排气量'), `${p.displacementM3H} m³/h`],
              [l('Net Weight', '净重'), `${p.netWeightKg} kg`],
            ].map(([k, v]) => (
              <div key={k}>
                <span>{k}</span>
                <strong>{v}</strong>
              </div>
            ))}
          </div>

          <section id="technical" className="technical">
            <p className="eyebrow">01 / {l('TECHNICAL SPECIFICATIONS', '技术参数')}</p>
            <h2>{l('Electrical, Connection & Physical Data', '电气、接口与物理参数')}</h2>
            <SpecificationTable product={p} lang={lang} />
          </section>

          <section id="drawing" className="drawing-section">
            <div className="drawing-head">
              <div>
                <p className="eyebrow">02 / {l('OUTLINE DIMENSIONS', '外形尺寸')}</p>
                <h2>{l('Factory series outline drawing', '工厂系列外形图')}</h2>
              </div>
              <a className="btn btn-secondary btn-sm" href={asset(p.technicalDrawing)} target="_blank" rel="noreferrer">
                {l('Open original catalogue page', '打开原始样本页')} ↗
              </a>
            </div>

            <div className="drawing-frame">
              <SourceFigure product={p} drawing lang={lang} />
              <div className="drawing-meta">
                <p className="dimension-line">
                  A {p.dimensions.lengthMm} · B {p.dimensions.widthMm} · C {p.dimensions.heightMm} · D{' '}
                  {p.dimensions.footingLengthMm} · E {p.dimensions.footingWidthMm} mm
                </p>
              </div>
              <p className="drawing-note">
                {l(
                  'Series drawing reproduced from the factory catalogue. Confirm the final configuration and mounting dimensions with us before installation.',
                  '外形图取自工厂样本，为系列示意。安装前请确认具体配置及安装尺寸。',
                )}
              </p>
            </div>
          </section>

          <CompatibilityNotice lang={lang} />

          <section className="related-models" aria-labelledby="related-models-title">
            <div className="related-head">
              <div>
                <p className="eyebrow">03 / {l('RELATED MODELS', '相邻型号推荐')}</p>
                <h2 id="related-models-title">{l('Compare nearby capacities', '对比相近匹数型号')}</h2>
              </div>
              <a className="quiet-link" href={asset('#products')}>
                {l('View all 7 models', '查看全部 7 款')} →
              </a>
            </div>
            <div className="related-grid">
              {related.map((rel) => (
                <a className="related-card" key={rel.slug} href={detailUrl(rel)}>
                  <span className="eyebrow">
                    COOLMEIKE · {rel.cylinders} {l('CYL', '缸')}
                  </span>
                  <h3>{rel.model}</h3>
                  <p>
                    {nominalPowerText(rel)} · {rel.displacementM3H} m³/h · {rel.netWeightKg} kg
                  </p>
                  <span className="related-link">
                    {l('View specs', '查看参数')} <ArrowUpRight size={14} />
                  </span>
                </a>
              ))}
            </div>
          </section>

          <section id="product-inquiry" className="detail-inquiry-section">
            <div className="detail-cta">
              <div>
                <p className="eyebrow">COOLMEIKE · {p.model}</p>
                <h2>{l('Confirm operating conditions with our engineering team.', '与工程销售团队确认工况与报价。')}</h2>
              </div>
              <div className="detail-cta-actions">
                <a
                  className="btn btn-whatsapp"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { model: p.model, location: 'product_detail_bottom_cta' })}
                >
                  {l('Chat on WhatsApp', 'WhatsApp 询价')} ↗
                </a>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleDatasheetDownload}
                  disabled={downloading}
                >
                  <Download size={16} />
                  {l('Download Datasheet', '下载规格书')}
                </button>
              </div>
            </div>
            <InquirySummary lang={lang} defaultModel={p.model} />
          </section>
        </div>
      </main>

      <footer>
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand-wrap">
              <a className="footer-brand-plate" href={asset('')} aria-label="COOLMEIKE">
                <BrandMark />
              </a>
              <span className="footer-tagline">
                {l('YUHUAN MINZHU REFRIGERATION INDUSTRIAL CO., LTD.', '玉环民主制冷实业有限公司')}
              </span>
            </div>
            <a href="#technical" className="back-top">
              {l('Top of specs', '回到参数顶部')} ↑
            </a>
          </div>
          <div className="footer-bottom">
            <span>
              <strong>COOLMEIKE / 库美克</strong> · {l('Liao Industrial Zone, Kanmen, Yuhuan, Zhejiang, China', '浙江省台州市玉环市坎门街道里澳工业区')}
            </span>
            <span>© {new Date().getFullYear()} COOLMEIKE</span>
          </div>
        </div>
      </footer>
    </>
  );
}
