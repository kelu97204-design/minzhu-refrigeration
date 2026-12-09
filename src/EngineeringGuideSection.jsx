import React from 'react';
import { Cpu, Gauge, ShieldAlert } from 'lucide-react';

export function EngineeringGuideSection({ lang }) {
  const l = (en, zh) => (lang === 'zh' ? zh : en);

  const cards = [
    {
      icon: ShieldAlert,
      tag: l('THERMAL & PRESSURE LIMITS', '热工与耐压安全边界'),
      title: l('Operating Limits & Protection', '出厂运行限值与安全标准'),
      points: [
        l('Max discharge temperature: 135°C · Max oil temperature: 80°C', '最高排气温度：135°C · 最高油温：80°C'),
        l('Max motor winding temperature: 105°C · Max starts: 6 / hour', '电机绕组最高温度：105°C · 每小时最多启动不超过 6 次'),
        l('Factory pressure proof test: 28 bar (HP) / 22.5 bar (LP)', '工厂耐压测试标准：高压侧 28 bar / 低压侧 22.5 bar'),
        l('Voltage tolerance: ±10% · Standard ambient: -15°C to +40°C', '允许电压波动：±10% · 适用环温：-15°C 至 +40°C'),
      ],
    },
    {
      icon: Cpu,
      tag: l('ELECTRICAL & STARTING WIRING', '电气制式与启动保护接线'),
      title: l('50/60Hz Motors & Kriwan Protection', '双频电机与 INT69/Kriwan 保护'),
      points: [
        l('Dual-frequency compatibility: 380–420V / 3Ph / 50Hz & 440–480V / 60Hz', '标准适配：380–420V 3Ph 50Hz 及 440–480V 3Ph 60Hz'),
        l('Part-Winding (Y/YY, 0.5–1.0s delay) & Star-Delta (Y-Δ) terminal bridge options', '支持分绕组（Y/YY，延时 0.5–1.0 秒）与星三角（Y-Δ）接线'),
        l('Built-in PTC winding thermistors with electronic INT69/Kriwan protector module', '内置 PTC 定子热敏电阻及电子式电机过热/缺相保护模块'),
        l('Delta-P oil differential pressure switch (OPS1/OPS2) ports on 4/6-cyl & two-stage', '大四/六缸与双级机型标配压差油压开关接口 (OPS1/OPS2)'),
      ],
    },
    {
      icon: Gauge,
      tag: l('FIELD COMMISSIONING SOP', '现场抽空与开机调试工艺'),
      title: l('Commissioning & Low-Temp Options', '抽真空、冷冻油与低温冷却'),
      points: [
        l('Deep vacuum dehydration required to ≤ 1.5 mbar using dry nitrogen pressure check', '安装后使用干燥氮气试压检漏，深抽真空需达到 ≤ 1.5 mbar'),
        l('R404A / R407C / R134a require POE ester oil; keep oil level at 1/4–3/4 sight glass', 'R404A / R407C / R134a 必须使用 POE 酯类冷冻油，运行液位保持油镜 1/4–3/4'),
        l('Pre-heat crankcase oil ≥ 6h before initial cold start when ambient is low', '低温环境下初次开机前，曲轴箱油加热器须提前预热'),
        l('Cylinder head cooling fan & DTC/CIC liquid injection mandatory for deep LBP / high condensing', '深冷低温或 45°C 以上高冷凝温度工况，须配缸头冷却风机或 DTC/CIC 喷液'),
      ],
    },
  ];

  return (
    <section id="engineering" className="engineering-section" aria-labelledby="engineering-title">
      <div className="engineering-panel">
        <div className="section-heading">
          <p className="eyebrow">05 / {l('FACTORY ENGINEERING & COMMISSIONING', '工厂工程规范与调试标准')}</p>
          <div className="heading-row">
            <h2 id="engineering-title">
              {l('Installation Limits, Electrical Wiring & Commissioning Guidelines', '安装边界、电气接线与现场调试规范')}
            </h2>
            <p className="section-intro">
              {l(
                'Direct engineering operating limits and startup checks from the Yuhuan Minzhu 48-page technical manual for contractors and rack builders.',
                '直接提取自《玉环民主制冷样本手册》第 30–35 页原厂技术指南，供冷库工程商与并联机架厂安装验收核对。',
              )}
            </p>
          </div>
        </div>

        <div className="engineering-grid">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <article key={card.tag} className="engineering-card">
                <div className="engineering-card-head">
                  <span className="eyebrow">{card.tag}</span>
                  <Icon size={18} aria-hidden="true" />
                </div>
                <h3>{card.title}</h3>
                <ul>
                  {card.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
