import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/data/projects';
import { ProjectCard } from '@/components/portfolio/project-card';
import { BilingualSite } from '@/components/bilingual-site';
import { LanguageSwitcher } from '@/components/language-switcher';
import { site } from '@/lib/site';

export const metadata: Metadata = { title:'Selected Work', description:'Selected software, e-commerce, Shopify, UI/UX and digital growth work by Ahmed Mohyeldin.', alternates:{canonical:'/work'} };
export default function WorkPage(){return <main className="grain min-h-screen"><BilingualSite /><LanguageSwitcher /><header className="site-nav sticky top-0 z-40" aria-label="Work navigation"><div className="container flex h-20 items-center justify-between"><Link href="/" className="display text-base" aria-label="Ahmed Mohyeldin home">AHMED MOHYELDIN<span className="text-[var(--bronze)]">.</span></Link><Link href="/#contact" className="btn btn-primary">Start a project <ArrowUpRight size={15}/></Link></div></header><section className="container py-24 md:py-36"><div className="label">Selected work</div><h1 className="display mt-6 text-[clamp(4rem,11vw,11rem)] leading-[.8]">WORK<span className="serif-italic">.</span></h1><p className="mt-10 max-w-2xl text-xl leading-relaxed text-[var(--ink-soft)]">Commercial builds, e-commerce experiences, UI/UX and digital growth — presented as visual case studies.</p></section><section className="container pb-32" aria-label="Project case studies"><div className="grid gap-6 md:grid-cols-2">
      {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
    </div></section><footer className="border-t border-[var(--line)] py-8"><div className="container flex justify-between gap-4 text-sm text-[var(--muted)]"><span>© {new Date().getFullYear()} {site.name}</span><Link href="/#contact">Start a conversation</Link></div></footer></main>}
