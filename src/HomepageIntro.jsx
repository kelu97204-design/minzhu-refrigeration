import React, {useState} from 'react';
import {ArrowUpRight, ArrowRight, ArrowDown} from 'lucide-react';
import {asset} from './assets.js';

export function ProductHero({lang}) {
  const [series, setSeries] = useState('four');
  const l = (en, zh) => lang === 'zh' ? zh : en;
  return <section id="top" className="product-hero" aria-labelledby="hero-title">
    <div className="product-hero-copy">
      <p className="eyebrow">COOLMEIKE / {l('REFRIGERATION', '制冷设备')}</p>
      <h1 id="hero-title">{l('At the heart', '制冷核心，')}<br/><span>{l('of cooling.', '从这里开始。')}</span></h1>
      <p className="product-hero-description">{l('Semi-hermetic compressors, condensing units and components. Find the right starting point for your refrigeration system.', '半封闭压缩机、冷凝机组与配套部件。为你的制冷系统，找到合适的产品。')}</p>
      <div className="hero-actions"><a className="contact-pill" href="#products">{l('Explore models', '查看型号')}<ArrowRight size={18}/></a><a className="quiet-link" href="#contact">{l('Request a quote', '获取报价')}<ArrowUpRight size={17}/></a></div>
      <p className="hero-origin">{l('Manufactured in Yuhuan, China.', '中国 · 玉环制造')}<br/>{l('Independently manufactured compatible compressors.', '独立制造的兼容型压缩机。')}</p>
    </div>
    <div className="product-hero-visual">
      <div className="hero-series" role="group" aria-label={l('Compressor series', '压缩机系列')}>
        <button aria-pressed={series==='four'} onClick={()=>setSeries('four')}>{l('4-cylinder', '四缸系列')}</button>
        <button aria-pressed={series==='six'} onClick={()=>setSeries('six')}>{l('6-cylinder', '六缸系列')}</button>
      </div>
      <div className="hero-equipment"><img key={series} src={asset(`assets/hero/${series}-cylinder.png`)} width={series==='four'?505:564} height={series==='four'?335:371} alt={l(`${series==='four'?'Four':'Six'}-cylinder compressor series photograph`, `${series==='four'?'四':'六'}缸压缩机系列实拍`)} fetchPriority="high"/></div>
      <div className="hero-product-caption"><div><strong>{l('Semi-hermetic compressors', '半封闭制冷压缩机')}</strong><span>{l('Factory series photograph · Configuration varies by model', '工厂系列实拍 · 具体配置以型号为准')}</span></div><a href="#products" aria-label={l('Explore compressor models', '浏览压缩机型号')}><ArrowDown size={22}/></a></div>
    </div>
    <div className="hero-facts"><div><span>01</span><strong>{l('Compressors', '压缩机')}</strong></div><div><span>02</span><strong>{l('Condensing units', '冷凝机组')}</strong></div><div><span>03</span><strong>{l('System components', '系统配套')}</strong></div><a href="#about">{l('Meet the manufacturer', '了解制造企业')}<ArrowUpRight size={16}/></a></div>
  </section>;
}

export function ApplicationGuide({lang,onSelect}) {
  const l=(en,zh)=>lang==='zh'?zh:en;
  const items=[
    {title:l('Cold storage','冷藏与冷冻'),text:l('Start with the room temperature, cooling load and refrigerant.','从库温、制冷负荷与制冷剂开始，沟通设备需求。')},
    {title:l('Commercial refrigeration','商业制冷'),text:l('Share your equipment type and operating conditions.','提供设备类型与运行工况，确认产品配置。')},
    {title:l('Equipment & replacement','设备配套与替换'),text:l('Have a model or nameplate? Let’s check compatibility.','已有型号或铭牌照片？让我们协助确认适配。')},
  ];
  return <section id="applications" className="application-guide">
    <div className="section-heading"><p className="eyebrow">02 / {l('YOUR APPLICATION','应用需求')}</p><div className="heading-row"><h2>{l('Start with your application.','从你的使用场景开始。')}</h2><p className="section-intro">{l('Not sure which model you need? Tell us what your system needs to do.','还不确定型号？告诉我们你的系统需要解决什么问题。')}</p></div></div>
    <div className="application-choices">{items.map((item,i)=><button key={i} onClick={()=>onSelect(item.title)} className="application-choice"><span className="choice-number">0{i+1}</span><div><h3>{item.title}</h3><p>{item.text}</p></div><ArrowUpRight size={24}/></button>)}</div>
    <p className="application-footnote">{l('Final model selection depends on refrigerant, power supply and operating conditions.','具体型号须结合制冷剂、电源及运行工况确认。')}</p>
  </section>;
}
