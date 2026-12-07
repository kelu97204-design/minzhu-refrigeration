import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  Phone,
  Copy,
  Check,
  MapPin,
  Pause,
  Play,
} from 'lucide-react';
import { ProductHero, ApplicationGuide } from './HomepageIntro.jsx';
import { BrandMark } from './BrandMark.jsx';
import { RealisticCooling } from './RealisticCooling.jsx';
import { FeaturedProducts, InquirySummary, initialLanguage } from './Catalog.jsx';
import { asset } from './assets.js';
import { trackEvent } from './analytics.js';
import { HeroGallery } from './HeroGallery.jsx';
import { ContactAbout } from './ContactAbout.jsx';
import { copy, products } from './content.js';

const SystemScene = lazy(() => import('./Scenes.jsx').then((m) => ({ default: m.SystemScene })));

export function App() {
  const [lang, setLang] = useState(initialLanguage);
  const t = copy[lang];
  const [application, setApplication] = useState(0);
  const [running, setRunning] = useState(true);
  const [step, setStep] = useState(0);
  const [filter, setFilter] = useState(-1);
  const [detail, setDetail] = useState(null);
  const [interest, setInterest] = useState(null);
  const [menu, setMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const [realistic, setRealistic] = useState(true);
  const [inquiryContext, setInquiryContext] = useState(null);
  const [follow, setFollow] = useState(
    () => typeof window === 'undefined' || !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [shotRequest, setShotRequest] = useState(0);
  const [active, setActive] = useState('top');
  const modal = useRef(null);
  const lastFocus = useRef(null);

  function selectApplication(value) {
    setInquiryContext({ text: value });
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }

  function selectProductModel(model) {
    setInterest(null);
    setInquiryContext({ model });
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title =
      lang === 'zh'
        ? '库美克 COOLMEIKE | 玉环民主制冷实业有限公司'
        : 'COOLMEIKE | Compatible Semi-Hermetic Compressors';
  }, [lang]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRunning(false);
    }
  }, []);

  useEffect(() => {
    if (detail !== null) {
      lastFocus.current = document.activeElement;
      modal.current?.showModal();
    } else if (modal.current?.open) {
      modal.current.close();
      lastFocus.current?.focus();
    }
  }, [detail]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const sections = [...document.querySelectorAll('main > section[id]')];
      const current = sections.filter((s) => s.getBoundingClientRect().top <= 150).at(-1);
      const id = current?.id || 'top';
      setActive(id === 'cooling-cycle' ? 'applications' : id);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  function inquire(i) {
    setInterest(i);
    setInquiryContext({ text: t.productNames[i] });
    setDetail(null);
    setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 0);
  }

  async function copyPhone() {
    try {
      await navigator.clipboard.writeText(lang === 'zh' ? '13905866435' : '+86 13905866435');
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt(t.copy, '+86 13905866435');
    }
  }

  const nav = (id, i) => (
    <a
      aria-current={active === id ? 'location' : undefined}
      href={'#' + id}
      onClick={() => setMenu(false)}
      className={active === id ? 'active' : ''}
    >
      {t.nav[i]}
    </a>
  );

  return (
    <>
      <a className="skip-link" href="#products">
        {lang === 'zh' ? '跳至产品' : 'Skip to products'}
      </a>

      <header className="header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label={lang === 'zh' ? '库美克首页' : 'COOLMEIKE home'}>
            <BrandMark />
          </a>
          <nav className="desktop-nav" aria-label="Main">
            {nav('products', 0)}
            {nav('applications', 1)}
            {nav('about', 2)}
          </nav>
          <div className="header-actions">
            <button
              type="button"
              className="language"
              onClick={() => setLang((l) => (l === 'zh' ? 'en' : 'zh'))}
              aria-label={lang === 'zh' ? 'Switch to English' : '切换中文'}
            >
              <span className={lang === 'zh' ? 'selected' : ''}>中</span>
              <span className="slash">/</span>
              <span className={lang === 'en' ? 'selected' : ''}>EN</span>
            </button>
            <a className="contact-pill" href="#contact">
              {t.contact}
              <ArrowUpRight size={16} />
            </a>
            <button
              type="button"
              className="menu-toggle icon-button"
              aria-label={t.menu}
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
          {nav('products', 0)}
          {nav('applications', 1)}
          {nav('about', 2)}
          <a href="#contact" onClick={() => setMenu(false)}>
            {t.contact}
          </a>
        </nav>
      )}

      <main className="home-main">
        <ProductHero lang={lang} />

        <section id="products" className="products-section">
          <FeaturedProducts lang={lang} onQuote={selectProductModel} />
          <div className="range-divider" />
          <div className="section-heading">
            <p className="eyebrow">{t.productKicker}</p>
            <div className="heading-row">
              <h2>{t.productTitle}</h2>
              <p className="section-intro">{t.productIntro}</p>
            </div>
          </div>

          <div className="product-toolbar">
            <div className="filter-list">
              {[t.all, ...t.filters].map((x, i) => (
                <button
                  key={i}
                  type="button"
                  className={filter === i - 1 ? 'active' : ''}
                  aria-pressed={filter === i - 1}
                  onClick={() => setFilter(i - 1)}
                >
                  {x}
                </button>
              ))}
            </div>
            <span className="product-count">
              {products
                .filter((p) => filter === -1 || filter === p.category)
                .length.toString()
                .padStart(2, '0')}{' '}
              {lang === 'zh' ? '款展示产品' : 'PRODUCTS'}
            </span>
          </div>

          <div className="product-grid">
            {products.map((p, i) =>
              filter !== -1 && filter !== p.category ? null : (
                <button type="button" className="product-card" key={i} onClick={() => setDetail(i)}>
                  <div className="product-image">
                    <span className="product-number">0{i + 1}</span>
                    <img src={asset('assets/' + p.img)} alt={t.productNames[i]} loading="lazy" />
                    <span className="product-open">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                  <div className="product-info">
                    <span>{t.productTypes[i]}</span>
                    <h3>{t.productNames[i]}</h3>
                    <p>
                      {t.detail}
                      <ArrowRight size={14} />
                    </p>
                  </div>
                </button>
              ),
            )}
          </div>
        </section>

        <ApplicationGuide lang={lang} onSelect={selectApplication} />

        <section id="cooling-cycle" className="application-section">
          <div className="section-heading">
            <p className="eyebrow">{t.systemKicker}</p>
            <div className="heading-row">
              <h2>
                {t.systemTitle[0]}
                {t.systemTitle[1] && (
                  <>
                    <br />
                    {t.systemTitle[1]}
                  </>
                )}
              </h2>
              <p className="section-intro">{t.systemIntro}</p>
            </div>
          </div>

          <div className="system-layout">
            <div className="system-view">
              <div className="system-top">
                <span>
                  <i className={running ? 'live-dot' : 'live-dot paused'} />
                  {running ? t.running : t.stopped}
                </span>
                <button
                  type="button"
                  className="camera-toggle film-mode"
                  onClick={() => {
                    setRealistic(!realistic);
                    if (!realistic) setApplication(0);
                  }}
                >
                  {realistic
                    ? lang === 'zh'
                      ? '蓝图交互'
                      : 'Blueprint'
                    : lang === 'zh'
                      ? '写实样片'
                      : 'Rendered film'}
                </button>
                {!realistic && (
                  <button
                    type="button"
                    className="camera-toggle"
                    aria-pressed={follow}
                    onClick={() => setFollow(!follow)}
                  >
                    {follow
                      ? lang === 'zh'
                        ? '镜头跟随'
                        : 'Follow camera'
                      : lang === 'zh'
                        ? '全景视角'
                        : 'Overview'}
                  </button>
                )}
                <button
                  type="button"
                  className="icon-button"
                  title={running ? t.pauseSystem : t.playSystem}
                  aria-label={running ? t.pauseSystem : t.playSystem}
                  onClick={() => setRunning(!running)}
                >
                  {running ? <Pause size={16} /> : <Play size={16} />}
                </button>
              </div>

              {realistic ? (
                <RealisticCooling
                  running={running}
                  step={step}
                  shotRequest={shotRequest}
                  lang={lang}
                  onStepChange={setStep}
                  onUnavailable={() => setRealistic(false)}
                />
              ) : (
                <Suspense
                  fallback={
                    <p className="scene-loading">
                      {lang === 'zh' ? '加载制冷演示…' : 'Loading cooling demonstration…'}
                    </p>
                  }
                >
                  <SystemScene
                    running={running}
                    step={step}
                    application={application}
                    lang={lang}
                    follow={follow}
                    shotRequest={shotRequest}
                    onStepChange={setStep}
                  />
                </Suspense>
              )}

              {!realistic && (
                <div className="system-legend">
                  <span>
                    <i className="legend-blue" />
                    {lang === 'zh' ? '低压侧 / 吸热' : 'LOW PRESSURE / ABSORPTION'}
                  </span>
                  <span>
                    <i className="legend-orange" />
                    {lang === 'zh' ? '高压侧 / 放热' : 'HIGH PRESSURE / RELEASE'}
                  </span>
                </div>
              )}
              <small className="system-note">{t.systemNote}</small>
            </div>

            <div className="system-explanation">
              <div className="application-tabs" role="tablist" aria-label={lang === 'zh' ? '应用场景' : 'Applications'}>
                {t.tabs.map((x, i) => (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    id={'tab-' + i}
                    aria-controls="application-panel"
                    aria-selected={application === i}
                    className={application === i ? 'active' : ''}
                    onClick={() => {
                      setApplication(i);
                      if (i !== 0) setRealistic(false);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                        e.preventDefault();
                        const n = (application + (e.key === 'ArrowRight' ? 1 : 2)) % 3;
                        setApplication(n);
                        if (n !== 0) setRealistic(false);
                        document.getElementById('tab-' + n)?.focus();
                      }
                    }}
                  >
                    {x}
                  </button>
                ))}
              </div>

              <p id="application-panel" role="tabpanel" aria-labelledby={'tab-' + application} className="application-description">
                {t.appDescriptions[application]}
              </p>

              <div className="flow-steps">
                {t.flow.map((x, i) => (
                  <button
                    key={i}
                    type="button"
                    className={'flow-step ' + (step === i ? 'active' : '')}
                    onClick={() => {
                      setStep(i);
                      setShotRequest((n) => n + 1);
                      setRunning(false);
                    }}
                    aria-pressed={step === i}
                  >
                    <span className="flow-num">0{i + 1}</span>
                    <div>
                      <strong>{x}</strong>
                      {step === i && <p>{t.flowDesc[i]}</p>}
                    </div>
                    <ArrowUpRight size={16} />
                  </button>
                ))}
              </div>

              <a className="text-link smaller" href="#contact">
                {t.contact}
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section id="about" className="about-section">
          <div className="about-panel">
            <div className="about-copy">
              <p className="eyebrow">{t.aboutKicker}</p>
              <h2>
                {t.aboutTitle[0]}
                <br />
                {t.aboutTitle[1]}
              </h2>
              <p>{t.aboutBody}</p>
              <p>{t.aboutExtra}</p>
            </div>

            <div className="about-data">
              <div className="year">
                1992<span>{t.founded}</span>
              </div>
              <div className="about-stat">
                <span>{t.locationLabel}</span>
                <strong>{t.location}</strong>
              </div>
              <div className="about-stat">
                <span>{t.categories}</span>
                <strong>{t.categoriesValue}</strong>
              </div>
            </div>

            <div className="factory-gallery photo-hero">
              <HeroGallery lang={lang}>
                {(photo) => (
                  <div className="hero-copy">
                    <p className="hero-photo-eyebrow">{lang === 'zh' ? '工厂与产品实景' : 'INSIDE COOLMEIKE'}</p>
                    <h3>{lang === 'zh' ? photo.zh : photo.en}</h3>
                    <p className="hero-photo-intro">
                      {photo.kind === 'honours'
                        ? lang === 'zh'
                          ? '荣誉与证书取自工厂历史样本，当前有效状态请向我们确认。'
                          : 'Honours and certificates from the factory catalogue. Please contact us to confirm current validity.'
                        : lang === 'zh'
                          ? '来自企业样本的真实照片。'
                          : 'Original photography from our factory catalogue.'}
                    </p>
                  </div>
                )}
              </HeroGallery>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div>
            <p className="eyebrow">{t.contactKicker}</p>
            <h2>
              {t.contactTitle[0]}
              <br />
              {t.contactTitle[1]}
            </h2>
            <p className="contact-intro">{t.contactIntro}</p>
            {interest !== null && (
              <div className="interest-badge">
                {t.interest}: {t.productNames[interest]}
                <button type="button" aria-label={t.clear} onClick={() => setInterest(null)}>
                  <X size={14} />
                </button>
              </div>
            )}
            <InquirySummary lang={lang} context={inquiryContext} />
            <p className="contact-tip">{t.contactTip}</p>
          </div>

          <div className="contact-details">
            <span className="contact-person">{t.person}</span>
            <a className="big-phone" href="tel:+8613905866435">
              {lang === 'en' && <small>+86 </small>}139 0586 6435
              <ArrowUpRight size={22} />
            </a>
            <div className="contact-buttons">
              <a className="btn btn-sm" href="tel:+8613905866435">
                <Phone size={15} />
                {t.phone}
              </a>
              <button type="button" className="copy-button" onClick={copyPhone}>
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span aria-live="polite">{copied ? t.copied : t.copy}</span>
              </button>
            </div>
            <div className="contact-meta">
              <p>
                <span>
                  WhatsApp:{' '}
                  <a
                    href="https://wa.me/8619557964334"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { model: 'Please advise', location: 'contact_details' })}
                  >
                    +86 195 5796 4334 ↗
                  </a>
                </span>
              </p>
              <p>
                <span>
                  Email: <a href="mailto:noahluke1105@gmail.com">noahluke1105@gmail.com ↗</a>
                </span>
              </p>
              <p>
                <Phone size={15} />
                <span>
                  {t.landline}: <a href="tel:+8657687562433">+86 0576 87562433</a>
                </span>
              </p>
              <p>
                <MapPin size={16} />
                <span>{t.address}</span>
              </p>
            </div>
            <ContactAbout lang={lang} />
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand-wrap">
              <a className="footer-brand-plate" href="#top" aria-label="COOLMEIKE">
                <BrandMark />
              </a>
              <span className="footer-tagline">{t.footer}</span>
            </div>
            <a href="#top" className="back-top">
              {t.back}
              <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="footer-bottom">
            <span>
              <strong>{t.company}</strong> · {t.englishCompany}
            </span>
            <span>© {new Date().getFullYear()} COOLMEIKE</span>
          </div>
        </div>
      </footer>

      <dialog
        ref={modal}
        className="product-dialog"
        aria-modal="true"
        onCancel={() => setDetail(null)}
        onClick={(e) => {
          if (e.target === modal.current) setDetail(null);
        }}
      >
        {detail !== null && (
          <>
            <button
              type="button"
              className="dialog-close icon-button"
              aria-label={t.close}
              onClick={() => setDetail(null)}
            >
              <X size={18} />
            </button>
            <div className="dialog-image">
              <img src={asset('assets/' + products[detail].img)} alt={t.productNames[detail]} />
              <span>{t.sourcePhoto}</span>
            </div>
            <div className="dialog-copy">
              <p className="eyebrow">{t.productTypes[detail]}</p>
              <h2>{t.productNames[detail]}</h2>
              <p>{t.productDesc[detail]}</p>
              <small>{t.photoNote}</small>
              <button type="button" className="contact-pill" onClick={() => inquire(detail)}>
                {t.askProduct}
                <ArrowUpRight size={16} />
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
