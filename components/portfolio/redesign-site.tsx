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
import { CinematicLaptop } from './cinematic-laptop';
import { ProjectCard } from './project-card';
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
        <CinematicLaptop locale={locale} />

        <section className={s.featuredStrip} aria-label={ar ? 'معاينة مشروع مميز' : 'Featured project preview'}>
          <div className={s.featuredIntro}>
            <p className={s.eyebrow}>{ar ? 'أعمال مختارة / معاينة مباشرة' : 'SELECTED WORK / LIVE PREVIEW'}</p>
            <h2>{ar ? 'شاهد التجربة على أرض الواقع.' : 'A closer look at the work.'}</h2>
            <p>{t.workIntro}</p>
          </div>
          <div className={s.showcase}>
            <a href={current.liveUrl} target="_blank" rel="noopener noreferrer" className={s.browser} aria-label={ar ? 'افتح المشروع في نافذة جديدة' : 'Open featured project in a new tab'}>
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
            <div className={s.sectionTitle}>
              <p className={s.eyebrow}>{t.aboutTag}</p>
              <h2>{t.aboutTitle}</h2>
            </div>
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
            <div className={s.sectionHeading}>
              <p className={s.eyebrow}>{t.serviceTag}</p>
              <h2>{t.serviceTitle}</h2>
              <p>{t.serviceIntro}</p>
            </div>
            <div className={s.serviceGrid}>
              {t.categories.map((title, i) => (
                <article key={title} className={s.serviceCard}>
                  <span className={s.cardIndex}>0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{t.serviceDetails[i][0]}</p>
                  <p className={s.serviceOutcome}>{t.serviceDetails[i][2]}</p>
                  <a href="#contact" onClick={() => setService(title)}>{t.inquire}<ArrowUpRight size={16} /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="ai-solutions" className={s.section}>
          <div className={s.wrap}>
            <div className={s.sectionHeading}>
              <p className={s.eyebrow}>{t.aiTag}</p>
              <h2>{t.aiTitle}</h2>
              <p>{t.aiIntro}</p>
            </div>
            <div className={s.capabilityGrid}>
              {t.aiItems.map(([name, description], i) => (
                <article key={name} className={s.capabilityCard}>
                  <span className={s.cardIndex}>0{i + 1}</span>
                  <h3>{name}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={s.soft}>
          <div className={s.wrap}>
            <div className={s.growthLayout}>
              <div className={s.growthIntro}>
                <p className={s.eyebrow}>{t.growthTag}</p>
                <h2>{t.growthTitle}</h2>
                <p>{t.growthText}</p>
                <a href="#contact" className={s.textLink}>{t.contact}<ArrowUpRight size={16} /></a>
              </div>
              <div className={s.growthGrid}>
                {t.growthServices.map(([name, description], i) => (
                  <article key={name} className={s.growthCard}>
                    <span className={s.cardIndex}>0{i + 1}</span>
                    <h3>{name}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={s.creativeSection}>
          <div className={s.wrap}>
            <div className={s.creativePanel}>
              <div>
                <p className={s.eyebrow}>{t.creativeTag}</p>
                <h2>{t.creativeTitle}</h2>
                <p>{t.creativeText}</p>
              </div>
              <div className={s.creativeLabels}>
                {t.creativeLabels.map((label) => <span key={label}>{label}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section className={s.dark}>
          <div className={`${s.wrap} ${s.split}`}>
            <div>
              <p className={s.eyebrow}>{t.whyTag}</p>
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
            <p className={s.eyebrow}>{t.workTag}</p>
            <h2>{t.workTitle}</h2>
            <p className={s.intro}>{t.workIntro}</p>
            <div className={s.projects}>
              {shown.map((project) => <ProjectCard key={project.slug} project={project} />)}
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-[var(--muted)]">{ar ? 'مشاريع مختارة وتجارب رقمية من قطاعات مختلفة.' : 'Selected digital experiences across different industries.'}</p>
              <Link href="/work" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--fg)] hover:text-[var(--accent)]">
                {ar ? 'استكشف كل الأعمال' : 'Explore all work'} <ArrowUpRight size={15} />
              </Link>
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
            <p className={s.eyebrow}>{t.processTag}</p>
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
            <div className={s.sectionTitle}>
              <p className={s.eyebrow}>{t.faqTag}</p>
              <h2>{t.faqTitle}</h2>
            </div>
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
              <p className={s.eyebrow}>{t.contactTag}</p>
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
            <a href="/insights">{ar ? "المقالات" : "Insights"}</a>
            <a href={site.phoneHref}>{ar ? "اتصل" : "Call"}</a>
            <a href={`mailto:${site.email}`}>{ar ? 'البريد' : 'Email'}</a>
          </div>
        </div>
      </footer>
      <PortfolioChatbot />
    </div>
  );
}
