import { ArrowDown, ArrowRight, ArrowUpRight, Bot, Code2, Layers3, MessageCircle, Phone, ShoppingBag, Sparkles, Workflow } from 'lucide-react';
import { SiteNav } from './site-nav';
import { WorkSection } from './work-section';
import { ContactForm } from './contact-form';
import { BilingualSite } from './bilingual-site';
import { ConversionAnalytics } from './conversion-analytics';
import { PortfolioChatbot } from './portfolio-chatbot';
import { PortfolioEnhancements } from './portfolio/portfolio-enhancements';
import { aiProjects, process, services } from '@/data/projects';
import { site } from '@/lib/site';

const capabilities = [
  { icon: Code2, title: 'Web & software', detail: 'Digital platforms engineered to feel effortless and perform under pressure.' },
  { icon: Bot, title: 'AI & automation', detail: 'Intelligent tools that remove friction and make work move faster.' },
  { icon: ShoppingBag, title: 'Digital commerce', detail: 'Commerce experiences that turn discovery into confident decisions.' },
  { icon: Layers3, title: 'UI/UX & 3D', detail: 'Interfaces and interactive worlds with a point of view.' },
];

const principles = ['Strategy before screens', 'Built for real people', 'Performance by design', 'Made to keep evolving'];

export default function SiteServer() {
  return (
    <main className="grain overflow-hidden" id="top">
      <BilingualSite />
      <ConversionAnalytics />
      <SiteNav />

      <section className="wave-hero relative isolate" aria-labelledby="hero-title">
        <div className="wave-hero-grid" aria-hidden="true" />
        <div className="wave-hero-orb wave-orb-one" aria-hidden="true" />
        <div className="wave-hero-orb wave-orb-two" aria-hidden="true" />
        <div className="container relative z-10 flex min-h-[820px] flex-col justify-between pb-8 pt-32 lg:min-h-[900px]">
          <div className="wave-hero-topline"><span><i className="status-dot" /> AVAILABLE FOR FREELANCE & CONTRACT PROJECTS</span><span>CAIRO, EGYPT · WORKING WORLDWIDE</span></div>
          <div className="wave-hero-main grid items-end gap-10 lg:grid-cols-[1.3fr_.7fr]">
            <div className="wave-hero-copy">
              <div className="wave-kicker">SOFTWARE · AI · DIGITAL EXPERIENCES</div>
              <h1 id="hero-title" className="display wave-title mt-5">I BUILD<br /><span>WHAT</span> MOVES<br />BUSINESS<span className="wave-title-mark">.</span></h1>
              <div className="mt-8 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
                <p className="max-w-md text-base leading-8 text-white/65">I’m Ahmed Mohyeldin — a developer and digital problem-solver turning ambitious ideas into websites, intelligent products and experiences people remember.</p>
                <a href="#work" className="wave-round-link" aria-label="Explore selected work"><ArrowDown size={21} /></a>
              </div>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#work" className="wave-button wave-button-lime">Explore the work <ArrowUpRight size={16} /></a>
                <a href="#contact" className="wave-button wave-button-outline">Let’s build something <ArrowRight size={16} /></a>
                <a href={site.phoneHref} className="wave-button wave-button-outline"><Phone size={15} /> Call Ahmed</a>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="wave-button wave-button-outline"><MessageCircle size={15} /> WhatsApp</a>
              </div>
            </div>
            <div className="wave-hero-art" aria-label="Abstract visual representing connected digital systems">
              <div className="wave-art-caption"><span>IDEA / 001</span><span>MAKE IT REAL</span></div>
              <div className="wave-art-stage">
                <div className="wave-art-ring ring-a" />
                <div className="wave-art-ring ring-b" />
                <div className="wave-art-ring ring-c" />
                <div className="wave-art-core"><span>AM</span><b>✳</b></div>
                <div className="wave-art-label label-one">WEB<br /><small>01</small></div>
                <div className="wave-art-label label-two">AI<br /><small>02</small></div>
                <div className="wave-art-label label-three">3D<br /><small>03</small></div>
              </div>
              <div className="wave-art-foot"><span>THINK IT THROUGH.</span><span>THEN BUILD IT BETTER.</span></div>
            </div>
          </div>
          <div className="wave-hero-bottom"><span>SCROLL TO EXPLORE</span><span>01 — 05</span><span>CREATIVE THINKING. TECHNICAL EXECUTION.</span></div>
        </div>
      </section>

      <PortfolioEnhancements />

      <div className="wave-marquee" aria-label="Services"><div className="wave-marquee-track"><span>WEB DEVELOPMENT ✳ AI SYSTEMS ✳ DIGITAL COMMERCE ✳ CREATIVE TECHNOLOGY ✳ 3D EXPERIENCES ✳ </span><span>WEB DEVELOPMENT ✳ AI SYSTEMS ✳ DIGITAL COMMERCE ✳ CREATIVE TECHNOLOGY ✳ 3D EXPERIENCES ✳ </span></div></div>

      <section id="about" className="wave-about" aria-labelledby="about-title">
        <div className="container grid gap-12 py-24 md:py-32 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
          <div><div className="wave-section-tag"><span>01 / ABOUT</span><i /></div><h2 id="about-title" className="display wave-section-title mt-8">NOT JUST<br />CODE.<br /><em>CONTEXT.</em></h2></div>
          <div className="wave-about-content">
            <p className="wave-about-lead">The best digital experiences don’t just look different. They make a difference.</p>
            <p>I work at the intersection of software engineering, AI and design. That means understanding the business behind the brief, shaping the right experience, then building the technology that makes it work — from the first interaction to the details most people never see.</p>
            <div className="wave-principles">{principles.map((item, index) => <div key={item}><span>0{index + 1}</span><strong>{item}</strong><ArrowUpRight size={16} /></div>)}</div>
          </div>
        </div>
      </section>

      <section id="services" className="wave-services" aria-labelledby="services-title">
        <div className="container py-24 md:py-32">
          <div className="wave-section-tag"><span>02 / CAPABILITIES</span><i /></div>
          <div className="wave-heading-row mt-8"><h2 id="services-title" className="display wave-section-title">BUILT FOR<br /><em>WHAT’S NEXT.</em></h2><p>One connected skill set. Multiple ways to move a business forward. No off-the-shelf thinking.</p></div>
          <div className="wave-capabilities mt-16">{capabilities.map((item, index) => { const Icon = item.icon; return <article className="wave-capability" key={item.title}><span className="wave-cap-number">0{index + 1}</span><div className="wave-cap-icon"><Icon size={22} strokeWidth={1.5} /></div><div className="wave-cap-copy"><h3>{item.title}</h3><p>{item.detail}</p></div><ArrowUpRight className="wave-cap-arrow" size={22} /></article>; })}</div>
          <div className="wave-service-tags"><span>ALSO IN THE TOOLKIT</span>{services.filter((service) => ['software', 'ai', 'uiux', 'ecommerce'].includes(service.id)).map((service) => <span key={service.id}>{service.title}</span>)}</div>
        </div>
      </section>

      <section className="wave-work-intro"><div className="container flex flex-col gap-5 py-16 md:flex-row md:items-end md:justify-between"><div><div className="wave-section-tag"><span>03 / SELECTED WORK</span><i /></div><h2 className="display wave-section-title mt-7">MADE TO<br /><em>MOVE.</em></h2></div><p>Different challenges. Different industries. One constant: thoughtful work, built to do its job.</p></div></section>
      <WorkSection />

      <section className="wave-ai" aria-labelledby="ai-title">
        <div className="container grid gap-12 py-24 md:py-32 lg:grid-cols-[.8fr_1.2fr]">
          <div><div className="wave-section-tag wave-section-tag-light"><span>04 / INTELLIGENCE</span><i /></div><h2 id="ai-title" className="display wave-section-title mt-8">MAKE ROOM<br />FOR <em>MORE.</em></h2><p className="mt-7 max-w-md text-base leading-8 text-white/60">AI should do more than sound impressive. It should solve a real problem, support real people and create room for better work.</p><div className="wave-ai-stamp"><Sparkles size={17} /> HUMAN-LED. AI-POWERED.</div></div>
          <div className="wave-ai-list">{aiProjects.slice(0, 3).map((item, index) => <article key={item.name}><span>0{index + 1}</span><div><h3>{item.name}</h3><p>{item.sub}</p></div><ArrowUpRight size={19} /></article>)}<a href="#contact">Have a challenge worth solving? <ArrowUpRight size={16} /></a></div>
        </div>
      </section>

      <section className="wave-process" aria-labelledby="process-title">
        <div className="container py-24 md:py-32">
          <div className="wave-section-tag"><span>05 / THE APPROACH</span><i /></div>
          <div className="wave-heading-row mt-8"><h2 id="process-title" className="display wave-section-title">THINK.<br /><em>MAKE.</em><br />REFINE.</h2><p>Good work is a sequence of smart decisions. A clear process keeps every one of them connected to the goal.</p></div>
          <div className="wave-process-grid mt-16">{process.map((item, index) => <article key={item.step}><span className="wave-process-number">0{index + 1}</span><div className="wave-process-line"><i /></div><h3>{item.title}</h3><p>{item.text}</p>{index < process.length - 1 && <Workflow className="wave-process-icon" size={18} />}</article>)}</div>
        </div>
      </section>

      <section id="contact" className="wave-contact" aria-labelledby="contact-title">
        <div className="container grid gap-12 py-24 md:py-32 lg:grid-cols-[1fr_.85fr] lg:items-end">
          <div><div className="wave-section-tag wave-section-tag-light"><span>06 / YOUR MOVE</span><i /></div><h2 id="contact-title" className="display wave-contact-title mt-8">GOT A GOOD<br /><em>CHALLENGE?</em></h2><p className="mt-7 max-w-lg text-base leading-8 text-white/65">Tell me what you’re building, fixing or imagining. We’ll turn the big idea into a clear next step.</p><div className="wave-contact-note"><span className="status-dot" /> OPEN TO SELECTED PROJECTS</div></div>
          <ContactForm />
        </div>
      </section>

      <footer className="wave-footer"><div className="container flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between"><a href="#top" className="display wave-footer-brand">AHMED MOHY<span>✳</span></a><span>© {new Date().getFullYear()} {site.shortName}. ALL RIGHTS RESERVED.</span><span>BUILT WITH INTENTION · CAIRO, EGYPT</span></div></footer>
      <PortfolioChatbot />
    </main>
  );
}
