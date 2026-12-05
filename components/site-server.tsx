import { ArrowDown, ArrowRight, ArrowUpRight, Bot, Code2, Layers3, ShoppingBag, Sparkles, Workflow } from 'lucide-react';
import { SiteNav } from './site-nav';
import { WorkSection } from './work-section';
import { ContactForm } from './contact-form';
import { BilingualSite } from './bilingual-site';
import { ConversionAnalytics } from './conversion-analytics';
import { aiProjects, process, services } from '@/data/projects';
import { site } from '@/lib/site';

const capabilities = [
  { icon: Code2, title: 'Web & software', detail: 'Fast websites, web apps and scalable digital foundations.' },
  { icon: Bot, title: 'AI & automation', detail: 'Useful assistants, smart workflows and connected systems.' },
  { icon: ShoppingBag, title: 'Digital commerce', detail: 'E-commerce experiences designed around product discovery.' },
  { icon: Layers3, title: 'UI/UX & 3D', detail: 'Clear interfaces and interactive product experiences.' },
];

const principles = ['Clear user journeys', 'Responsive by default', 'Performance-minded builds', 'Accessible interactions'];

export default function SiteServer() {
  return (
    <main className="grain overflow-hidden" id="top">
      <BilingualSite />
      <ConversionAnalytics />
      <SiteNav />

      <section className="hero-advanced relative isolate" aria-labelledby="hero-title">
        <div className="hero-glow hero-glow-a" aria-hidden="true" />
        <div className="hero-glow hero-glow-b" aria-hidden="true" />
        <div className="container relative z-10 grid min-h-[760px] items-center gap-12 pb-16 pt-32 lg:min-h-[820px] lg:grid-cols-[1.08fr_.92fr] lg:gap-10 lg:pb-20">
          <div className="hero-content">
            <div className="hero-kicker"><span className="status-dot" /> IT · AI · WEB · COMMERCE · 3D</div>
            <h1 id="hero-title" className="display hero-title mt-7">DIGITAL WORK<br /><span className="hero-title-accent">BUILT TO</span><br />MOVE YOU FORWARD<span className="hero-period">.</span></h1>
            <p className="hero-copy mt-7 max-w-xl">I&apos;m Ahmed Mohyeldin. I design and build thoughtful websites, e-commerce experiences and practical AI solutions that help businesses communicate clearly and grow online.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#work" className="btn btn-primary">Explore selected work <ArrowUpRight size={15} /></a>
              <a href="#contact" className="btn btn-secondary">Start a project <ArrowRight size={15} /></a>
            </div>
            <div className="hero-meta mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[var(--line)] pt-5">
              <span><i className="status-dot" /> Cairo, Egypt</span>
              <span>Available for selected projects</span>
              <a href="#about" className="hero-scroll">Discover the approach <ArrowDown size={13} /></a>
            </div>
          </div>

          <div className="hero-showcase" aria-label="Digital capabilities overview">
            <div className="showcase-topline"><span>THE DIGITAL TOOLKIT</span><span>01 — 04</span></div>
            <div className="showcase-core">
              <div className="showcase-orbit orbit-one" />
              <div className="showcase-orbit orbit-two" />
              <div className="showcase-center">
                <div className="showcase-center-mark"><Sparkles size={28} strokeWidth={1.4} /></div>
                <span>IDEA</span>
                <strong>→</strong>
                <span>EXPERIENCE</span>
              </div>
              <div className="showcase-chip chip-web"><Code2 size={15} /> WEB</div>
              <div className="showcase-chip chip-ai"><Bot size={15} /> AI</div>
              <div className="showcase-chip chip-commerce"><ShoppingBag size={15} /> COMMERCE</div>
              <div className="showcase-chip chip-design"><Layers3 size={15} /> DESIGN</div>
            </div>
            <div className="showcase-bottom">
              <div><span className="showcase-index">01</span><strong>Strategy meets execution</strong><p>From the first sketch to the final interaction.</p></div>
              <div className="showcase-mark">AM<span>.</span></div>
            </div>
          </div>
        </div>
        <div className="hero-bottom-rule"><span>INDEPENDENT DIGITAL PRACTICE</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section id="about" className="about-advanced border-y border-[var(--line)]" aria-labelledby="about-title">
        <div className="container grid gap-10 py-20 md:py-28 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
          <div>
            <div className="section-eyebrow"><span>01</span> THE PERSON BEHIND THE BUILD</div>
            <h2 id="about-title" className="display section-title mt-6">TECHNOLOGY<br /><em>WITH INTENTION.</em></h2>
          </div>
          <div className="about-copy">
            <p className="about-lead">Good digital work should feel simple to use, even when the technology behind it is complex.</p>
            <p>I work across software engineering, AI, digital commerce and interface design — connecting the technical details with the real needs of the people using the product.</p>
            <div className="principle-grid">
              {principles.map((item, index) => <div key={item}><span>0{index + 1}</span><strong>{item}</strong></div>)}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="services-advanced" aria-labelledby="services-title">
        <div className="container py-20 md:py-28">
          <div className="section-heading-row">
            <div><div className="section-eyebrow"><span>02</span> WHAT I DO</div><h2 id="services-title" className="display section-title mt-6">ONE PARTNER.<br /><em>MULTIPLE DISCIPLINES.</em></h2></div>
            <p className="section-intro">A joined-up approach to the digital product — from the way it looks and feels to how it performs.</p>
          </div>
          <div className="capability-grid mt-12">
            {capabilities.map((item, index) => {
              const Icon = item.icon;
              return <article className="capability-card" key={item.title}><div className="capability-card-top"><span>0{index + 1}</span><Icon size={21} strokeWidth={1.5} /></div><h3>{item.title}</h3><p>{item.detail}</p><span className="capability-line" /></article>;
            })}
          </div>
          <div className="service-detail-strip">
            <span>ALSO COVERING</span>
            {services.filter((service) => ['software', 'ai', 'uiux', 'ecommerce'].includes(service.id)).map((service) => <span key={service.id}>{service.title}</span>)}
          </div>
        </div>
      </section>

      <WorkSection />

      <section className="ai-advanced border-y border-[var(--line)]" aria-labelledby="ai-title">
        <div className="container py-20 md:py-28">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
            <div><div className="section-eyebrow"><span>03</span> AI & AUTOMATION</div><h2 id="ai-title" className="display section-title mt-6">USE AI<br /><em>WHERE IT HELPS.</em></h2><p className="mt-6 max-w-md leading-7 text-[var(--ink-soft)]">Practical intelligence that supports people, improves workflows and makes digital services easier to access.</p></div>
            <div className="ai-feature-list">
              {aiProjects.slice(0, 3).map((item, index) => <article key={item.name} className="ai-feature"><span>0{index + 1}</span><div><h3>{item.name}</h3><p>{item.sub}</p></div><ArrowUpRight size={18} /></article>)}
              <a href="#contact" className="ai-cta">Have an AI idea? Let&apos;s shape it <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="process-advanced" aria-labelledby="process-title">
        <div className="container py-20 md:py-28">
          <div className="section-heading-row"><div><div className="section-eyebrow"><span>04</span> HOW I WORK</div><h2 id="process-title" className="display section-title mt-6">FROM IDEA<br /><em>TO IMPACT.</em></h2></div><p className="section-intro">A clear process keeps the work focused, collaborative and moving in the right direction.</p></div>
          <div className="process-track mt-14">
            {process.map((item, index) => <article className="process-step" key={item.step}><div className="process-step-marker"><span>{item.step}</span><i /></div><h3>{item.title}</h3><p>{item.text}</p>{index < process.length - 1 && <Workflow className="process-step-icon" size={17} />}</article>)}
          </div>
        </div>
      </section>

      <section id="contact" className="contact-advanced" aria-labelledby="contact-title">
        <div className="container grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_.9fr] lg:items-end">
          <div><div className="section-eyebrow"><span>05</span> START A PROJECT</div><h2 id="contact-title" className="display contact-title mt-6">LET&apos;S MAKE<br /><em>IT MATTER.</em></h2><p className="mt-6 max-w-lg text-lg leading-8 text-[var(--ink-soft)]">Have a product, store, AI idea or digital experience in mind? Tell me what you&apos;re working on and we can map out a clear next step.</p><div className="contact-note mt-8"><span className="status-dot" /> Open to selected collaborations</div></div>
          <ContactForm />
        </div>
      </section>

      <footer className="footer-advanced">
        <div className="container flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between"><a href="#top" className="display footer-brand">AHMED MOHY<span>.</span></a><span>© {new Date().getFullYear()} {site.shortName}. All rights reserved.</span><span>AI · WEB · COMMERCE · UI/UX</span></div>
      </footer>
    </main>
  );
}
