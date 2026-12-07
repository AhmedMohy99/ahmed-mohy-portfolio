'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Bot, Check, ChevronDown, Code2,
  Globe2, Layers3, MessageCircle, Palette, Search, Send, ShoppingBag,
  Sparkles, Workflow, X,
} from 'lucide-react';
import { CinematicLaptop } from './cinematic-laptop';
import { ContactForm } from '@/components/contact-form';
import { PortfolioChatbot } from '@/components/portfolio-chatbot';
import { projects, services, process, aiProjects } from '@/data/projects';
import { site } from '@/lib/site';
import { useLocale } from '@/locales/use-locale';

type Category = 'all' | 'web' | 'ecommerce' | 'shopify' | 'uiux' | 'growth';

const copy = {
  en: {
    nav: ['Home', 'About', 'Services', 'Selected work', 'Process', 'Contact'],
    available: 'AVAILABLE FOR SELECTED PROJECTS',
    location: 'CAIRO, EGYPT · WORKING WORLDWIDE',
    eyebrow: 'DIGITAL PRODUCTS · AI · CREATIVE TECHNOLOGY',
    headlineA: 'Websites that',
    headlineB: 'move business',
    intro: 'I’m Ahmed Mohy Eldin — an IT and digital solutions specialist building thoughtful websites, intelligent products and digital experiences that help businesses move forward.',
    explore: 'Explore selected work', contact: 'Start a project',
    scroll: 'SCROLL TO EXPLORE',
    proof: 'STRATEGY · DESIGN · ENGINEERING · GROWTH',
    aboutTag: '01 / THE THINKING',
    aboutTitle: 'Technology with a business point of view.',
    aboutLead: 'Good digital work starts with understanding what needs to change.',
    aboutText: 'I bring software engineering, AI, e-commerce and user experience together to solve practical business problems. From the first conversation to launch and iteration, every decision should have a reason — and every interaction should feel clear.',
    principles: ['Strategy before screens', 'Built around real people', 'Performance by design', 'Made to keep evolving'],
    serviceTag: '02 / WHAT I DO',
    serviceTitle: 'One connected skill set. Multiple ways to grow.',
    serviceIntro: 'Choose a capability to see the problem it solves and what a project can include.',
    solve: 'THE OPPORTUNITY', receive: 'WHAT YOU GET', connectLabel: 'HOW IT CONNECTS', projectLabel: 'RELEVANT EXPERIENCE', inquire: 'Discuss this service',
    workTag: '03 / SELECTED WORK', workTitle: 'Real work. Real businesses.',
    workIntro: 'A selection of websites, commerce experiences and digital products. Explore the live projects.',
    all: 'All work', web: 'Web', ecommerce: 'E-commerce', shopify: 'Shopify', uiux: 'UI/UX', growth: 'Growth',
    viewProject: 'Visit project', caseStudy: 'Project details',
    aiTag: '04 / INTELLIGENCE', aiTitle: 'AI that earns its place.',
    aiIntro: 'Practical AI systems should remove friction, support teams and make better work possible — not just add another dashboard.',
    creativeTag: '05 / CREATIVE PRODUCTION', creativeTitle: 'Make the brand feel as good as it works.',
    creativeText: 'Product photography direction, visual content and digital storytelling that connect a brand’s identity to the customer experience.',
    processTag: '06 / THE APPROACH', processTitle: 'Discover. Design. Build. Grow.',
    processIntro: 'A clear process keeps the work connected to the outcome.',
    whyTag: '07 / WHY WORK TOGETHER', whyTitle: 'Clear thinking. Careful execution.',
    whyText: 'You get a hands-on partner who can connect the business goal, the customer experience and the technology behind it.',
    whyPoints: ['One point of contact from idea to launch', 'A practical mix of design and engineering', 'Transparent scope and communication', 'Built to be maintained and improved'],
    faqTag: '08 / GOOD TO KNOW', faqTitle: 'A few useful answers.',
    faqs: [
      ['What kind of projects do you take on?', 'Websites, redesigns, e-commerce stores, AI assistants, workflow automation and digital product experiences.'],
      ['Can you work with an existing website?', 'Yes. I can review the current experience, identify the highest-impact issues and plan a focused redesign or improvement.'],
      ['Do you work with businesses outside Egypt?', 'Yes. I’m based in Cairo and work remotely with clients and teams worldwide.'],
      ['How do we get started?', 'Send a short description of the project through the contact form or WhatsApp. I’ll reply with the next useful step.'],
    ],
    contactTag: '09 / YOUR MOVE', contactTitle: 'Have a good challenge?',
    contactText: 'Tell me what you’re building, fixing or imagining. Let’s turn it into a clear next step.',
    footer: 'BUILT WITH INTENTION · CAIRO, EGYPT',
    categories: ['Software engineering', 'AI & data', 'AI sales automation', 'UI/UX & 3D', 'Marketing & commerce'],
    serviceDetails: [
      ['Custom websites, web apps, landing pages, Shopify stores, WordPress builds, UX/UI, integrations and technical care.', 'A digital experience that is slow, unclear, hard to update or disconnected from the way the business works.', 'A responsive, accessible website or store with clear structure, deployment and a maintainable foundation.', 'The website becomes the centre of the journey: it hosts the content, captures demand and connects to analytics and automation.', 'We Wave Agency — a real website and portfolio build.'],
      ['AI assistants, customer support, lead qualification, document intelligence and connected workflows.', 'Customers wait for answers, teams repeat routine tasks or useful information is difficult to retrieve.', 'A practical AI assistant or workflow with clear boundaries, useful knowledge and a human handoff.', 'AI supports the website, CRM and messaging channels instead of becoming another isolated tool.', 'AI Sales Lab — explore the existing AI-focused experience.'],
      ['Lead capture, qualification, product guidance, booking, follow-up and WhatsApp or CRM integrations.', 'Leads arrive without a consistent response, useful context or a clear next step.', 'A guided lead journey that collects intent, answers common questions and routes conversations to a person when needed.', 'Connects paid campaigns and website forms to follow-up so opportunities are not left in separate inboxes.', 'AI Sales Lab — explore the existing lead-assistant experience.'],
      ['Premium interfaces, product experiences, responsive design systems, Three.js and interactive commerce.', 'A product or brand is difficult to understand, navigate or remember online.', 'A considered interface system with purposeful interactions, accessible controls and responsive behavior.', 'The visual system carries through the website, product pages, campaign landing pages and content.', 'SWAY Maverick — a visual-first fashion commerce experience.'],
      ['Content strategy, social media management, product photography, short-form video, Meta and Google ads, analytics and conversion review.', 'A gap between the quality of the offer and how it is presented, discovered and followed up online.', 'A joined-up growth plan for content, creative, campaigns, customer journey and performance review.', 'Marketing brings the right audience to the digital experience; the website and automation help convert and retain interest.', 'LARO Cosmetics — a product-led commerce experience.'],
    ],
    assistant: 'Ask Ahmed AI',
    languages: 'العربية',
  },
  ar: {
    nav: ['الرئيسية', 'عنّي', 'الخدمات', 'أعمال مختارة', 'المنهجية', 'تواصل'],
    available: 'متاح لمشاريع مختارة',
    location: 'القاهرة، مصر · أعمل مع عملاء حول العالم',
    eyebrow: 'منتجات رقمية · ذكاء اصطناعي · تقنية إبداعية',
    headlineA: 'مواقع تصنع',
    headlineB: 'فرقاً في الأعمال',
    intro: 'أنا أحمد محي الدين — متخصص في حلول تقنية المعلومات والحلول الرقمية، أطور مواقع ومنتجات ذكية وتجارب رقمية تساعد الشركات على النمو.',
    explore: 'استكشف أعمالي', contact: 'ابدأ مشروعك',
    scroll: 'مرر لاستكشاف الموقع',
    proof: 'استراتيجية · تصميم · برمجة · نمو',
    aboutTag: '01 / الفكرة',
    aboutTitle: 'تقنية تنطلق من فهم احتياجات العمل.',
    aboutLead: 'العمل الرقمي الناجح يبدأ بفهم ما الذي نريد تحسينه.',
    aboutText: 'أجمع بين هندسة البرمجيات والذكاء الاصطناعي والتجارة الإلكترونية وتجربة المستخدم لحل تحديات عملية. من أول نقاش وحتى الإطلاق والتطوير، لكل قرار هدف واضح ولكل تفاعل قيمة.',
    principles: ['الاستراتيجية قبل التصميم', 'تجربة تتمحور حول الناس', 'الأداء من البداية', 'قابل للتطوير المستمر'],
    serviceTag: '02 / الخدمات', serviceTitle: 'مهارات مترابطة تدعم نمو أعمالك.',
    serviceIntro: 'اختر خدمة لمعرفة المشكلة التي تعالجها وما الذي يمكن أن يتضمنه المشروع.',
    solve: 'الفرصة', receive: 'ما الذي ستحصل عليه', connectLabel: 'كيف ترتبط بباقي الخدمات', projectLabel: 'تجربة ذات صلة', inquire: 'ناقش هذه الخدمة',
    workTag: '03 / أعمال مختارة', workTitle: 'مشاريع حقيقية لأعمال حقيقية.',
    workIntro: 'مجموعة من المواقع وتجارب التجارة الإلكترونية والمنتجات الرقمية. يمكنك زيارة المشاريع الفعلية.',
    all: 'كل الأعمال', web: 'مواقع', ecommerce: 'تجارة إلكترونية', shopify: 'Shopify', uiux: 'تجربة المستخدم', growth: 'النمو',
    viewProject: 'زيارة المشروع', caseStudy: 'تفاصيل المشروع',
    aiTag: '04 / الذكاء الاصطناعي', aiTitle: 'ذكاء اصطناعي له قيمة حقيقية.',
    aiIntro: 'أنظمة الذكاء الاصطناعي العملية تقلل التعقيد وتدعم الفرق وتحسن جودة العمل، وليست مجرد لوحة تحكم إضافية.',
    creativeTag: '05 / الإنتاج الإبداعي', creativeTitle: 'هوية بصرية تليق بجودة عملك.',
    creativeText: 'توجيه تصوير المنتجات والمحتوى المرئي والسرد الرقمي لربط هوية العلامة التجارية بتجربة العميل.',
    processTag: '06 / منهجية العمل', processTitle: 'اكتشف. صمم. ابنِ. طوّر.',
    processIntro: 'منهجية واضحة تربط كل خطوة بالنتيجة المطلوبة.',
    whyTag: '07 / لماذا العمل معاً؟', whyTitle: 'تفكير واضح وتنفيذ متقن.',
    whyText: 'ستعمل مع شريك تقني يربط هدف العمل وتجربة العميل والتقنية المستخدمة لتحقيقهما.',
    whyPoints: ['نقطة تواصل واحدة من الفكرة للإطلاق', 'مزيج عملي من التصميم والهندسة', 'نطاق عمل وتواصل واضحان', 'حلول قابلة للصيانة والتطوير'],
    faqTag: '08 / أسئلة شائعة', faqTitle: 'إجابات سريعة على أسئلة مهمة.',
    faqs: [
      ['ما أنواع المشاريع التي تعمل عليها؟', 'المواقع وإعادة التصميم والمتاجر الإلكترونية ومساعدو الذكاء الاصطناعي وأتمتة العمليات والمنتجات الرقمية.'],
      ['هل يمكنك العمل على موقع موجود بالفعل؟', 'نعم، يمكنني مراجعة التجربة الحالية وتحديد أهم نقاط التحسين ووضع خطة تطوير أو إعادة تصميم.'],
      ['هل تعمل مع شركات خارج مصر؟', 'نعم، مقرّي في القاهرة وأعمل عن بُعد مع عملاء وفرق حول العالم.'],
      ['كيف نبدأ؟', 'أرسل وصفاً مختصراً للمشروع عبر نموذج التواصل أو واتساب وسأرد عليك بالخطوة التالية المناسبة.'],
    ],
    contactTag: '09 / الخطوة التالية', contactTitle: 'لديك تحدٍ يستحق الحل؟',
    contactText: 'أخبرني بما تريد بناءه أو تطويره أو تحسينه، ولنحوّل الفكرة إلى خطوة عملية واضحة.',
    footer: 'صُنع باهتمام · القاهرة، مصر',
    categories: ['هندسة البرمجيات', 'الذكاء الاصطناعي والبيانات', 'أتمتة المبيعات', 'تجربة المستخدم و3D', 'التسويق والتجارة'],
    serviceDetails: [
      ['مواقع مخصصة وتطبيقات ويب وصفحات هبوط ومتاجر Shopify وWordPress وتجربة مستخدم وتكاملات وصيانة تقنية.', 'تجربة رقمية بطيئة أو غير واضحة أو صعبة التحديث أو منفصلة عن طريقة عمل النشاط.', 'موقع أو متجر متجاوب وسهل الوصول ببنية واضحة وتجهيز للنشر والصيانة.', 'يصبح الموقع مركز الرحلة: يعرض المحتوى ويستقبل الطلبات ويرتبط بالتحليلات والأتمتة.', 'We Wave Agency — مشروع موقع ومعرض أعمال فعلي.'],
      ['مساعدو ذكاء اصطناعي ودعم العملاء وتأهيل العملاء المحتملين وتحليل المستندات وسير العمل المترابط.', 'تأخر الردود أو تكرار المهام أو صعوبة الوصول إلى المعلومات المفيدة.', 'مساعد أو سير عمل عملي بحدود واضحة ومعرفة مفيدة وإمكانية التحويل إلى موظف.', 'يرتبط الذكاء الاصطناعي بالموقع ونظام العملاء وقنوات التواصل بدلاً من أن يكون أداة منفصلة.', 'AI Sales Lab — استكشف تجربة الذكاء الاصطناعي الحالية.'],
      ['استقبال العملاء المحتملين وتأهيلهم وإرشادهم وحجز المواعيد والمتابعة والتكامل مع واتساب أو CRM.', 'وصول العملاء المحتملين دون رد منظم أو سياق واضح أو خطوة تالية مناسبة.', 'رحلة منظمة تجمع احتياج العميل وتجيب عن الأسئلة الشائعة وتحول المحادثة إلى شخص عند الحاجة.', 'يربط الحملات ونماذج الموقع بالمتابعة حتى لا تضيع الفرص بين قنوات منفصلة.', 'AI Sales Lab — استكشف تجربة المساعد الحالية.'],
      ['واجهات مميزة وتجارب منتجات وتصميم متجاوب وThree.js وتجارب تجارة تفاعلية.', 'صعوبة فهم المنتج أو التنقل في الموقع أو تذكر العلامة التجارية.', 'نظام واجهات مدروس بتفاعلات هادفة وعناصر سهلة الوصول وتجربة متجاوبة.', 'يمتد النظام البصري إلى الموقع وصفحات المنتجات وصفحات الحملات والمحتوى.', 'SWAY Maverick — تجربة تجارة إلكترونية ذات طابع بصري.'],
      ['استراتيجية المحتوى وإدارة السوشيال ميديا وتصوير المنتجات والفيديو القصير وإعلانات Meta وGoogle والتحليلات وتحسين التحويل.', 'فجوة بين جودة العرض وطريقة تقديمه واكتشافه ومتابعة المهتمين به عبر الإنترنت.', 'خطة نمو مترابطة للمحتوى والإنتاج الإبداعي والحملات ورحلة العميل ومراجعة الأداء.', 'يجذب التسويق الجمهور المناسب، ثم تساعد تجربة الموقع والأتمتة على تحويل الاهتمام ومتابعته.', 'LARO Cosmetics — تجربة تجارة إلكترونية تركز على المنتج.'],
    ],
    assistant: 'اسأل مساعد أحمد',
    languages: 'English',
  },
} as const;

const serviceReferences = [
  { label: 'We Wave Agency', href: '/work/we-wave-agency' },
  { label: 'AI Sales Lab', href: '/expertise' },
  { label: 'AI Sales Lab', href: '/expertise' },
  { label: 'SWAY Maverick', href: '/work/sway-maverick' },
  { label: 'LARO Cosmetics', href: '/work/laro-cosmetics' },
];

const categoryLabels: Record<Category, { en: string; ar: string }> = {
  all: { en: 'All work', ar: 'كل الأعمال' },
  web: { en: 'Web', ar: 'مواقع' },
  ecommerce: { en: 'E-commerce', ar: 'تجارة إلكترونية' },
  shopify: { en: 'Shopify', ar: 'Shopify' },
  uiux: { en: 'UI/UX', ar: 'تجربة المستخدم' },
  growth: { en: 'Growth', ar: 'النمو' },
};

function matchesCategory(categories: readonly string[], filter: Category) {
  if (filter === 'all') return true;
  if (filter === 'ecommerce') return categories.includes('ecommerce') || categories.includes('shopify');
  return categories.includes(filter);
}

export default function RedesignSite() {
  const locale = useLocale();
  const ar = locale === 'ar';
  const t = copy[ar ? 'ar' : 'en'];
  const switchLanguage = () => {
    const next = ar ? 'en' : 'ar';
    window.localStorage.setItem('ahmed-language', next);
    document.cookie = `ahmed-language=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
    document.documentElement.lang = next;
    document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
    window.dispatchEvent(new CustomEvent('portfolio-language-change', { detail: next }));
  };
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [activeService, setActiveService] = useState(0);
  const [query, setQuery] = useState('');
  const [activeNav, setActiveNav] = useState('cinematic-hero');

  useEffect(() => {
    const ids = ['cinematic-hero', 'about', 'services', 'work', 'process', 'contact'];
    const elements = ids.map((id) => document.getElementById(id)).filter((element): element is HTMLElement => Boolean(element));
    const observer = new IntersectionObserver((entries) => {
      const current = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (current) setActiveNav(current.target.id);
    }, { rootMargin: '-30% 0px -58% 0px', threshold: [0, .2, .45, .7] });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  const visibleProjects = useMemo(() => projects.filter((project) =>
    matchesCategory(project.category, activeCategory) &&
    (!query.trim() || `${project.name} ${project.description} ${project.tag}`.toLowerCase().includes(query.toLowerCase())),
  ), [activeCategory, query]);

  const navIds = ['cinematic-hero', 'about', 'services', 'work', 'process', 'contact'];
  const icons = [Code2, Bot, Workflow, Layers3, Palette];

  return (
    <main id="top" dir={ar ? 'rtl' : 'ltr'} className="min-h-screen overflow-x-clip bg-[#f4f1e9] text-[#171a19] selection:bg-[#c6d9a4] selection:text-[#171a19]">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-white focus:px-4 focus:py-3">{ar ? 'تخطي إلى المحتوى' : 'Skip to content'}</a>
      <aside className="fixed inset-y-0 start-0 z-50 hidden w-[88px] flex-col items-center justify-between border-e border-black/10 bg-[#f4f1e9]/90 py-7 backdrop-blur-xl lg:flex">
        <a href="#top" className="grid h-11 w-11 place-items-center rounded-full bg-[#171a19] text-sm font-semibold tracking-tight text-white" aria-label="Ahmed Mohy">AM</a>
        <nav aria-label="Main navigation" className="flex flex-col items-center gap-7">
          {navIds.map((id, i) => <a key={id} href={`#${id}`} title={t.nav[i]} aria-current={activeNav === id ? 'location' : undefined} className={`group relative grid h-10 w-10 place-items-center rounded-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b9b70] ${activeNav === id ? 'bg-[#171a19] text-white' : 'text-[#777970] hover:bg-[#171a19] hover:text-white'}`}><span className="text-[10px] font-semibold tracking-widest">0{i + 1}</span><span className="pointer-events-none absolute start-12 whitespace-nowrap rounded-full bg-[#171a19] px-3 py-2 text-xs text-white opacity-0 shadow-lg transition group-hover:opacity-100">{t.nav[i]}</span></a>)}
        </nav>
        <button onClick={switchLanguage} className="rounded-full border border-black/15 px-3 py-2 text-[10px] font-semibold tracking-wide hover:bg-white" aria-label="Switch language">{ar ? 'EN' : 'عربي'}</button>
      </aside>

      <header className="fixed inset-x-0 top-0 z-40 border-b border-black/5 bg-[#f4f1e9]/85 backdrop-blur-xl lg:start-[88px]">
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#top" className="text-sm font-semibold tracking-[-.04em]">AHMED MOHY<span className="ms-1 text-[#84966b]">✳</span></a>
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 text-[10px] font-medium uppercase tracking-[.16em] text-[#74766f] sm:inline-flex"><i className="h-1.5 w-1.5 rounded-full bg-[#7b9463]" />{t.available}</span>
            <a href="#contact" className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#171a19] px-4 text-xs font-medium text-white transition hover:bg-[#465044]">{t.contact}<ArrowUpRight size={14} /></a>
            <button onClick={switchLanguage} className="rounded-full border border-black/15 px-3 py-2 text-[10px] font-semibold lg:hidden">{ar ? 'EN' : 'عربي'}</button>
          </div>
        </div>
      </header>

      <div id="main-content" className="lg:ps-[88px]">
        <CinematicLaptop locale={locale} />

        <section id="about" className="bg-[#f4f1e9] py-24 sm:py-32">
          <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-24 lg:px-12">
            <div><p className="mb-7 text-[10px] font-semibold uppercase tracking-[.2em] text-[#828579]">{t.aboutTag}</p><h2 className="max-w-md text-5xl font-semibold leading-[1.02] tracking-[-.065em] sm:text-6xl">{t.aboutTitle}</h2></div>
            <div><p className="max-w-2xl text-2xl leading-snug tracking-[-.035em] text-[#3e453f] sm:text-3xl">{t.aboutLead}</p><p className="mt-6 max-w-2xl text-sm leading-8 text-[#777970]">{t.aboutText}</p><div className="mt-12 grid gap-0 border-t border-black/10 sm:grid-cols-2">{t.principles.map((item, i) => <div key={item} className="flex items-center gap-4 border-b border-black/10 py-5"><span className="text-[10px] text-[#8b9b70]">0{i + 1}</span><strong className="text-sm font-medium">{item}</strong></div>)}</div></div>
          </div>
        </section>

        <section id="services" className="bg-[#e7e4da] py-24 sm:py-32">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
            <p className="mb-7 text-[10px] font-semibold uppercase tracking-[.2em] text-[#828579]">{t.serviceTag}</p>
            <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr]"><div><h2 className="max-w-xl text-5xl font-semibold leading-[1.02] tracking-[-.065em] sm:text-6xl">{t.serviceTitle}</h2><p className="mt-6 max-w-md text-sm leading-7 text-[#777970]">{t.serviceIntro}</p><div className="mt-10 flex flex-col border-t border-black/10">{services.slice(0, 5).map((service, i) => { const Icon = icons[i]; return <button key={service.id} onClick={() => setActiveService(i)} className={`group flex items-center gap-4 border-b border-black/10 py-5 text-start transition ${activeService === i ? 'text-[#171a19]' : 'text-[#85877e] hover:text-[#171a19]'}`} aria-pressed={activeService === i}><span className="text-[10px]">{service.number}</span><Icon size={18} strokeWidth={1.5} /><span className="flex-1 text-sm font-medium">{ar ? t.categories[i] : service.title}</span><ArrowUpRight size={16} className={activeService === i ? 'text-[#82956c]' : 'opacity-40'} /></button>; })}</div></div>
              <article className="flex min-h-[470px] flex-col justify-between rounded-[2rem] bg-[#171a19] p-7 text-white sm:p-10"><div><div className="flex items-center justify-between text-[10px] uppercase tracking-[.18em] text-white/40"><span>{services[activeService].number} / 05</span><span>AHMED MOHY ✳</span></div><h3 className="mt-14 max-w-lg text-4xl font-semibold leading-tight tracking-[-.055em] sm:text-5xl">{ar ? t.categories[activeService] : services[activeService].title}</h3><p className="mt-5 max-w-xl text-sm leading-7 text-white/60">{t.serviceDetails[activeService][0]}</p><div className="mt-10 grid gap-7 border-t border-white/10 pt-7 sm:grid-cols-2"><div><span className="text-[9px] uppercase tracking-[.18em] text-[#c4d39e]">{t.solve}</span><p className="mt-3 text-sm leading-6 text-white/65">{t.serviceDetails[activeService][1]}</p></div><div><span className="text-[9px] uppercase tracking-[.18em] text-[#c4d39e]">{t.receive}</span><p className="mt-3 text-sm leading-6 text-white/65">{t.serviceDetails[activeService][2]}</p></div></div><div className="mt-7 grid gap-6 border-t border-white/10 pt-6 sm:grid-cols-2"><div><span className="text-[9px] uppercase tracking-[.18em] text-[#56e5ff]">{t.connectLabel}</span><p className="mt-3 text-xs leading-6 text-white/60">{t.serviceDetails[activeService][3]}</p></div><div><span className="text-[9px] uppercase tracking-[.18em] text-[#56e5ff]">{t.projectLabel}</span><a href={serviceReferences[activeService].href} className="mt-3 inline-flex items-center gap-2 text-sm text-white hover:text-[#56e5ff]">{serviceReferences[activeService].label}<ArrowUpRight size={14} /></a><p className="mt-2 text-xs leading-6 text-white/55">{t.serviceDetails[activeService][4]}</p></div></div></div><div className="mt-8 flex flex-wrap gap-3"><a href="#contact" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#56e5ff] px-5 text-xs font-semibold text-[#0b0d12] transition hover:bg-white">{t.inquire}<ArrowUpRight size={15} /></a><a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/20 px-5 text-xs font-semibold text-white transition hover:bg-white/10">WhatsApp<ArrowUpRight size={15} /></a></div></article>
            </div>
          </div>
        </section>

        <section className="bg-[#0b0d12] px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-12" aria-labelledby="ecosystem-title">
          <div className="mx-auto max-w-[1240px]">
            <p className="mb-6 text-[10px] font-semibold uppercase tracking-[.2em] text-[#56e5ff]">{ar ? 'منظومة مترابطة · 01—07' : 'ONE CONNECTED SYSTEM · 01—07'}</p>
            <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
              <h2 id="ecosystem-title" className="max-w-xl text-4xl font-semibold leading-[1.02] tracking-[-.06em] sm:text-6xl">{ar ? 'كل ما يحتاجه عملك. شريك رقمي واحد.' : 'Everything Your Business Needs. One Digital Partner.'}</h2>
              <p className="max-w-xl text-sm leading-7 text-white/55">{ar ? 'الخدمات تعمل معاً كرحلة واحدة: من تقديم المنتج بصرياً إلى جذب العملاء ومساعدتهم على اتخاذ القرار وتحسين التحويل.' : 'The services work as one journey: present the product clearly, attract the right people, help them decide, and improve the path to conversion.'}</p>
            </div>
            <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {(ar ? ['الموقع الإلكتروني','تصوير المنتجات','صناعة المحتوى','إدارة السوشيال ميديا','الإعلانات المدفوعة','مساعد المبيعات بالذكاء الاصطناعي','تحسين التحويل'] : ['Website','Product Photography','Content Creation','Social Media','Media Buying','AI Sales Assistant','Conversion Optimization']).map((step, index) => <div key={step} className="group relative flex min-h-[116px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[.035] p-5 transition hover:border-[#56e5ff]/50 hover:bg-white/[.07]">
                <span className="text-[10px] text-[#56e5ff]">0{index + 1}</span><strong className="text-sm font-medium">{step}</strong><span className="absolute bottom-5 end-5 text-lg text-white/20 transition group-hover:text-[#56e5ff]">{index === 6 ? '↗' : '→'}</span>
              </div>)}
            </div>
            <p className="mt-7 text-[10px] uppercase tracking-[.16em] text-white/35">{ar ? 'استراتيجية ← تجربة ← محتوى ← جذب ← متابعة ← تحسين' : 'STRATEGY  →  EXPERIENCE  →  CONTENT  →  ACQUISITION  →  FOLLOW-UP  →  OPTIMIZATION'}</p>
          </div>
        </section>

        <section id="work" className="bg-[#f4f1e9] py-24 sm:py-32">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
            <p className="mb-7 text-[10px] font-semibold uppercase tracking-[.2em] text-[#828579]">{t.workTag}</p>
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"><div><h2 className="text-5xl font-semibold tracking-[-.065em] sm:text-6xl">{t.workTitle}</h2><p className="mt-5 max-w-xl text-sm leading-7 text-[#777970]">{t.workIntro}</p></div><label className="flex min-h-11 items-center gap-2 rounded-full border border-black/15 px-4"><Search size={15} className="text-[#898b82]" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={ar ? 'ابحث في المشاريع' : 'Search projects'} className="w-40 bg-transparent text-xs outline-none placeholder:text-[#96988f]" /></label></div>
            <div className="mt-9 flex flex-wrap gap-2">{(Object.keys(categoryLabels) as Category[]).map((category) => <button key={category} onClick={() => setActiveCategory(category)} aria-pressed={activeCategory === category} className={`rounded-full border px-4 py-2.5 text-[11px] transition ${activeCategory === category ? 'border-[#171a19] bg-[#171a19] text-white' : 'border-black/15 text-[#777970] hover:border-black/40'}`}>{ar ? categoryLabels[category].ar : categoryLabels[category].en}</button>)}</div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{visibleProjects.map((project, index) => <article key={project.slug} className="group overflow-hidden rounded-[1.5rem] border border-black/8 bg-white/60 transition hover:-translate-y-1 hover:bg-white hover:shadow-[0_24px_60px_rgba(25,30,25,.08)]"><a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="block"><div className="relative aspect-[4/3] overflow-hidden bg-[#e3e0d6]"><Image src={project.previewImage} alt={project.imageAlt} fill sizes="(max-width: 768px) 100vw, 33vw" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" /><span className="absolute start-4 top-4 rounded-full border border-white/50 bg-[#f4f1e9]/90 px-3 py-1.5 text-[9px] font-medium text-[#353a34]">{project.tag}</span><span className="absolute bottom-4 end-4 grid h-10 w-10 place-items-center rounded-full bg-[#171a19] text-white transition group-hover:bg-[#c4d39e] group-hover:text-[#171a19]"><ArrowUpRight size={17} /></span></div><div className="p-5"><div className="flex items-start justify-between gap-3"><h3 className="text-lg font-semibold tracking-[-.035em]">{project.name}</h3><span className="text-[9px] text-[#96988f]">0{index + 1}</span></div><p className="mt-3 line-clamp-3 text-xs leading-6 text-[#777970]">{project.description}</p><div className="mt-5 flex flex-wrap gap-1.5">{project.technologies.slice(0, 3).map((technology) => <span key={technology} className="rounded-full bg-[#e9e7df] px-2.5 py-1 text-[9px] text-[#65695f]">{technology}</span>)}</div><span className="mt-6 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.12em]">{t.viewProject}<ArrowUpRight size={13} /></span></div></a><a href={'/work/' + project.slug} className="mx-5 mb-5 inline-flex min-h-10 items-center gap-2 text-[10px] font-semibold uppercase tracking-[.12em] text-[#555b50] hover:text-[#171a19]">{t.caseStudy}<ArrowUpRight size={13} /></a></article>)}</div>
            {visibleProjects.length === 0 && <p className="py-16 text-center text-sm text-[#777970]">{ar ? 'لا توجد نتائج مطابقة.' : 'No matching projects found.'}</p>}
          </div>
        </section>

        <section className="bg-[#171a19] py-24 text-white sm:py-32">
          <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:px-12"><div><p className="mb-7 text-[10px] font-semibold uppercase tracking-[.2em] text-white/40">{t.aiTag}</p><h2 className="max-w-md text-5xl font-semibold leading-[1.02] tracking-[-.065em] sm:text-6xl">{t.aiTitle}</h2><p className="mt-6 max-w-md text-sm leading-7 text-white/55">{t.aiIntro}</p><div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-2 text-[9px] uppercase tracking-[.16em] text-[#c4d39e]"><Sparkles size={13} /> HUMAN-LED · AI-POWERED</div></div><div className="divide-y divide-white/10 border-y border-white/10">{aiProjects.slice(0, 6).map((item, i) => <article key={item.name} className="flex items-center gap-5 py-6"><span className="text-[10px] text-[#c4d39e]">0{i + 1}</span><div className="flex-1"><h3 className="text-lg font-medium">{item.name}</h3><p className="mt-1 text-xs text-white/45">{item.sub}</p></div><ArrowUpRight size={17} className="text-white/45" /></article>)}</div></div>
        </section>

        <section className="bg-[#e7e4da] py-24 sm:py-32" aria-labelledby="growth-title">
          <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[.85fr_1.15fr] lg:px-12">
            <div><p className="mb-7 text-[10px] font-semibold uppercase tracking-[.2em] text-[#828579]">{ar ? 'التسويق والنمو' : 'MARKETING & GROWTH'}</p><h2 id="growth-title" className="max-w-lg text-5xl font-semibold leading-[1.02] tracking-[-.065em] sm:text-6xl">{ar ? 'اجذب العملاء المناسبين. ثم حسّن كل خطوة.' : 'Reach the right people. Improve every next step.'}</h2><p className="mt-6 max-w-lg text-sm leading-7 text-[#777970]">{ar ? 'من تخطيط المحتوى وإدارة صفحات التواصل إلى إعلانات Meta وGoogle وتحليل الأداء وتحسين التحويل — ترتبط القرارات التسويقية بتجربة الموقع والمتجر.' : 'From content planning and social channel management to Meta and Google campaigns, performance analysis and conversion optimization — marketing decisions stay connected to the website and store experience.'}</p></div>
            <div className="grid gap-0 border-y border-black/10 sm:grid-cols-2">{(ar ? [['إدارة السوشيال ميديا','استراتيجية، تقويم محتوى، نشر، تفاعل وتقارير.'],['الإعلانات المدفوعة','إدارة حملات Meta وGoogle واستهداف الجمهور.'],['الإنتاج الإبداعي','تصوير منتجات، فيديوهات قصيرة وتصميم إعلانات.'],['تحسين الأداء','تحليل رحلة العميل والصفحات ونقاط التحويل.']] : [['Social Media Management','Strategy, content calendars, publishing, community and reporting.'],['Media Buying','Meta and Google campaign management and audience targeting.'],['Creative Production','Product photography, short-form video and ad creatives.'],['Performance Optimization','Review the customer journey, landing pages and conversion points.']]).map(([title, description], index) => <article key={title} className="border-b border-black/10 py-7 sm:px-6 sm:odd:border-e sm:even:border-e-0"><span className="text-[10px] text-[#7c9064]">0{index + 1}</span><h3 className="mt-4 text-lg font-semibold">{title}</h3><p className="mt-3 text-xs leading-6 text-[#777970]">{description}</p></article>)}</div>
          </div>
        </section>

        <section className="bg-[#e7e4da] py-24 sm:py-32"><div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-12"><div><p className="mb-7 text-[10px] font-semibold uppercase tracking-[.2em] text-[#828579]">{t.creativeTag}</p><h2 className="max-w-lg text-5xl font-semibold leading-[1.02] tracking-[-.065em] sm:text-6xl">{t.creativeTitle}</h2><p className="mt-6 max-w-lg text-sm leading-7 text-[#777970]">{t.creativeText}</p></div><div className="grid grid-cols-2 gap-3"><div className="flex aspect-[4/5] flex-col justify-between rounded-[1.5rem] bg-[#c9c5b8] p-5"><Palette size={21} /><span className="text-xs font-medium">ART DIRECTION</span></div><div className="mt-10 flex aspect-[4/5] flex-col justify-between rounded-[1.5rem] bg-[#b8c1a6] p-5"><Globe2 size={21} /><span className="text-xs font-medium">DIGITAL STORYTELLING</span></div></div></div></section>

        <section id="process" className="bg-[#f4f1e9] py-24 sm:py-32"><div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12"><p className="mb-7 text-[10px] font-semibold uppercase tracking-[.2em] text-[#828579]">{t.processTag}</p><div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"><h2 className="max-w-xl text-5xl font-semibold leading-[1.02] tracking-[-.065em] sm:text-6xl">{t.processTitle}</h2><p className="max-w-sm text-sm leading-7 text-[#777970]">{t.processIntro}</p></div><div className="mt-16 grid gap-8 border-t border-black/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">{process.map((item, i) => <article key={item.step}><span className="text-[10px] text-[#8b9b70]">0{i + 1}</span><div className="my-8 h-px w-full bg-black/15"><i className="block h-px w-10 bg-[#8b9b70]" /></div><h3 className="text-2xl font-semibold tracking-[-.04em]">{ar ? ['اكتشف','صمّم','ابنِ','طوّر'][i] : item.title}</h3><p className="mt-3 text-xs leading-6 text-[#777970]">{ar ? ['فهم العلامة التجارية والمنتج والتحدي قبل بدء التصميم.','تخطيط تجربة المستخدم والبنية والاتجاه البصري.','بناء المنتج على أساس سريع وسهل الوصول والصيانة.','التحسين والتطوير بعد الإطلاق لتحقيق نتائج أفضل.'][i] : item.text}</p></article>)}</div></div></section>

        <section className="bg-[#171a19] py-24 text-white sm:py-32"><div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:px-12"><div><p className="mb-7 text-[10px] font-semibold uppercase tracking-[.2em] text-white/40">{t.whyTag}</p><h2 className="max-w-md text-5xl font-semibold leading-[1.02] tracking-[-.065em] sm:text-6xl">{t.whyTitle}</h2><p className="mt-6 max-w-md text-sm leading-7 text-white/55">{t.whyText}</p></div><div className="flex flex-col border-t border-white/10">{t.whyPoints.map((item, i) => <div key={item} className="flex items-center gap-4 border-b border-white/10 py-6"><Check size={16} className="text-[#c4d39e]" /><span className="flex-1 text-sm">{item}</span><span className="text-[10px] text-white/35">0{i + 1}</span></div>)}</div></div></section>

        <section className="bg-[#e7e4da] py-24 sm:py-32"><div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:px-12"><div><p className="mb-7 text-[10px] font-semibold uppercase tracking-[.2em] text-[#828579]">{t.faqTag}</p><h2 className="max-w-md text-5xl font-semibold leading-[1.02] tracking-[-.065em] sm:text-6xl">{t.faqTitle}</h2></div><div className="divide-y divide-black/10 border-y border-black/10">{t.faqs.map(([question, answer]) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium">{question}<ChevronDown size={17} className="shrink-0 transition group-open:rotate-180" /></summary><p className="max-w-2xl pt-4 text-xs leading-7 text-[#777970]">{answer}</p></details>)}</div></div></section>

        <section id="contact" className="bg-[#171a19] py-24 text-white sm:py-32"><div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_.9fr] lg:items-end lg:px-12"><div><p className="mb-7 text-[10px] font-semibold uppercase tracking-[.2em] text-white/40">{t.contactTag}</p><h2 className="max-w-2xl text-5xl font-semibold leading-[.98] tracking-[-.07em] sm:text-7xl">{t.contactTitle}</h2><p className="mt-7 max-w-lg text-sm leading-7 text-white/60">{t.contactText}</p><a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm text-[#c4d39e] hover:text-white"><MessageCircle size={16} /> WhatsApp <ArrowUpRight size={15} /></a></div><div className="rounded-[1.5rem] bg-[#f4f1e9] p-6 text-[#171a19] sm:p-8"><ContactForm defaultService={t.categories[activeService]} serviceOptions={t.categories} serviceLabel={ar ? 'الخدمة المطلوبة' : 'Service of interest'} /></div></div></section>

        <footer className="bg-[#111412] py-8 text-white"><div className="mx-auto flex max-w-[1240px] flex-col gap-4 px-5 text-[9px] uppercase tracking-[.16em] text-white/40 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12"><a href="#top" className="text-base font-semibold tracking-[-.04em] text-white">AHMED MOHY ✳</a><span>© {new Date().getFullYear()} {site.shortName}. ALL RIGHTS RESERVED.</span><span>{t.footer}</span></div></footer>
      </div>

      <nav aria-label="Mobile navigation" className="fixed inset-x-3 bottom-[calc(.75rem+env(safe-area-inset-bottom))] z-[60] flex justify-center lg:hidden"><div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-white/15 bg-[#171a19]/95 p-1.5 text-white shadow-2xl backdrop-blur-xl">{navIds.map((id, i) => <a key={id} href={`#${id}`} aria-current={activeNav === id ? 'location' : undefined} className={`shrink-0 rounded-full px-3 py-2.5 text-[10px] transition ${activeNav === id ? 'bg-white text-[#171a19]' : 'text-white/75 hover:bg-white/15 hover:text-white'}`}>{t.nav[i]}</a>)}</div></nav>
      <PortfolioChatbot />
    </main>
  );
}
