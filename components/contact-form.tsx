'use client';

import { FormEvent, useEffect, useState } from 'react';
import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import { site } from '@/lib/site';

type ContactFormLabels = {
  intro: string;
  serviceLabel: string;
  servicePlaceholder: string;
  emailPlaceholder: string;
  projectPlaceholder: string;
  prepareLabel: string;
  openedLabel: string;
  fallbackNote: string;
  whatsappLabel: string;
  formLabel: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  briefLabel: string;
};

type ContactFormProps = {
  defaultService?: string;
  serviceOptions?: readonly string[];
  serviceLabel?: string;
  labels?: Partial<ContactFormLabels>;
  locale?: 'en' | 'ar';
};

export function ContactForm({
  defaultService = '',
  serviceOptions = [],
  serviceLabel = 'Service of interest',
  labels = {},
  locale = 'en',
}: ContactFormProps = {}) {
  const text: ContactFormLabels = {
    intro: 'Have a product, store, AI idea or digital experience in mind? Share a few details and your mail app will open a ready-to-send inquiry.',
    serviceLabel,
    servicePlaceholder: 'Select a service',
    nameLabel: 'Your name',
    namePlaceholder: 'Your name',
    emailPlaceholder: 'Your email',
    projectPlaceholder: 'A little about your project (optional)',
    prepareLabel: 'Prepare project inquiry',
    openedLabel: 'Email opened',
    fallbackNote: 'This opens your email app with the details filled in; it does not send anything automatically.',
    whatsappLabel: 'Prefer WhatsApp? Let’s talk.',
    formLabel: 'Project inquiry',
    emailLabel: 'Your email',
    briefLabel: 'A short project description',
    ...labels,
  };
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(defaultService);
  const [message, setMessage] = useState('');
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    if (defaultService) setService(defaultService);
  }, [defaultService]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;
    const subject = encodeURIComponent(locale === 'ar' ? 'طلب مشروع — أحمد محي' : 'Project Inquiry — Ahmed Mohy');
    const body = encodeURIComponent(locale === 'ar' ? [
      'مرحباً أحمد،', '', 'الاسم: ' + name.trim() + '.', 'بريدي الإلكتروني: ' + email.trim() + '.',
      service ? 'الخدمة المطلوبة: ' + service : '',
      message.trim() ? 'تفاصيل المشروع: ' + message.trim() : '', '', 'أرغب في مناقشة مشروع.'
    ].filter(Boolean).join('\n') : [
      'Hello Ahmed,', '', 'Name: ' + name.trim() + '.', 'Email: ' + email.trim() + '.',
      service ? 'Service of interest: ' + service : '',
      message.trim() ? 'Project brief: ' + message.trim() : '', '', 'I would like to discuss a project.'
    ].filter(Boolean).join('\n'));
    window.location.href = 'mailto:' + site.email + '?subject=' + subject + '&body=' + body;
    setOpened(true);
  };

  return (
    <div className="contact-form-advanced">
      <p className="max-w-xl leading-relaxed text-[var(--ink-soft)]">{text.intro}</p>
      <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-3" aria-label={text.formLabel}>
        {serviceOptions.length > 0 && (
          <div className="flex flex-col gap-2">
            <label htmlFor="project-service" className="text-xs font-medium text-[var(--fg)]">{text.serviceLabel}</label>
            <select id="project-service" name="service" value={service} onChange={(event) => { setService(event.target.value); setOpened(false); }} className="min-h-12 w-full rounded-xl border border-[var(--line-strong)] bg-white px-4 text-sm text-[var(--fg)] outline-none focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(66,102,83,.1)]">
              <option value="">{text.servicePlaceholder}</option>
              {serviceOptions.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          </div>
        )}
        <label className="sr-only" htmlFor="contact-name">{text.nameLabel}</label>
        <input id="contact-name" name="name" type="text" required autoComplete="name" value={name} onChange={(event) => { setName(event.target.value); setOpened(false); }} placeholder={text.namePlaceholder} className="min-h-12 w-full rounded-xl border border-[var(--line-strong)] bg-white px-4 text-[var(--fg)] outline-none placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(66,102,83,.1)]" />
        <label className="sr-only" htmlFor="email">{text.emailLabel}</label>
        <input id="email" name="email" type="email" required autoComplete="email" value={email} onChange={(event) => { setEmail(event.target.value); setOpened(false); }} placeholder={text.emailPlaceholder} className="min-h-12 w-full rounded-xl border border-[var(--line-strong)] bg-white px-4 text-[var(--fg)] outline-none placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(66,102,83,.1)]" />
        <label className="sr-only" htmlFor="project-brief">{text.briefLabel}</label>
        <textarea id="project-brief" name="message" rows={3} value={message} onChange={(event) => { setMessage(event.target.value); setOpened(false); }} placeholder={text.projectPlaceholder} className="w-full resize-y rounded-xl border border-[var(--line-strong)] bg-white px-4 py-3 text-sm text-[var(--fg)] outline-none placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(66,102,83,.1)]" />
        <button type="submit" className="btn btn-primary min-h-12 w-full">{opened ? <><Check size={15} /> {text.openedLabel}</> : <>{text.prepareLabel} <ArrowUpRight size={15} /></>}</button>
      </form>
      <p className="mt-3 text-[11px] leading-5 text-[var(--muted)]">{text.fallbackNote}</p>
      <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm text-[var(--ink-soft)] transition-colors hover:text-[var(--fg)]"><MessageCircle size={15} /> {text.whatsappLabel}</a>
    </div>
  );
}
