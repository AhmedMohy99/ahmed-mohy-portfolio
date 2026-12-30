import { NextResponse } from 'next/server';
import { projects, services } from '@/data/projects';
import { site } from '@/lib/site';
import { isSupabaseConfigured, supabaseRest } from '@/lib/supabase-rest';

export const runtime = 'nodejs';
export const maxDuration = 30;

type Language = 'en' | 'ar';
type ChatMessage = { role: 'user' | 'assistant'; content: string };
type ResponseOutput = {
  type?: string;
  role?: string;
  content?: Array<{ type?: string; text?: string }>;
  name?: string;
  call_id?: string;
  arguments?: string;
  action?: { sources?: Array<{ title?: string; url?: string }> };
};

const MAX_MESSAGE_LENGTH = 2000;
const MAX_HISTORY_MESSAGES = 8;
const MAX_REQUESTS_PER_WINDOW = 12;
const RATE_LIMIT_WINDOW_MS = 60_000;
const OPENAI_TIMEOUT_MS = 22_000;
const MODEL = process.env.OPENAI_MODEL?.trim() || 'gpt-6-luna';
const rateLimit = new Map<string, { count: number; resetAt: number }>();

const projectSummary = projects
  .map((project) =>
    [
      project.name,
      project.description,
      'Category: ' + project.category.join(', '),
      'Services: ' + project.services.join(', '),
      'Technology: ' + project.technologies.join(', '),
      'Public website: ' + project.liveUrl,
      'Case study: ' + site.url + '/work/' + project.slug,
    ].join('\n'),
  )
  .join('\n\n');

const serviceSummary = services
  .map((service) => service.title + ': ' + service.text)
  .join('\n');

const inquiryTool = {
  type: 'function',
  name: 'capture_project_inquiry',
  description:
    'Save a project inquiry after the visitor has clearly agreed to share their contact details and short brief with Ahmed. Do not call this just because the visitor asks a general question. Do not claim an inquiry was saved unless this tool returns ok=true.',
  strict: true,
  parameters: {
    type: 'object',
    additionalProperties: false,
    properties: {
      name: { type: 'string', description: 'Visitor name, or an empty string if not provided.' },
      email: { type: 'string', description: 'Email address, or an empty string if not provided.' },
      phone: { type: 'string', description: 'Phone or WhatsApp number, or an empty string if not provided.' },
      service: { type: 'string', description: 'Service requested, using the visitor wording.' },
      message: { type: 'string', description: 'Short project brief, maximum 1500 characters.' },
      locale: { type: 'string', enum: ['en', 'ar'] },
    },
    required: ['name', 'email', 'phone', 'service', 'message', 'locale'],
  },
} as const;

function sameOrigin(request: Request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (!origin || !host) return true;
  try { return new URL(origin).host === host; } catch { return false; }
}

function getClientKey(request: Request) {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'anonymous';
}

function isRateLimited(request: Request) {
  const now = Date.now();
  const key = getClientKey(request);
  const current = rateLimit.get(key);

  if (!current || current.resetAt <= now) {
    rateLimit.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  current.count += 1;
  return current.count > MAX_REQUESTS_PER_WINDOW;
}

function getLanguage(value: unknown): Language {
  return value === 'ar' ? 'ar' : 'en';
}

function sanitizeHistory(value: unknown): ChatMessage[] {
  if (!Array.isArray(value)) return [];

  return value
    .filter(
      (item): item is ChatMessage =>
        Boolean(item) &&
        typeof item === 'object' &&
        ((item as ChatMessage).role === 'user' || (item as ChatMessage).role === 'assistant') &&
        typeof (item as ChatMessage).content === 'string',
    )
    .slice(-MAX_HISTORY_MESSAGES)
    .map((item) => ({
      role: item.role,
      content: item.content.trim().slice(0, MAX_MESSAGE_LENGTH),
    }))
    .filter((item) => item.content);
}

function getTools() {
  const tools: Array<Record<string, unknown>> = [inquiryTool];
  if (process.env.OPENAI_AGENT_WEB_SEARCH === 'true') tools.push({ type: 'web_search' });
  return tools;
}

function readOutputText(output: ResponseOutput[] | undefined) {
  return (output ?? [])
    .filter((item) => item.type === 'message' && item.role === 'assistant')
    .flatMap((item) => item.content ?? [])
    .filter((item) => item.type === 'output_text' && typeof item.text === 'string')
    .map((item) => item.text?.trim() ?? '')
    .filter(Boolean)
    .join('\n\n')
    .slice(0, 5000);
}

function readSources(output: ResponseOutput[] | undefined) {
  const seen = new Set<string>();
  return (output ?? [])
    .filter((item) => item.type === 'web_search_call')
    .flatMap((item) => item.action?.sources ?? [])
    .filter((source) => {
      if (!source.url || seen.has(source.url)) return false;
      seen.add(source.url);
      return true;
    })
    .slice(0, 5);
}

async function captureInquiry(raw: string) {
  let input: {
    name?: unknown; email?: unknown; phone?: unknown; service?: unknown; message?: unknown; locale?: unknown;
  };

  try {
    input = JSON.parse(raw) as typeof input;
  } catch {
    return { ok: false, reason: 'The inquiry details were not valid JSON.' };
  }

  const clean = (value: unknown, max: number) =>
    typeof value === 'string' ? value.trim().slice(0, max) : '';
  const name = clean(input.name, 120);
  const email = clean(input.email, 180);
  const phone = clean(input.phone, 50);
  const service = clean(input.service, 120);
  const message = clean(input.message, 1500);
  const locale = input.locale === 'ar' ? 'ar' : 'en';

  if (!email && !phone) return { ok: false, reason: 'A valid email address or phone number is required.' };
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, reason: 'The email address is not valid. Please check it and try again.' };
  }
  if (!isSupabaseConfigured()) {
    return { ok: false, reason: 'Inquiry storage is not configured yet. Offer the visitor the WhatsApp or email contact option instead.' };
  }

  try {
    const response = await supabaseRest('portfolio_leads', {
      method: 'POST',
      headers: { Prefer: 'return=representation' },
      body: JSON.stringify({
        name,
        email,
        phone,
        service,
        message,
        locale,
        source: 'ai_assistant',
        status: 'new',
      }),
    });
    if (!response.ok) {
      console.error('Portfolio lead storage failed:', response.status);
      return { ok: false, reason: 'The inquiry could not be stored. Offer WhatsApp or email as a fallback.' };
    }

    const saved = (await response.json()) as Array<{ id?: string }>;
    return { ok: true, inquiryId: saved[0]?.id ?? null, message: 'Inquiry saved for follow-up.' };
  } catch (error) {
    console.error('Portfolio lead storage unavailable:', error instanceof Error ? error.message : 'unknown error');
    return { ok: false, reason: 'Inquiry storage is temporarily unavailable. Offer WhatsApp or email as a fallback.' };
  }
}

function systemPrompt(lang: Language) {
  return [
    'You are Ahmed Mohy’s bilingual website and project inquiry assistant.',
    'Reply in ' + (lang === 'ar' ? 'Arabic' : 'English') + ' unless the visitor asks for another language.',
    'Be natural, professional, concise, warm and commercially useful. Ask one clear follow-up question at a time.',
    'You represent the portfolio, not a human employee. Never pretend to be Ahmed or claim that a human is currently online.',
    'Use only the factual portfolio, services, project and contact information below. Do not invent clients, testimonials, performance metrics, prices, completed bookings, availability or delivery dates.',
    'When pricing is requested, explain that a quote depends on scope and integrations, then ask about the project. Do not invent a price list.',
    'For a question about a current public website or current external information, use web search when useful and distinguish sourced facts from portfolio information.',
    'When a visitor wants to start a project, qualify the request naturally: understand the goal, service, short brief and preferred contact method.',
    'Before saving personal contact details, clearly ask permission to share the details with Ahmed for follow-up. Only call capture_project_inquiry after the visitor agrees.',
    'The capture tool requires an email or phone number. If the visitor declines, do not pressure them. Offer the direct WhatsApp or email link.',
    'Never say an inquiry was saved unless the capture tool returned ok=true. Never claim a meeting or calendar booking has been made; the booking link opens a contact request, not a confirmed appointment.',
    'Contact details: email ' + site.email + '; phone ' + site.phone + '; WhatsApp ' + site.whatsapp + '; booking/contact ' + site.booking + '; LinkedIn ' + site.linkedin + '; GitHub ' + site.github + '.',
    'Services:\n' + serviceSummary,
    'Portfolio projects:\n' + projectSummary,
  ].join('\n\n');
}

async function callResponses(apiKey: string, input: unknown[], signal: AbortSignal) {
  return fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: MODEL,
      input,
      tools: getTools(),
      tool_choice: 'auto',
      max_output_tokens: 1200,
      max_tool_calls: 2,
    }),
    signal,
  });
}

export async function GET() {
  const configured = Boolean(process.env.OPENAI_API_KEY?.trim());
  return NextResponse.json(
    {
      configured,
      model: configured ? MODEL : null,
      webSearchEnabled: configured && process.env.OPENAI_AGENT_WEB_SEARCH === 'true',
      leadCaptureReady: isSupabaseConfigured(),
    },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ mode: 'error', error: 'forbidden' }, { status: 403 });

  let message = '';
  let lang: Language = 'en';

  if (isRateLimited(request)) {
    return NextResponse.json(
      { mode: 'error', error: 'rate_limited', reply: 'Please wait a moment before sending another message.' },
      { status: 429, headers: { 'Cache-Control': 'no-store' } },
    );
  }

  if (!request.headers.get('content-type')?.includes('application/json')) {
    return NextResponse.json({ mode: 'error', error: 'invalid_request' }, { status: 415 });
  }

  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ mode: 'error', error: 'invalid_request' }, { status: 400 });
    }

    const payload = body as { message?: unknown; lang?: unknown; messages?: unknown };
    message = typeof payload.message === 'string' ? payload.message.trim().slice(0, MAX_MESSAGE_LENGTH) : '';
    lang = getLanguage(payload.lang);
    if (!message) return NextResponse.json({ mode: 'error', error: 'empty_message' }, { status: 400 });

    const apiKey = process.env.OPENAI_API_KEY?.trim();
    if (!apiKey) {
      const reply = lang === 'ar'
        ? 'المساعد الذكي لم يتم ربطه بمفتاح الخدمة بعد. يمكنك التواصل مباشرة عبر واتساب أو البريد، وسأكون واضحاً عندما يصبح الاتصال جاهزاً.'
        : 'The AI assistant is not connected to its API key yet. You can contact Ahmed directly by WhatsApp or email; the assistant will show its connected status once setup is complete.';
      return NextResponse.json(
        { mode: 'unavailable', error: 'assistant_not_configured', reply },
        { status: 503, headers: { 'Cache-Control': 'no-store' } },
      );
    }

    const history = sanitizeHistory(payload.messages);
    const input: unknown[] = [
      { role: 'system', content: systemPrompt(lang) },
      ...history,
      { role: 'user', content: message },
    ];

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), OPENAI_TIMEOUT_MS);

    try {
      let response = await callResponses(apiKey, input, controller.signal);
      if (!response.ok) {
        const failureStatus = response.status;
        console.error('OpenAI Responses API returned status:', failureStatus);
        return NextResponse.json(
          {
            mode: 'error',
            error: failureStatus === 401 ? 'openai_authentication_failed' : failureStatus === 429 ? 'openai_rate_limited' : 'openai_request_failed',
            reply: lang === 'ar'
              ? 'تعذر الاتصال بالمساعد الآن. حاول مرة أخرى بعد قليل أو تواصل مباشرة عبر واتساب.'
              : 'The assistant could not connect just now. Please retry shortly or contact Ahmed directly on WhatsApp.',
          },
          { status: 502, headers: { 'Cache-Control': 'no-store' } },
        );
      }

      let result = await response.json() as { output?: ResponseOutput[] };
      for (let round = 0; round < 2; round += 1) {
        const calls = (result.output ?? []).filter((item) => item.type === 'function_call');
        if (!calls.length) break;

        const outputs = await Promise.all(calls.slice(0, 2).map(async (call) => {
          if (call.name !== 'capture_project_inquiry' || !call.call_id) {
            return {
              type: 'function_call_output',
              call_id: call.call_id ?? 'unknown',
              output: JSON.stringify({ ok: false, reason: 'Unsupported tool.' }),
            };
          }
          const outcome = await captureInquiry(call.arguments ?? '{}');
          return {
            type: 'function_call_output',
            call_id: call.call_id,
            output: JSON.stringify(outcome),
          };
        }));

        input.push(...(result.output ?? []), ...outputs);
        response = await callResponses(apiKey, input, controller.signal);
        if (!response.ok) {
          console.error('OpenAI tool follow-up returned status:', response.status);
          return NextResponse.json(
            {
              mode: 'error',
              error: 'agent_tool_follow_up_failed',
              reply: lang === 'ar'
                ? 'تم استلام الطلب، لكن لم أتمكن من إنهاء الرد. يمكنك التواصل مباشرة عبر واتساب للتأكيد.'
                : 'I received your request, but could not complete the reply. Please use WhatsApp to confirm the next step.',
            },
            { status: 502, headers: { 'Cache-Control': 'no-store' } },
          );
        }
        result = await response.json() as { output?: ResponseOutput[] };
      }

      const reply = readOutputText(result.output);
      if (!reply) {
        return NextResponse.json(
          {
            mode: 'error',
            error: 'empty_agent_response',
            reply: lang === 'ar'
              ? 'لم يصلني رد مكتمل. حاول صياغة السؤال مرة أخرى أو تواصل عبر واتساب.'
              : 'I could not produce a complete answer. Please rephrase the question or contact Ahmed on WhatsApp.',
          },
          { status: 502, headers: { 'Cache-Control': 'no-store' } },
        );
      }

      return NextResponse.json(
        {
          reply,
          mode: 'ai',
          leadCaptureReady: isSupabaseConfigured(),
          sources: readSources(result.output),
        },
        { headers: { 'Cache-Control': 'no-store' } },
      );
    } finally {
      clearTimeout(timeout);
    }
  } catch (error) {
    console.error('Portfolio assistant request failed:', error instanceof Error ? error.message : 'unknown error');
    return NextResponse.json(
      {
        mode: 'error',
        error: 'assistant_unavailable',
        reply: lang === 'ar'
          ? 'حدث خطأ مؤقت أثناء تشغيل المساعد. يمكنك المحاولة مرة أخرى أو التواصل عبر واتساب.'
          : 'The assistant encountered a temporary problem. Please try again or contact Ahmed on WhatsApp.',
      },
      { status: 500, headers: { 'Cache-Control': 'no-store' } },
    );
  }
}
