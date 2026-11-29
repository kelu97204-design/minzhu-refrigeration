import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { asset } from './assets.js';

export const heroPhotos = [
  { file: 'factory', width: 1418, height: 896, page: 2, en: 'Our factory in Yuhuan', zh: '玉环厂房实景', kind: 'factory' },
  { file: 'four-cylinder', width: 505, height: 335, page: 24, en: 'Four-cylinder compressor series', zh: '四缸压缩机系列', kind: 'product' },
  { file: 'workshop', width: 593, height: 447, page: 3, en: 'Inside the compressor workshop', zh: '压缩机车间实景', kind: 'factory' },
  { file: 'six-cylinder', width: 564, height: 371, page: 26, en: 'Six-cylinder compressor series', zh: '六缸压缩机系列', kind: 'product' },
  { file: 'condensers', width: 1418, height: 641, page: 44, en: 'Condenser series', zh: '冷凝器系列', kind: 'product' },
  { file: 'honours', width: 1420, height: 604, page: 3, en: 'Honours & certificates', zh: '荣誉与证书', kind: 'honours' },
];

export function HeroGallery({ lang, children }) {
  const [index, setIndex] = useState(0);
  const gesture = useRef(null);
  const photo = heroPhotos[index];
  const label = (en, zh) => (lang === 'zh' ? zh : en);

  const select = (delta) => setIndex((prev) => (prev + delta + heroPhotos.length) % heroPhotos.length);

  const start = (e) => {
    if (e.button !== 0 || e.target.closest('a,button,input')) return;
    gesture.current = { x: e.clientX, y: e.clientY };
  };

  const finish = (e) => {
    const g = gesture.current;
    gesture.current = null;
    if (!g) return;
    const dx = e.clientX - g.x;
    const dy = e.clientY - g.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      select(dx < 0 ? 1 : -1);
    }
  };

  return (
    <div
      className={'hero-gallery swipe-gallery ' + photo.kind}
      data-photo={photo.file}
      role="region"
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label={label(
        'Factory, product and certificate photographs. Swipe, use controls, or use arrow keys to change photo.',
        '工厂、产品与证书照片，可左右滑动、点击按钮或使用方向键切换。',
      )}
      onPointerDown={start}
      onPointerUp={finish}
      onPointerCancel={() => {
        gesture.current = null;
      }}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return;
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          select(e.key === 'ArrowRight' ? 1 : -1);
        }
      }}
    >
      <div className="hero-gallery-stage">
        {heroPhotos.map((p, i) => (
          <img
            key={p.file}
            src={asset(`assets/hero/${p.file}.png`)}
            width={p.width}
            height={p.height}
            alt={label(p.en, p.zh)}
            className={index === i ? 'is-active' : ''}
            aria-hidden={index !== i}
            loading="eager"
            fetchPriority={i === 0 ? 'high' : 'auto'}
            draggable="false"
          />
        ))}
      </div>
      <div className="hero-photo-overlay" aria-live="polite">
        {children(photo)}
      </div>
      <div className="gallery-controls">
        <button
          type="button"
          onClick={() => select(-1)}
          aria-label={label('Previous photo', '上一张照片')}
        >
          <ChevronLeft size={16} />
        </button>
        <span className="gallery-counter">
          {String(index + 1).padStart(2, '0')} / {String(heroPhotos.length).padStart(2, '0')}
        </span>
        <button
          type="button"
          onClick={() => select(1)}
          aria-label={label('Next photo', '下一张照片')}
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
