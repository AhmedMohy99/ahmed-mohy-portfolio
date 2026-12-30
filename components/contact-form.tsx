'use client';

import { FormEvent, useEffect, useState } from 'react';
import { ArrowUpRight, Check, MessageCircle, Phone } from 'lucide-react';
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
    intro: 'Have a product, store, AI idea or digital experience in mind? Share a few details and submit your inquiry securely. If online submission is not configured, your email app opens as a fallback.',
    serviceLabel,
    servicePlaceholder: 'Select a service',
    emailPlaceholder: 'Your email',
    projectPlaceholder: 'A little about your project (optional)',
    prepareLabel: 'Prepare project inquiry',
    openedLabel: 'Email opened',
    fallbackNote: 'Your inquiry is saved when the secure form connection is configured. Otherwise, a prepared email opens as a fallback; it is not sent automatically.',
    whatsappLabel: 'Prefer WhatsApp? Let’s talk.',
    formLabel: 'Project inquiry',
    emailLabel: 'Your email',
    briefLabel: 'A short project description',
    ...labels,
  };
  const [email, setEmail] = useState('');
  const [service, setService] = useState(defaultService);
  const [message, setMessage] = useState('');
  const [opened, setOpened] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (defaultService) setService(defaultService);
  }, [defaultService]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim() || sending) return;
    setSending(true);
    setSent(false);
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), service, message: message.trim(), locale, source: 'website_contact_form' }),
      });
      if (response.ok) {
        setSent(true);
        setOpened(false);
        return;
      }
    } catch {
      // Continue to the mail-app fallback below.
    } finally {
      setSending(false);
    }
    const subject = encodeURIComponent(locale === 'ar' ? 'طلب مشروع — أحمد محي' : 'Project Inquiry — Ahmed Mohy');
    const body = encodeURIComponent(locale === 'ar' ? [
      'مرحباً أحمد،', '', 'بريدي الإلكتروني: ' + email.trim() + '.',
      service ? 'الخدمة المطلوبة: ' + service : '',
      message.trim() ? 'تفاصيل المشروع: ' + message.trim() : '', '', 'أرغب في مناقشة مشروع.'
    ].filter(Boolean).join('\n') : [
      'Hello Ahmed,', '', 'My email is ' + email.trim() + '.',
      service ? 'Service of interest: ' + service : '',
      message.trim() ? 'Project brief: ' + message.trim() : '', '', 'I would like to discuss a project.'
    ].filter(Boolean).join('\n'));
    window.location.href = 'mailto:' + site.email + '?subject=' + subject + '&body=' + body;
    setOpened(true);
    setSent(false);
  };

  return (
    <div className="contact-form-advanced">
      <p className="max-w-xl leading-relaxed text-[var(--ink-soft)]">{text.intro}</p>
      <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-3" aria-label={text.formLabel}>
        {serviceOptions.length > 0 && (
          <div className="flex flex-col gap-2">
            <label htmlFor="project-service" className="text-xs font-medium text-[var(--fg)]">{text.serviceLabel}</label>
            <select id="project-service" name="service" value={service} onChange={(event) => { setService(event.target.value); setOpened(false); setSent(false); }} className="min-h-12 w-full rounded-xl border border-[var(--line-strong)] bg-white px-4 text-sm text-[var(--fg)] outline-none focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(66,102,83,.1)]">
              <option value="">{text.servicePlaceholder}</option>
              {serviceOptions.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          </div>
        )}
        <label className="sr-only" htmlFor="email">{text.emailLabel}</label>
        <input id="email" name="email" type="email" required autoComplete="email" value={email} onChange={(event) => { setEmail(event.target.value); setOpened(false); setSent(false); }} placeholder={text.emailPlaceholder} className="min-h-12 w-full rounded-xl border border-[var(--line-strong)] bg-white px-4 text-[var(--fg)] outline-none placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(66,102,83,.1)]" />
        <label className="sr-only" htmlFor="project-brief">{text.briefLabel}</label>
        <textarea id="project-brief" name="message" rows={3} value={message} onChange={(event) => { setMessage(event.target.value); setOpened(false); setSent(false); }} placeholder={text.projectPlaceholder} className="w-full resize-y rounded-xl border border-[var(--line-strong)] bg-white px-4 py-3 text-sm text-[var(--fg)] outline-none placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(66,102,83,.1)]" />
        <button type="submit" disabled={sending} className="btn btn-primary min-h-12 w-full disabled:cursor-wait disabled:opacity-70">{sending ? (locale === 'ar' ? 'جارٍ إرسال الطلب…' : 'Sending inquiry…') : sent ? <><Check size={15} /> {locale === 'ar' ? 'تم إرسال الطلب' : 'Inquiry sent'}</> : opened ? <><Check size={15} /> {text.openedLabel}</> : <>{text.prepareLabel} <ArrowUpRight size={15} /></>}</button>
      </form>
      <p className="mt-3 text-[11px] leading-5 text-[var(--muted)]">{sent ? (locale === 'ar' ? 'تم حفظ طلبك بنجاح. سيتواصل معك أحمد باستخدام بيانات التواصل التي أرسلتها.' : 'Your inquiry was saved successfully. Ahmed can follow up using the contact details you submitted.') : text.fallbackNote}</p>
      <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm text-[var(--ink-soft)] transition-colors hover:text-[var(--fg)]"><MessageCircle size={15} /> {text.whatsappLabel}</a>
      <a href={site.phoneHref} className="mt-3 inline-flex items-center gap-2 text-sm text-[var(--ink-soft)] transition-colors hover:text-[var(--fg)]"><Phone size={15} /> {locale === 'ar' ? 'اتصل مباشرة: ' : 'Call directly: '}{site.phone}</a>
    </div>
  );
}
