import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X, Phone, Copy, Check, MapPin } from 'lucide-react';
import { ProductHero, ApplicationGuide } from './HomepageIntro.jsx';
import { BrandMark } from './BrandMark.jsx';
import { FeaturedProducts, InquirySummary, initialLanguage } from './Catalog.jsx';
import { FullCatalogExplorer } from './FullCatalogExplorer.jsx';
import { SystemEquipmentSection } from './SystemEquipmentSection.jsx';
import { EngineeringGuideSection } from './EngineeringGuideSection.jsx';
import { trackEvent } from './analytics.js';
import { HeroGallery } from './HeroGallery.jsx';
import { ContactAbout } from './ContactAbout.jsx';
import { copy } from './content.js';

export function App() {
  const [lang, setLang] = useState(initialLanguage);
  const t = copy[lang];
  const [menu, setMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const [inquiryContext, setInquiryContext] = useState(null);
  const [active, setActive] = useState('top');

  function selectApplication(value) {
    setInquiryContext({ text: value, mode: 'replacement' });
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }

  function selectProductModel(model) {
    setInquiryContext({ model, mode: 'quote' });
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }

  function selectCatalogQuote(label) {
    setInquiryContext({ text: label, mode: 'quote' });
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
    let frame = 0;
    const update = () => {
      frame = 0;
      const sections = [...document.querySelectorAll('main section[id], #full-catalog')];
      const current = sections.filter((s) => s.getBoundingClientRect().top <= 150).at(-1);
      setActive(current?.id || 'top');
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

  async function copyPhone() {
    try {
      await navigator.clipboard.writeText(lang === 'zh' ? '13905866435' : '+86 13905866435');
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt(t.copy, '+86 13905866435');
    }
  }

  const navItems =
    lang === 'zh'
      ? [
          ['products', '主推系列'],
          ['full-catalog', '71款目录'],
          ['applications', '应用选型'],
          ['engineering', '工程规范'],
          ['about', '关于工厂'],
        ]
      : [
          ['products', 'Products'],
          ['full-catalog', 'Full Catalog'],
          ['applications', 'Applications'],
          ['engineering', 'Engineering'],
          ['about', 'About'],
        ];

  const credentials =
    lang === 'zh'
      ? [
          'ISO 9001 质量管理体系认证',
          '全国工业产品生产许可证',
          'AAA 级“守合同重信用”企业',
          '浙江省科技型中小企业',
        ]
      : [
          'ISO 9001 Quality Management Certified',
          'National Industrial Product Production License',
          'AAA Credit & Contract-Honoring Enterprise',
          'Zhejiang Technology-Based SME',
        ];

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
            {navItems.map(([id, label]) => (
              <a
                key={id}
                aria-current={active === id ? 'location' : undefined}
                href={'#' + id}
                className={active === id ? 'active' : ''}
              >
                {label}
              </a>
            ))}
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
          {navItems.map(([id, label]) => (
            <a key={id} href={'#' + id} onClick={() => setMenu(false)}>
              {label}
            </a>
          ))}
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
          <FullCatalogExplorer lang={lang} onQuoteModel={selectCatalogQuote} />
          <div className="range-divider" />
          <SystemEquipmentSection lang={lang} onQuoteItem={selectCatalogQuote} />
        </section>

        <ApplicationGuide lang={lang} onSelect={selectApplication} />

        <EngineeringGuideSection lang={lang} />

        <section id="about" className="about-section">
          <div className="about-panel">
            <div className="about-copy">
              <p className="eyebrow">{t.aboutKicker}</p>
              <h2>
                {t.aboutTitle[0]}{' '}
                <br />
                {t.aboutTitle[1]}
              </h2>
              <p>{t.aboutBody}</p>
              <p>{t.aboutExtra}</p>
              <div className="credential-badges">
                {credentials.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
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
                    <p className="hero-photo-eyebrow">
                      {lang === 'zh' ? '工厂与产品实景' : 'INSIDE COOLMEIKE'}
                    </p>
                    <h3>{lang === 'zh' ? photo.zh : photo.en}</h3>
                    <p className="hero-photo-intro">
                      {photo.kind === 'honours'
                        ? lang === 'zh'
                          ? '荣誉与证书取自工厂样本实拍，当前有效状态欢迎与我们核实。'
                          : 'Honours and certificates from the factory catalogue. Please contact us to confirm current validity.'
                        : lang === 'zh'
                          ? '来自玉环工厂与产品样本的真实照片。'
                          : 'Original photography from our Yuhuan factory and catalogue.'}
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
              {t.contactTitle[0]}{' '}
              <br />
              {t.contactTitle[1]}
            </h2>
            <p className="contact-intro">{t.contactIntro}</p>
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
                    onClick={() =>
                      trackEvent('whatsapp_click', {
                        model: 'Please advise',
                        location: 'contact_details',
                      })
                    }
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
    </>
  );
}
