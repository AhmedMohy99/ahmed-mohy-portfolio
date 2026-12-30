'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

type Consent = 'unknown' | 'accepted' | 'essential';

export function AnalyticsConsent() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<Consent>('unknown');
  const [locale, setLocale] = useState<'en' | 'ar'>('en');
  const lastPath = useRef('');
  const ar = locale === 'ar';

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('ahmed-portfolio-analytics-consent');
      setConsent(saved === 'accepted' ? 'accepted' : saved === 'essential' ? 'essential' : 'unknown');
      setLocale(window.localStorage.getItem('ahmed-language') === 'ar' ? 'ar' : 'en');
    } catch {
      setConsent('essential');
    }

    const onLanguage = (event: Event) => {
      setLocale((event as CustomEvent<'en' | 'ar'>).detail === 'ar' ? 'ar' : 'en');
    };
    window.addEventListener('portfolio-language-change', onLanguage);
    return () => window.removeEventListener('portfolio-language-change', onLanguage);
  }, []);

  useEffect(() => {
    if (consent !== 'accepted' || !pathname || pathname === '/admin' || pathname.startsWith('/admin/') || lastPath.current === pathname) return;
    lastPath.current = pathname;

    try {
      let sessionId = window.sessionStorage.getItem('ahmed-portfolio-analytics-session');
      if (!sessionId) {
        sessionId = window.crypto.randomUUID();
        window.sessionStorage.setItem('ahmed-portfolio-analytics-session', sessionId);
      }

      void fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        keepalive: true,
        body: JSON.stringify({
          sessionId,
          eventType: 'page_view',
          path: pathname,
          locale,
        }),
      }).catch(() => undefined);
    } catch {
      // Analytics is optional and must never interfere with the public site.
    }
  }, [consent, pathname, locale]);

  const choose = (choice: Exclude<Consent, 'unknown'>) => {
    try {
      window.localStorage.setItem('ahmed-portfolio-analytics-consent', choice);
    } catch {
      // The current choice still applies for this render.
    }
    lastPath.current = '';
    setConsent(choice);
  };

  if (pathname === '/admin' || pathname.startsWith('/admin/')) return null;

  if (consent !== 'unknown') {
    return (
      <button
        type="button"
        onClick={() => setConsent('unknown')}
        className="fixed bottom-24 left-3 z-[94] rounded-full border border-white/10 bg-[#111923]/85 px-3 py-2 text-[10px] text-white/55 shadow-lg backdrop-blur hover:text-white sm:bottom-4"
      >
        {ar ? 'إعدادات الخصوصية' : 'Privacy settings'}
      </button>
    );
  }

  return (
    <aside
      dir={ar ? 'rtl' : 'ltr'}
      aria-label={ar ? 'إعدادات الخصوصية والتحليلات' : 'Analytics privacy settings'}
      className="fixed inset-x-3 bottom-3 z-[95] mx-auto flex max-w-3xl flex-col gap-3 rounded-2xl border border-white/10 bg-[#111923]/95 p-4 text-white shadow-2xl backdrop-blur-xl sm:inset-x-6 sm:bottom-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-5"
    >
      <div className="min-w-0">
        <p className="text-sm font-semibold">{ar ? 'اختيارات الخصوصية' : 'Your privacy choices'}</p>
        <p className="mt-1 max-w-2xl text-xs leading-relaxed text-white/65">
          {ar
            ? 'نستخدم تحليلات أساسية لفهم زيارات الصفحات فقط بعد موافقتك. لا نسجل ما تكتبه في النماذج أو بيانات الاتصال.'
            : 'With your permission, we record basic page-view analytics only. We do not collect form contents, keystrokes or contact details.'}
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-2">
        <button type="button" onClick={() => choose('essential')} className="min-h-10 rounded-xl border border-white/20 px-3 text-xs font-semibold text-white/80 hover:bg-white/10">
          {ar ? 'الضروري فقط' : 'Essential only'}
        </button>
        <button type="button" onClick={() => choose('accepted')} className="min-h-10 rounded-xl bg-[#e76f61] px-4 text-xs font-bold text-[#18212f] hover:bg-[#f18a7d]">
          {ar ? 'السماح بالتحليلات' : 'Accept analytics'}
        </button>
      </div>
    </aside>
  );
}
