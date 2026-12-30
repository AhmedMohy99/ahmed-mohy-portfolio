'use client';

import { cinematicCopy, cinematicWorlds, portfolioCopy, type PortfolioLocale } from '@/locales/portfolio-copy';

type Locale = PortfolioLocale;

export function CinematicLaptop({ locale }: { locale: Locale }) {
  const ar = locale === 'ar';
  const hero = cinematicCopy[locale];
  const screen = hero.screen;

  return (
    <section
      id="cinematic-hero"
      className="cinematic-hero"
      dir={ar ? 'rtl' : 'ltr'}
      aria-labelledby="cinematic-title"
    >
      <div className="cyber-backdrop" aria-hidden="true">
        <div className="cyber-grid" />
        <div className="cyber-glow cyber-glow-a" />
        <div className="cyber-glow cyber-glow-b" />
        <div className="cyber-orbit cyber-orbit-a"><i /><i /><i /></div>
        <div className="cyber-orbit cyber-orbit-b"><i /><i /></div>
        <div className="cyber-orbit cyber-orbit-c"><i /></div>
        <div className="cyber-circuit cyber-circuit-a" />
        <div className="cyber-circuit cyber-circuit-b" />
        <div className="cyber-circuit cyber-circuit-c" />
        <div className="cyber-cell cyber-cell-a"><i /><i /><i /><i /><i /><i /></div>
        <div className="cyber-cell cyber-cell-b"><i /><i /><i /><i /><i /><i /></div>
        <div className="cyber-cell cyber-cell-c"><i /><i /><i /><i /><i /><i /></div>
        <div className="cyber-particle cyber-particle-a" />
        <div className="cyber-particle cyber-particle-b" />
        <div className="cyber-particle cyber-particle-c" />
        <div className="cyber-particle cyber-particle-d" />
        <div className="cyber-particle cyber-particle-e" />
      </div>

      <div className="cinematic-copy">
        <p className="cinematic-eyebrow"><span className="cinematic-live-dot" />{hero.eyebrow}</p>
        <h1 id="cinematic-title">{hero.headlineA}<br /><em>{hero.headlineB}</em></h1>
        <p>{hero.description}</p>
        <div className="cinematic-actions">
          <a href="#work">{hero.explore}<span aria-hidden="true">↗</span></a>
          <a href="#contact">{hero.contact}<span aria-hidden="true">↗</span></a>
        </div>
        <div className="cinematic-proof">
          {portfolioCopy[locale].proof.split(' · ').map((item) => <span key={item}>{item}</span>)}
        </div>
      </div>

      <div className="cyber-stage" aria-label={ar ? 'مشهد كمبيوتر وتقنيات رقمية متحركة' : 'Animated digital computer and technology scene'}>
        <div className="cyber-energy-ring cyber-energy-ring-a" />
        <div className="cyber-energy-ring cyber-energy-ring-b" />
        <div className="cyber-energy-ring cyber-energy-ring-c" />
        <div className="cyber-laptop">
          <div className="cyber-display">
            <div className="cyber-display-inner">
              <div className="cyber-window-bar" dir="ltr">
                <span /><span /><span />
                <b>AM / DIGITAL SYSTEM</b>
                <strong>{screen.status} <i /></strong>
              </div>
              <div className="cyber-screen-layout">
                <div className="cyber-screen-copy" dir={ar ? 'rtl' : 'ltr'}>
                  <small>{ar ? 'منظومة رقمية متكاملة' : 'DIGITAL EXPERIENCE SYSTEM'}</small>
                  <h2>{screen.title}</h2>
                  <p>{screen.description}</p>
                  <div className="cyber-screen-tags">{screen.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
                <div className="cyber-screen-visual" aria-hidden="true">
                  <div className="cyber-core"><i /><b /><span /></div>
                  <div className="cyber-data-bars"><i /><i /><i /><i /><i /></div>
                  <div className="cyber-data-line" />
                </div>
              </div>
              <div className="cyber-terminal" dir="ltr">
                {screen.lines.map((line) => <span key={line}>{line}</span>)}
                <b>{screen.prompt}</b>
              </div>
            </div>
            <div className="cyber-camera" />
          </div>
          <div className="cyber-hinge" />
          <div className="cyber-base">
            <div className="cyber-keyboard">
              {Array.from({ length: 4 }).map((_, row) => (
                <div className="cyber-key-row" key={row}>
                  {Array.from({ length: 13 }).map((__, col) => <i key={col} />)}
                </div>
              ))}
            </div>
            <div className="cyber-trackpad" />
            <div className="cyber-base-edge" />
          </div>
        </div>
        <div className="cyber-stage-caption" dir="ltr"><span>CONNECTED SYSTEMS</span><b>01 — 05</b></div>
      </div>

      <div className="cinematic-worlds" aria-label={ar ? 'مجالات الحلول الرقمية' : 'Digital solution areas'}>
        {cinematicWorlds.map((world, index) => (
          <div key={world.en} className={'cinematic-world cinematic-world-' + (index + 1)}>
            <span>{world.icon}</span>
            <div><strong>{ar ? world.ar : world.en}</strong><small>{ar ? world.detailAr : world.detailEn}</small></div>
            <div className="cinematic-world-preview" aria-hidden="true"><i /><i /><i /></div>
          </div>
        ))}
      </div>

      <div className="cinematic-bottomline">
        <a href="#work">{portfolioCopy[locale].scroll}<b aria-hidden="true">↓</b></a>
        <span>{hero.location}</span>
      </div>
    </section>
  );
}
