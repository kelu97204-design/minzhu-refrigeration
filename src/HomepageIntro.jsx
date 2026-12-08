import React, { useState } from 'react';
import { ArrowUpRight, ArrowRight, ArrowDown } from 'lucide-react';
import { asset } from './assets.js';

export function ProductHero({ lang }) {
  const [series, setSeries] = useState('four');
  const l = (en, zh) => (lang === 'zh' ? zh : en);

  return (
    <section id="top" className="product-hero-band" aria-labelledby="hero-title">
      <div className="product-hero">
        <div className="product-hero-copy">
          <p className="eyebrow">
            {l('COOLMEIKE · YUHUAN, CHINA · EST. 1992', 'COOLMEIKE 库美克 · 中国玉环 · 始于 1992')}
          </p>
          <h1 id="hero-title">
            {l('Semi-Hermetic', '半封闭往复式')}
            <span>{l('Reciprocating Compressors.', '制冷压缩机。')}</span>
          </h1>
          <p className="product-hero-description">
            {l(
              'Independently manufactured semi-hermetic reciprocating & screw compressors (2–180 HP), condensing units, and heat-exchange equipment from our 34-year Yuhuan factory.',
              '玉环 34 年自主工厂直造：2–180 HP 半封闭活塞/螺杆压缩机、深冷双级机、风冷冷凝机组及两器配套。',
            )}
          </p>
          <div className="hero-actions">
            <a className="btn" href="#products">
              {l('Explore 7 Flagships', '7 款主推型号')}
              <ArrowRight size={17} />
            </a>
            <a className="btn btn-ghost-dark" href="#full-catalog">
              {l('Full 71-Model Schedule', '全厂 71 款目录')}
              <ArrowUpRight size={17} />
            </a>
          </div>
          <p className="hero-origin">
            {l(
              'Manufactured in Yuhuan, Zhejiang, China. Compatible replacement options for selected BITZER® applications.',
              '中国浙江玉环工厂直造 · 面向部分 BITZER® 应用提供独立制造的兼容替换方案。',
            )}
          </p>
          <div className="hero-spec-strip">
            <div>
              <span>{l('Power Range', '功率范围')}</span>
              <strong>2 – 180 HP</strong>
            </div>
            <div>
              <span>{l('Displacement', '排气量范围')}</span>
              <strong>13.4 – 646 m³/h</strong>
            </div>
            <div>
              <span>{l('Series Scope', '产品结构')}</span>
              <strong>{l('Recip · Two-Stage · Screw', '单级 · 双级 · 螺杆')}</strong>
            </div>
            <div>
              <span>{l('Power Supply', '标准电源')}</span>
              <strong>380–480V · 50/60Hz</strong>
            </div>
          </div>
        </div>

        <div className="product-hero-visual">
          <div className="hero-visual-bar">
            <span className="hero-visual-code">
              {series === 'four'
                ? l('SERIES 04 · 5–20 HP', '四缸系列 · 5–20 HP')
                : series === 'six'
                  ? l('SERIES 06 · 30–50 HP', '六缸系列 · 30–50 HP')
                  : l('SCREW · 20–180 HP', '螺杆系列 · 20–180 HP')}
            </span>
            <div className="hero-series" role="group" aria-label={l('Compressor series', '压缩机系列')}>
              <button aria-pressed={series === 'four'} onClick={() => setSeries('four')}>
                {l('4-Cylinder', '四缸')}
              </button>
              <button aria-pressed={series === 'six'} onClick={() => setSeries('six')}>
                {l('6-Cylinder', '六缸')}
              </button>
              <button aria-pressed={series === 'screw'} onClick={() => setSeries('screw')}>
                {l('Screw 20–180HP', '螺杆')}
              </button>
            </div>
          </div>

          <div className="hero-equipment">
            <img
              key={series}
              src={
                series === 'screw'
                  ? asset('assets/series/screw-hero.webp')
                  : asset(`assets/hero/${series}-cylinder.png`)
              }
              width={series === 'four' ? 505 : series === 'six' ? 564 : 738}
              height={series === 'four' ? 335 : series === 'six' ? 371 : 470}
              alt={l(
                series === 'screw'
                  ? 'Semi-hermetic screw compressor series photograph'
                  : `${series === 'four' ? 'Four' : 'Six'}-cylinder compressor series photograph`,
                series === 'screw'
                  ? '半封闭螺杆压缩机系列实拍'
                  : `${series === 'four' ? '四' : '六'}缸压缩机系列实拍`,
              )}
              fetchPriority="high"
            />
          </div>

          <div className="hero-product-caption">
            <div>
              <strong>
                {series === 'four'
                  ? l('4DC · 4TCS · 4PCS · 4G Series', '4DC · 4TCS · 4PCS · 4G 四缸系列')
                  : series === 'six'
                    ? l('6G · 6F · 6SHH High-Capacity Series', '6G · 6F · 6SHH 大排量六缸系列')
                    : l('HSN · HSK Semi-Hermetic Screw (20–180 HP)', 'HSN · HSK 半封闭螺杆系列 (20–180 HP)')}
              </strong>
              <span>
                {l(
                  'Factory catalogue photograph · Configuration varies by model',
                  '工厂样本实拍 · 具体配置以型号为准',
                )}
              </span>
            </div>
            <a href="#full-catalog" aria-label={l('Explore full compressor catalogue', '浏览完整型号库')}>
              <ArrowDown size={18} />
            </a>
          </div>
        </div>

        <div className="hero-facts">
          <div>
            <span>01</span>
            <strong>{l('Semi-Hermetic Compressors', '半封闭制冷压缩机')}</strong>
          </div>
          <div>
            <span>02</span>
            <strong>{l('Air & Water-Cooled Units', '风冷 / 水冷冷凝机组')}</strong>
          </div>
          <div>
            <span>03</span>
            <strong>{l('Condensers & Spare Parts', '冷凝器与系统配件')}</strong>
          </div>
          <a href="#about">
            {l('Factory Profile', '了解工厂')}
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}

export function ApplicationGuide({ lang, onSelect }) {
  const l = (en, zh) => (lang === 'zh' ? zh : en);
  const items = [
    {
      title: l('Cold storage', '冷藏与冷冻'),
      text: l(
        'Provide target room temperature, cooling load, and refrigerant so we can confirm compressor capacity and configuration.',
        '提供目标库温、制冷负荷与制冷剂，确认对应冷量与机组配置。',
      ),
    },
    {
      title: l('Commercial refrigeration', '商业制冷'),
      text: l(
        'Share cabinet or showcase specifications, power supply (50/60 Hz), and condensing conditions for model matching.',
        '提供商用冷柜类型、电源制式（50/60 Hz）及冷凝工况，沟通适配型号。',
      ),
    },
    {
      title: l('Equipment & replacement', '设备配套与替换'),
      text: l(
        'Replacing an existing unit? Upload a clear nameplate photo or share the model code to check mounting and connection compatibility.',
        '需要替换现有设备？上传清晰铭牌照片或告知原型号，核对底脚与接口尺寸。',
      ),
    },
  ];

  return (
    <section id="applications" className="application-guide">
      <div className="application-guide-panel">
        <div className="section-heading">
          <p className="eyebrow">02 / {l('APPLICATION MATCHING', '应用选型')}</p>
          <div className="heading-row">
            <h2>{l('Select by operating requirement.', '按实际工况与用途选型。')}</h2>
            <p className="section-intro">
              {l(
                'Not sure which model fits? Choose an operating scenario below to pre-fill your engineering inquiry.',
                '如果不确定具体型号，选择以下应用场景即可带入询价需求。',
              )}
            </p>
          </div>
        </div>

        <div className="application-choices">
          {items.map((item, i) => (
            <button
              key={i}
              type="button"
              onClick={() => onSelect(item.title)}
              className="application-choice"
            >
              <div className="application-choice-top">
                <span className="choice-number">0{i + 1}</span>
                <ArrowUpRight size={18} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </button>
          ))}
        </div>

        <p className="application-footnote">
          {l(
            'Final model selection depends on refrigerant, power supply, evaporating/condensing temperatures, and mounting geometry.',
            '最终型号须结合制冷剂、电源制式、蒸发/冷凝温度及安装尺寸确认。',
          )}
        </p>
      </div>
    </section>
  );
}
