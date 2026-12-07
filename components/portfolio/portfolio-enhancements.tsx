'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Clock3, Layers3, Languages, Sparkles } from 'lucide-react';
import { projects, services } from '@/data/projects';
import { useLocale } from '@/locales/use-locale';

export function PortfolioEnhancements() {
  const locale = useLocale();
  const ar = locale === 'ar';
  const [time, setTime] = useState('--:--');
  const [split, setSplit] = useState(58);
  const featured = projects.find((project) => project.slug === 'laro-cosmetics') ?? projects[0];

  useEffect(() => {
    const update = () => setTime(new Intl.DateTimeFormat(ar ? 'ar-EG' : 'en-GB', {
      timeZone: 'Africa/Cairo',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date()));
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, [ar]);

  const metrics = [
    { value: String(projects.length).padStart(2, '0'), label: ar ? 'مشاريع منشورة' : 'Selected projects', icon: Layers3 },
    { value: String(services.length).padStart(2, '0'), label: ar ? 'مجالات خدمة' : 'Service disciplines', icon: Sparkles },
    { value: '02', label: ar ? 'لغتان للموقع' : 'Website languages', icon: Languages },
  ];

  return (
    <>
      <section className="portfolio-metrics" aria-label={ar ? 'نظرة سريعة' : 'Portfolio at a glance'}>
        <div className="container grid gap-4 py-8 sm:grid-cols-4 md:py-10">
          <div className="portfolio-local-time">
            <span className="portfolio-live-dot" />
            <div>
              <span className="portfolio-metric-kicker">{ar ? 'التوقيت المحلي · القاهرة' : 'LOCAL TIME · CAIRO'}</span>
              <strong><Clock3 size={15} /> {time}</strong>
            </div>
            <span className="portfolio-timezone">{ar ? "القاهرة" : "Africa/Cairo"}</span>
          </div>
          {metrics.map(({ value, label, icon: Icon }) => (
            <div className="portfolio-metric" key={label}>
              <Icon size={17} aria-hidden="true" />
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="transformation" className="portfolio-transformation" aria-labelledby="transformation-title">
        <div className="container grid gap-10 py-20 md:py-28 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div>
            <span className="portfolio-section-kicker">{ar ? 'من الفكرة إلى التنفيذ' : 'FROM STRUCTURE TO EXPERIENCE'}</span>
            <h2 id="transformation-title" className="display mt-5 text-4xl leading-[.98] tracking-[-.06em] md:text-6xl">
              {ar ? <>من الهيكل<br /><em>إلى التجربة.</em></> : <>Good structure.<br /><em>Better experience.</em></>}
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-7 text-[var(--ink-soft)] md:text-base">
              {ar
                ? 'اسحب المؤشر لمقارنة تصور هيكلي توضيحي مع معاينة متجر LARO المنشور. التصور الهيكلي هنا توضيحي وليس لقطة تاريخية قبل إعادة التصميم.'
                : 'Drag the control to compare a conceptual wireframe with the live LARO storefront preview. The wireframe is illustrative, not a historical before-redesign screenshot.'}
            </p>
            <a className="portfolio-text-link mt-7" href={featured.liveUrl} target="_blank" rel="noopener noreferrer">
              {ar ? 'زيارة مشروع LARO' : 'Visit the LARO project'} <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="portfolio-compare">
            <div className="portfolio-compare-stage" dir={ar ? 'rtl' : 'ltr'}>
              <div className="portfolio-wireframe" aria-hidden="true">
                <div className="wireframe-top"><span /><span /><span /><b>{ar ? 'متجر تجريبي' : 'STORE / 001'}</b></div>
                <div className="wireframe-nav"><i /><i /><i /><i /></div>
                <div className="wireframe-hero"><span /><b /><i /></div>
                <div className="wireframe-products"><i /><i /><i /></div>
                <span className="wireframe-caption">{ar ? 'تصور هيكلي توضيحي' : 'ILLUSTRATIVE WIREFRAME'}</span>
              </div>
              <div className="portfolio-live-preview" style={{ clipPath: ar ? `inset(0 0 0 ${100 - split}%)` : `inset(0 ${100 - split}% 0 0)` }}>
                <img src={featured.previewImage} alt={ar ? 'معاينة متجر LARO المنشور' : 'Live LARO storefront preview'} loading="lazy" decoding="async" />
                <span className="live-preview-caption">{ar ? 'الموقع المنشور' : 'LIVE WEBSITE'}</span>
              </div>
              <span className="portfolio-compare-handle" style={{ insetInlineStart: `${split}%` }} aria-hidden="true"><i /></span>
            </div>
            <div className="portfolio-compare-controls">
              <span>{ar ? 'التصور الهيكلي' : 'Wireframe concept'}</span>
              <input
                type="range"
                min="0"
                max="100"
                value={split}
                onChange={(event) => setSplit(Number(event.target.value))}
                aria-label={ar ? 'مقارنة التصور الهيكلي بالموقع المنشور' : 'Compare wireframe with live website'}
              />
              <span>{ar ? 'الموقع المنشور' : 'Live website'}</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
