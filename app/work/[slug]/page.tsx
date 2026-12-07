import Image from 'next/image';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cookies } from 'next/headers';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects } from '@/data/projects';
import { site } from '@/lib/site';
import { BilingualSite } from '@/components/bilingual-site';
import { LanguageSwitcher } from '@/components/language-switcher';
import { translateProjectContent } from '@/locales/project-content';

export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const locale = (await cookies()).get('ahmed-language')?.value === 'ar' ? 'ar' : 'en';
  const title = locale === 'ar' ? p.name + ' | دراسة حالة' : p.name + ' Case Study';
  const description = locale === 'ar' ? translateProjectContent(p.description) : p.description;
  const canonical = site.url + '/work/' + p.slug;
  return {
    title,
    description,
    alternates: { canonical, languages: { en: canonical + '?lang=en', ar: canonical + '?lang=ar', 'x-default': canonical } },
    openGraph: { title, description, type: 'article', images: [{ url: p.image, alt: p.imageAlt }] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const i = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(i + 1) % projects.length];
  const jsonLd = { '@context': 'https://schema.org', '@type': 'CreativeWork', name: p.name, description: p.description, url: site.url + '/work/' + p.slug, sameAs: p.url, creator: { '@type': 'Person', name: site.name, url: site.url }, image: p.image, keywords: p.technologies.join(', ') };

  return <main className="grain min-h-screen"><BilingualSite /><LanguageSwitcher /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /><header className="site-nav sticky top-0 z-40"><div className="container flex h-[76px] items-center justify-between"><a href="/" className="display text-base" aria-label="Ahmed Mohyeldin home">AHMED MOHYELDIN<span className="text-[var(--bronze)]">.</span></a><a href="/work" className="text-sm text-[var(--ink-soft)] hover:text-[var(--fg)]">All work</a></div></header><section className="container py-20 md:py-32"><a href="/work" className="back-link"><ArrowLeft size={14} /> Back to work</a><div className="label mt-10">Case study · {p.tag}</div><h1 className="display mt-6 max-w-6xl text-[clamp(3.6rem,10vw,10rem)] leading-[.8]">{p.name}</h1><p className="mt-10 max-w-3xl text-xl leading-relaxed text-[var(--ink-soft)]">{p.description}</p><div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-[var(--muted)]"><span>Role · {p.role}</span><span>Category · {p.category.join(' · ')}</span></div><a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-10">Visit live project <ArrowUpRight size={15} /></a><div className="project-hero-image mt-16"><Image src={p.image} alt={p.imageAlt} fill priority sizes="(max-width: 768px) 100vw, 1280px" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" /></div></section><section className="border-y border-[var(--line)] bg-[var(--panel)]"><div className="container grid md:grid-cols-2"><div className="border-b border-[var(--line)] p-8 md:border-b-0 md:border-r md:p-14"><div className="label">Outcome</div><h2 className="display mt-8 text-5xl leading-[.86] md:text-7xl">BUILD WITH<br /><span className="serif-italic">PURPOSE.</span></h2><p className="mt-8 max-w-lg text-lg leading-relaxed text-[var(--ink-soft)]">{p.outcome}</p></div><div className="p-8 md:p-14"><div className="label">Services & technology</div><div className="mt-8 grid grid-cols-2 gap-px border border-[var(--line)] bg-[var(--line)]">{[...p.services, ...p.technologies].map((x, n) => <div key={`${x}-${n}`} className="bg-[var(--panel)] p-5 text-sm text-[var(--ink-soft)]">{x}</div>)}</div></div></div></section><section className="container py-28 md:py-40"><div className="label">Project details</div><div className="mt-10 grid gap-14 md:grid-cols-[.8fr_1.2fr]"><div><h2 className="display text-4xl md:text-6xl">FROM CHALLENGE<br /><span className="serif-italic">TO OUTCOME.</span></h2><div className="mt-10 flex flex-wrap gap-2">{p.technologies.map((x) => <span key={x} className="tag">{x}</span>)}</div></div><div className="space-y-12"><div><h3 className="display text-3xl">01 · Challenge</h3><p className="mt-4 max-w-2xl leading-relaxed text-[var(--ink-soft)]">{p.challenge}</p></div><div><h3 className="display text-3xl">02 · Approach</h3><ol className="mt-5 space-y-5 text-[var(--ink-soft)]">{p.approach.map((x, n) => <li key={x} className="flex gap-4"><span className="text-[var(--bronze)]">0{n + 1}</span><span>{x}</span></li>)}</ol></div><div><h3 className="display text-3xl">03 · Result</h3><p className="mt-4 max-w-2xl leading-relaxed text-[var(--ink-soft)]">{p.outcome}</p></div></div></div></section><section className="container pb-32 md:pb-48"><div className="rounded-[1.75rem] border border-[var(--line)] bg-[var(--charcoal)] p-8 text-[var(--on-charcoal)] md:p-14"><div className="label">Next project</div><div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between"><div><h2 className="display mt-8 text-5xl leading-[.84] md:text-8xl">{next.name}<span className="serif-italic">.</span></h2><p className="mt-5 max-w-xl text-white/60">{next.description}</p></div><a href={`/work/${next.slug}`} className="btn btn-secondary border-white/30 text-[var(--on-charcoal)] hover:border-white hover:bg-white hover:text-[var(--charcoal)]">View case study <ArrowRight size={15} /></a></div><a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-secondary mt-10 border-white/30 text-[var(--on-charcoal)] hover:border-white hover:bg-white hover:text-[var(--charcoal)]">Start a project <ArrowUpRight size={15} /></a></div></section></main>;
}
