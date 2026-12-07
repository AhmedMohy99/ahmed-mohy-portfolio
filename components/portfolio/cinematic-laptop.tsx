'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { cinematicCopy, cinematicWorlds, type PortfolioLocale } from '@/locales/portfolio-copy';

type Locale = PortfolioLocale;

const LaptopCanvas = dynamic(() => import('./laptop-canvas').then((module) => module.LaptopCanvas), { ssr: false, loading: () => <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_75%,rgba(86,229,255,.12),transparent_55%)]" aria-hidden="true" /> });



export function CinematicLaptop({ locale }: { locale: Locale }) {
  const section = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const progress = useRef({ value: 0 });
  const [staticMode, setStaticMode] = useState(false);
  const [sceneActive, setSceneActive] = useState(true);
  const worldCards = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (!section.current) return;
    const observer = new IntersectionObserver(([entry]) => setSceneActive(entry.isIntersecting), { rootMargin: '180px' });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobile = window.matchMedia('(max-width: 767px)').matches;
    setStaticMode(reduced || mobile);
    if (reduced || mobile) {
      progress.current.value = .42;
      worldCards.current.forEach((node) => { if (node) gsap.set(node, { autoAlpha: 1, y: 0 }); });
      return;
    }
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: '+=350%',
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      timeline.to(progress.current, { value: 1, ease: 'none', duration: 1 }, 0);
      if (copy.current) timeline.to(copy.current, { autoAlpha: 0, y: -42, duration: .16, ease: 'power2.in' }, .1);
      timeline.fromTo(worldCards.current.filter(Boolean), { autoAlpha: 0, y: 28, scale: .92 }, { autoAlpha: 1, y: 0, scale: 1, duration: .12, stagger: .055, ease: 'power2.out' }, .73);
    }, section);
    return () => context.revert();
  }, []);

  const ar = locale === 'ar';
  const hero = cinematicCopy[locale];
  return (
    <section ref={section} id="cinematic-hero" className="cinematic-hero relative isolate min-h-[100svh] overflow-hidden bg-[#0b0d12] text-white" aria-labelledby="cinematic-title">
      <div className="cinematic-grid" aria-hidden="true" />
      <div className="cinematic-atmosphere cinematic-atmosphere-one" aria-hidden="true" />
      <div className="cinematic-atmosphere cinematic-atmosphere-two" aria-hidden="true" />
      <div ref={copy} className="cinematic-copy">
        <p className="cinematic-eyebrow">{hero.eyebrow}</p>
        <h1 id="cinematic-title">{hero.headlineA}<br /><em>{hero.headlineB}</em></h1>
        <p>{hero.description}</p>
        <div className="cinematic-actions">
          <a href="#work">{hero.explore} <span>↗</span></a>
          <a href="#contact">{hero.contact} <span>↗</span></a>
        </div>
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
      <div className="cinematic-bottomline"><span>{hero.bottomline} <b>↓</b></span><span>{hero.location}</span></div>
    </section>
  );
}
