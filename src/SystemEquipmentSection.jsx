import React from 'react';
import { ArrowRight } from 'lucide-react';
import { asset } from './assets.js';

export function SystemEquipmentSection({ lang, onQuoteItem }) {
  const l = (en, zh) => (lang === 'zh' ? zh : en);

  const lines = [
    {
      code: 'LINE 01 · DEEP FREEZE',
      img: 'assets/series/two-stage.webp',
      title: l('Two-Stage Semi-Hermetic (S4G–S6F / 6T)', '双级低温半封闭系列 (S4G–S6F / 6T)'),
      specs: l('12 – 30 HP · -20°C to -60°C Evap · CIC / Subcooler', '12–30 HP · -20°C 至 -60°C 蒸发温度 · 支持经济器/喷液'),
      desc: l(
        'Engineered for IQF blast tunnels, low-temperature seafood storage, and two-stage cascade/deep-freezing racks running R404A or R22.',
        '专为水产速冻隧道、超低温冷库及工业深冷工艺设计，标配级间经济器/喷液接口。',
      ),
      quoteValue: 'Two-Stage Compressor (S4G-12.2 ~ S6F-30.2 / 6T)',
    },
    {
      code: 'LINE 02 · INDUSTRIAL SCREW',
      img: 'assets/series/screw-series.webp',
      title: l('Semi-Hermetic Screw Series (HS53–HS85)', '半封闭螺杆压缩机 (HS53–HS85)'),
      specs: l('20 – 180 HP · 84 – 646 m³/h · Stepped Capacity Control', '20–180 HP · 84–646 m³/h · 多级能量调节'),
      desc: l(
        'Compact twin-screw compressors covering commercial central chillers and large-scale cold logistics plants up to 180 HP.',
        '覆盖 20–180 HP 大冷量商业冷水与大型冷链物流中枢，支持 100/75/50% 分级能调与经济器运行。',
      ),
      quoteValue: 'Semi-Hermetic Screw Compressor (HSN/HSK 20–180 HP)',
    },
    {
      code: 'LINE 03 · CONDENSING UNITS',
      img: 'assets/series/condensing-units.webp',
      title: l('Air- & Water-Cooled Condensing Units', '4S/6S 风冷 & C 型箱式冷凝机组'),
      specs: l('MC300–MC1500AL (3–15 HP) · MC2000–MC4000AL (15–30 HP)', 'C 型箱式 (3–15 HP) · 4S/6S 敞开式风冷机组 (15–30 HP)'),
      desc: l(
        'Skid-mounted pre-assembled units complete with semi-hermetic compressor, oil separator, receiver (40–50L), dual pressure gauges, and dual-fan condensers.',
        '整套出厂预装压缩机、风冷冷凝器、40–50L 储液器与高低压保护组件，大幅缩短冷库现场安装工期。',
      ),
      quoteValue: 'Air-Cooled Condensing Unit (MC300–MC4000AL)',
    },
    {
      code: 'LINE 04 · HEAT EXCHANGERS',
      img: 'assets/series/heat-exchangers.webp',
      title: l('FN(V) Condensers & DD / DL Unit Coolers', 'FN(V) 冷凝器与 DD / DL 冷风机系列'),
      specs: l('FN 0.6–130 kW · DD/DL 1.3–56.2 kW · 6mm Fin Spacing', 'FN 风冷冷凝器 0.6–130 kW · DD/DL 冷风机 1.3–56.2 kW'),
      desc: l(
        'Matching inner-grooved copper-tube & aluminum-fin heat exchangers paired with single-, dual-, and triple-fan axial assemblies.',
        '配套内螺纹铜管铝翅片换热器及单/双/三风机冷风机，冷库高、中、低温库全温区一键配齐。',
      ),
      quoteValue: 'FN(V) Condenser & DD/DL Unit Cooler Matching Set',
    },
  ];

  return (
    <div id="equipment" className="equipment-block">
      <div className="catalog-heading">
        <div>
          <p className="eyebrow">03 / {l('EXTENDED PRODUCT SYSTEMS', '全厂配套产品矩阵')}</p>
          <h2>{l('Two-Stage, Screw, Condensing Units & Heat Exchangers', '双级机、螺杆机、风冷机组与两器配套')}</h2>
        </div>
      </div>
      <p className="catalog-lead">
        {l(
          'Beyond single-stage bare compressors, Yuhuan Minzhu manufactures two-stage deep-freeze compressors, 20–180 HP screw machines, turnkey condensing units, and matching heat exchangers.',
          '除标准单级半封闭压缩机外，工厂同步直造深冷双级压缩机、20–180 HP 螺杆压缩机、风冷/箱式冷凝机组与 FN / DD / DL 换热器。',
        )}
      </p>

      <div className="equipment-grid">
        {lines.map((item) => (
          <article key={item.code} className="equipment-card">
            <div className="equipment-media">
              <span className="equipment-badge">{item.code}</span>
              <img src={asset(item.img)} alt={item.title} loading="lazy" />
            </div>
            <div className="equipment-body">
              <h3>{item.title}</h3>
              <p className="equipment-specs">{item.specs}</p>
              <p className="equipment-desc">{item.desc}</p>
              <button
                type="button"
                className="equipment-cta"
                onClick={() => onQuoteItem(item.quoteValue)}
              >
                {l('Request Quotation & Spec Sheet', '询价与索取选型表')}
                <ArrowRight size={14} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
