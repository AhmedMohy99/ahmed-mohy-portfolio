'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Menu, Plus, X } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';
import { PortfolioChatbot } from '@/components/portfolio-chatbot';
import { projects, process as steps } from '@/data/projects';
import { persistLocale } from '@/lib/i18n';
import { site } from '@/lib/site';
import { useLocale } from '@/locales/use-locale';
import { portfolioCopy } from '@/locales/portfolio-copy';
import { translateProjectContent } from '@/locales/project-content';
import s from './redesign-site.module.css';

const navIds = ['about', 'services', 'work', 'process', 'contact'] as const;
const featured = projects.filter((project) => project.featured);

const arSteps = [
  ['اكتشف', 'فهم العلامة التجارية والمنتج والتحدي قبل بدء التصميم.'],
  ['صمّم', 'تخطيط تجربة المستخدم والبنية والاتجاه البصري.'],
  ['ابنِ', 'بناء المنتج على أساس سريع وسهل الوصول والصيانة.'],
  ['طوّر', 'التحسين والتطوير بعد الإطلاق لتحقيق نتائج أفضل.'],
];

export default function RedesignSite() {
  const locale = useLocale();
  const ar = locale === 'ar';
  const t = portfolioCopy[locale];
  const tr = (value: string) => (ar ? translateProjectContent(value) : value);

  const [menuOpen, setMenuOpen] = useState(false);
  const [preview, setPreview] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [service, setService] = useState<string>('');

  const shown = showAll ? projects : projects.slice(0, 4);
  const current = featured[preview] ?? projects[0];
  // t.nav is: Home, About, Services, Selected work, Process, Contact
  const links = navIds.map((id, i) => ({ id, label: t.nav[i + 1] }));

  const switchLanguage = () => {
    const next = ar ? 'en' : 'ar';
    persistLocale(next);
    window.dispatchEvent(new CustomEvent('portfolio-language-change', { detail: next }));
  };

  return (
    <div id="top" className={s.page} dir={ar ? 'rtl' : 'ltr'}>
      <header className={s.header}>
        <div className={`${s.wrap} ${s.bar}`}>
          <a href="#top" className={s.brand}>{site.shortName}</a>
          <nav className={s.nav} aria-label={ar ? 'القائمة الرئيسية' : 'Main navigation'}>
            {links.map((link) => <a key={link.id} href={`#${link.id}`}>{link.label}</a>)}
          </nav>
          <div className={s.barActions}>
            <button type="button" className={s.lang} onClick={switchLanguage}>{ar ? 'English' : 'العربية'}</button>
            <a href="#contact" className={`${s.button} ${s.primary} ${s.headerCta}`}>{t.contact}</a>
            <button type="button" className={s.menuButton} onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={ar ? 'القائمة' : 'Menu'}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className={s.drawer} aria-label={ar ? 'قائمة الهاتف' : 'Mobile navigation'}>
            {links.map((link) => <a key={link.id} href={`#${link.id}`} onClick={() => setMenuOpen(false)}>{link.label}</a>)}
          </nav>
        )}
      </header>

      <main>
        <section className={`${s.wrap} ${s.hero}`}>
          <div>
            <h1>{t.headlineA} {t.headlineB}.</h1>
            <p className={s.lead}>{t.intro}</p>
            <div className={s.actions}>
              <a href="#contact" className={`${s.button} ${s.primary}`}>{t.contact}</a>
              <a href="#work" className={`${s.button} ${s.secondary}`}>{t.explore}</a>
            </div>
            <p className={s.status}><i aria-hidden="true" />{t.available}</p>
          </div>

          <div className={s.showcase}>
            <a href={current.liveUrl} target="_blank" rel="noopener noreferrer" className={s.browser}>
              <span className={s.browserBar} dir="ltr">
                <i /><i /><i />
                <span>{new URL(current.liveUrl).hostname.replace('www.', '')}</span>
                <ArrowUpRight size={14} />
              </span>
              <img key={current.slug} src={current.previewImage} alt={tr(current.imageAlt)} width={1200} height={675} />
            </a>
            <div className={s.tabs} role="group" aria-label={ar ? 'اختر مشروعًا' : 'Choose a project'}>
              {featured.map((project, i) => (
                <button key={project.slug} type="button" aria-pressed={preview === i} onClick={() => setPreview(i)}>{project.name}</button>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className={s.soft}>
          <div className={`${s.wrap} ${s.split}`}>
            <h2>{t.aboutTitle}</h2>
            <div>
              <p className={s.lead}>{t.aboutText}</p>
              <ul className={s.checks}>
                {t.principles.map((item) => <li key={item}><Check size={18} aria-hidden="true" />{item}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section id="services" className={s.section}>
          <div className={s.wrap}>
            <h2>{t.serviceTitle}</h2>
            <div className={s.rows}>
              {t.categories.map((title, i) => (
                <article key={title} className={s.row}>
                  <h3>{title}</h3>
                  <p>{t.serviceDetails[i][0]}</p>
                  <a href="#contact" onClick={() => setService(title)}>{t.inquire}<ArrowUpRight size={16} /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={s.dark}>
          <div className={`${s.wrap} ${s.split}`}>
            <div>
              <h2>{t.whyTitle}</h2>
              <p className={s.lead}>{t.whyText}</p>
            </div>
            <ul className={s.checks}>
              {t.whyPoints.map((item) => <li key={item}><Check size={18} aria-hidden="true" />{item}</li>)}
            </ul>
          </div>
        </section>

        <section id="work" className={s.section}>
          <div className={s.wrap}>
            <h2>{t.workTitle}</h2>
            <p className={s.intro}>{t.workIntro}</p>
            <div className={s.projects}>
              {shown.map((project) => (
                <article key={project.slug} className={s.project}>
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={s.shot}>
                    <img src={project.previewImage} alt={tr(project.imageAlt)} width={1200} height={675} loading="lazy" />
                  </a>
                  <p className={s.tag}>{tr(project.tag)}</p>
                  <h3>{project.name}</h3>
                  <p>{tr(project.description)}</p>
                  <Link href={`/work/${project.slug}`}>{t.caseStudy}<ArrowUpRight size={16} /></Link>
                </article>
              ))}
            </div>
            {projects.length > 4 && (
              <button type="button" className={`${s.button} ${s.secondary} ${s.more}`} onClick={() => setShowAll(!showAll)}>
                {showAll ? (ar ? 'عرض أقل' : 'Show fewer') : (ar ? 'عرض كل المشاريع' : `Show all ${projects.length} projects`)}
              </button>
            )}
          </div>
        </section>

        <section id="process" className={s.soft}>
          <div className={s.wrap}>
            <h2>{t.processTitle}</h2>
            <ol className={s.steps}>
              {steps.map((step, i) => (
                <li key={step.step}>
                  <span>{i + 1}</span>
                  <h3>{ar ? arSteps[i][0] : step.title}</h3>
                  <p>{ar ? arSteps[i][1] : step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={s.section}>
          <div className={`${s.wrap} ${s.split}`}>
            <h2>{t.faqTitle}</h2>
            <div className={s.faq}>
              {t.faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}<Plus size={18} aria-hidden="true" /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className={s.dark}>
          <div className={`${s.wrap} ${s.split}`}>
            <div>
              <h2>{t.contactTitle}</h2>
              <p className={s.lead}>{t.contactText}</p>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className={`${s.button} ${s.primary}`}>WhatsApp</a>
            </div>
            <div className={s.formCard}>
              <ContactForm defaultService={service} serviceOptions={t.categories} serviceLabel={t.contactForm.serviceLabel} labels={t.contactForm} locale={locale} />
            </div>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={`${s.wrap} ${s.footerRow}`}>
          <span>© {new Date().getFullYear()} {site.name}</span>
          <div>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={`mailto:${site.email}`}>{ar ? 'البريد' : 'Email'}</a>
          </div>
        </div>
      </footer>
      <PortfolioChatbot />
    </div>
  );
}
