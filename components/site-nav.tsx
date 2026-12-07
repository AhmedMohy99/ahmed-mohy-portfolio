'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, BriefcaseBusiness, Home, Languages, Layers3, Mail } from 'lucide-react';
import { dictionaries, getLocaleFromBrowser, persistLocale, type Locale } from '@/lib/i18n';

const navItems = [
  { key: 'home', href: '#top', icon: Home },
  { key: 'work', href: '#work', icon: BriefcaseBusiness },
  { key: 'services', href: '#services', icon: Layers3 },
  { key: 'contact', href: '#contact', icon: Mail },
] as const;

export function SiteNav() {
  const [language, setLanguage] = useState<Locale>('en');
  const t = dictionaries[language].nav;
  const a = dictionaries[language].accessibility;

  useEffect(() => {
    const stored = getLocaleFromBrowser();
    setLanguage(stored);
    persistLocale(stored);
  }, []);

  const changeLanguage = () => {
    const next: Locale = language === 'ar' ? 'en' : 'ar';
    setLanguage(next);
    persistLocale(next);
    window.dispatchEvent(new CustomEvent('portfolio-language-change', { detail: next }));
    window.location.reload();
  };

  return (
    <>
      <aside className="portfolio-sidebar" aria-label={a.primaryNavigation}>
        <a href="#top" className="portfolio-sidebar-mark" aria-label={a.home}>AM<span>.</span></a>
        <nav className="portfolio-sidebar-links" aria-label={a.mainMenu}>
          {navItems.map(({ key, href, icon: Icon }, index) => {
            const label = t[key as keyof typeof t] as string;
            return (
              <a key={key} href={href} className="portfolio-sidebar-link" title={label} aria-label={label}>
                <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
                <span>{label}</span>
                <small>0{index + 1}</small>
              </a>
            );
          })}
        </nav>
        <div className="portfolio-sidebar-bottom">
          <button type="button" onClick={changeLanguage} className="portfolio-language-button" aria-label={t.switchLanguage} title={a.language}>
            <Languages size={18} /><span>{language === 'ar' ? 'EN' : 'عربي'}</span>
          </button>
          <a href="#contact" className="portfolio-sidebar-cta" aria-label={language === 'ar' ? 'ابدأ مشروعًا' : 'Start a project'}>
            <ArrowUpRight size={19} />
          </a>
          <span className="portfolio-sidebar-location">CAIRO · EG</span>
        </div>
      </aside>

      <nav className="portfolio-mobile-nav" aria-label={a.mainMenu}>
        {navItems.map(({ key, href, icon: Icon }) => {
          const label = t[key as keyof typeof t] as string;
          return (
            <a key={key} href={href} className="portfolio-mobile-link" aria-label={label} title={label}>
              <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
              <span>{label}</span>
            </a>
          );
        })}
        <button type="button" onClick={changeLanguage} className="portfolio-mobile-language" aria-label={t.switchLanguage}>
          <Languages size={18} /><span>{language === 'ar' ? 'EN' : 'عربي'}</span>
        </button>
      </nav>
    </>
  );
}
