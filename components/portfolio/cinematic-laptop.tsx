'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { cinematicCopy, cinematicWorlds, portfolioCopy, type PortfolioLocale } from '@/locales/portfolio-copy';

type Locale = PortfolioLocale;

const LaptopCanvas = dynamic(() => import('./laptop-canvas').then((module) => module.LaptopCanvas), {
  ssr: false,
  loading: () => <div className="absolute inset-0 laptop-canvas-fallback" aria-hidden="true" />,
});

export function CinematicLaptop({ locale }: { locale: Locale }) {
  const section = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const sun = useRef<HTMLDivElement>(null);
  const sunrise = useRef<HTMLDivElement>(null);
  const horizon = useRef<HTMLDivElement>(null);
  const sea = useRef<HTMLDivElement>(null);
  const progress = useRef({ value: 0 });
  const [staticMode, setStaticMode] = useState(false);
  const [sceneActive, setSceneActive] = useState(true);
  const worldCards = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (!section.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setSceneActive(entry.isIntersecting),
      { rootMargin: '180px' },
    );
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobile = window.matchMedia('(max-width: 767px)').matches;
    setStaticMode(reduced || mobile);

    if (reduced || mobile) {
      progress.current.value = 0.48;
      [sun, sunrise, horizon, sea].forEach((ref) => {
        if (ref.current) gsap.set(ref.current, { autoAlpha: 1 });
      });
      worldCards.current.forEach((node) => {
        if (node) gsap.set(node, { autoAlpha: 1, y: 0, scale: 1 });
      });
      return;
    }

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: '+=420%',
          scrub: 1.15,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      timeline.to(progress.current, { value: 1, ease: 'none', duration: 1 }, 0);
      if (copy.current) {
        timeline.to(copy.current, { autoAlpha: 0, y: -54, scale: 0.97, duration: 0.17, ease: 'power2.in' }, 0.04);
      }
      if (sun.current) {
        timeline.fromTo(sun.current, { yPercent: 48, scale: 0.72, autoAlpha: 0.28 }, {
          yPercent: -22, scale: 1.18, autoAlpha: 1, duration: 0.52, ease: 'none',
        }, 0.02);
      }
      if (sunrise.current) {
        timeline.fromTo(sunrise.current, { autoAlpha: 0.08 }, {
          autoAlpha: 0.92, duration: 0.64, ease: 'none',
        }, 0.04);
      }
      if (horizon.current) {
        timeline.fromTo(horizon.current, { scaleX: 0.35, autoAlpha: 0.2 }, {
          scaleX: 1.1, autoAlpha: 0.9, duration: 0.5, ease: 'none',
        }, 0.12);
      }
      if (sea.current) {
        timeline.fromTo(sea.current, { autoAlpha: 0.08, scaleY: 0.65 }, {
          autoAlpha: 0.85, scaleY: 1, duration: 0.58, ease: 'none',
        }, 0.2);
      }
      timeline.fromTo(worldCards.current.filter(Boolean), {
        autoAlpha: 0, y: 30, scale: 0.9,
      }, {
        autoAlpha: 1, y: 0, scale: 1, duration: 0.13, stagger: 0.045, ease: 'power2.out',
      }, 0.79);
    }, section);

    return () => context.revert();
  }, []);

  const ar = locale === 'ar';
  const hero = cinematicCopy[locale];

  return (
    <section
      ref={section}
      id="cinematic-hero"
      className="cinematic-hero relative isolate min-h-[100svh] overflow-hidden text-white"
      aria-labelledby="cinematic-title"
    >
      <div ref={sunrise} className="cinematic-sunrise-wash" aria-hidden="true" />
      <div ref={sun} className="cinematic-sun" aria-hidden="true" />
      <div ref={horizon} className="cinematic-horizon" aria-hidden="true" />
      <div ref={sea} className="cinematic-sea-reflection" aria-hidden="true" />
      <div className="cinematic-grid" aria-hidden="true" />
      <div className="cinematic-atmosphere cinematic-atmosphere-one" aria-hidden="true" />
      <div className="cinematic-atmosphere cinematic-atmosphere-two" aria-hidden="true" />

      <div ref={copy} className="cinematic-copy" dir={ar ? 'rtl' : 'ltr'}>
        <p className="cinematic-eyebrow"><span className="cinematic-live-dot" />{hero.eyebrow}</p>
        <h1 id="cinematic-title">{hero.headlineA}<br /><em>{hero.headlineB}</em></h1>
        <p>{hero.description}</p>
        <div className="cinematic-actions">
          <a href="#work">{hero.explore} <span>↗</span></a>
          <a href="#contact">{hero.contact} <span>↗</span></a>
        </div>
        <div className="cinematic-proof">{portfolioCopy[locale].proof.split(' · ').map((item) => <span key={item}>{item}</span>)}</div>
      </div>

      <div className="cinematic-scene" aria-hidden="true">
        <LaptopCanvas progress={progress} locale={locale} staticMode={staticMode} active={sceneActive} />
      </div>

      <div className="cinematic-worlds" aria-label={ar ? 'مجالات الحلول الرقمية' : 'Digital solution areas'}>
        {cinematicWorlds.map((world, index) => (
          <div key={world.en} ref={(node) => { worldCards.current[index] = node; }} className={'cinematic-world cinematic-world-' + (index + 1)}>
            <span>{world.icon}</span>
            <div><strong>{ar ? world.ar : world.en}</strong><small>{ar ? world.detailAr : world.detailEn}</small></div>
            <div className="cinematic-world-preview" aria-hidden="true"><i /><i /><i /></div>
          </div>
        ))}
      </div>

      <div className="cinematic-bottomline">
        <span>{portfolioCopy[locale].scroll} <b>↓</b></span>
        <span>{hero.location}</span>
      </div>
      <div className="cinematic-scroll-track" aria-hidden="true"><i /></div>
    </section>
  );
}
