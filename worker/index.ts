/**
 * Cloudflare Workers Edge Entry Point for KAVENRIDGE GROUP OF INDUSTRIES
 * Handles security headers, technical SEO endpoints (/robots.txt, /sitemap.xml),
 * validated /api/contact submissions (mandatory KV storage + Resend email delivery),
 * and static SPA assets.
 */

import {BUSINESS_DIVISIONS, ENQUIRY_TYPES} from '../src/data/kavenridgeData';

export interface KvStore {
  get: (key: string) => Promise<string | null>;
  put: (key: string, value: string, options?: {expirationTtl?: number}) => Promise<void>;
}

export interface Env {
  ASSETS: {
    fetch: (request: Request) => Promise<Response>;
  };
  KAVENRIDGE_STORE?: KvStore;
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
}

export const DEFAULT_CONTACT_TO_EMAIL = 'kavenridge.group@gmail.com';
const RESEND_API_URL = 'https://api.resend.com/emails';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeSingleLine(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLen);
}

function sanitizeMessage(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  let out = '';
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (code === 10 || code === 9 || (code >= 32 && code !== 127)) {
      out += value[i];
    }
  }
  return out.trim().slice(0, maxLen);
}

function isPlaceholderConfig(value: string): boolean {
  const upper = value.toUpperCase();
  return upper.includes('REPLACE_WITH') || upper.includes('YOUR_') || upper.includes('EXAMPLE');
}

function applySecurityHeaders(headers: Headers): void {
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  headers.set(
    'Content-Security-Policy',
    [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob:",
      "frame-src https://www.youtube.com https://www.youtube-nocookie.com",
      "connect-src 'self' https://kavenridge-corporate-platform.farhanfaiz-author.workers.dev",
      "object-src 'none'",
      "base-uri 'self'",
    ].join('; ')
  );
}

function applyContactCorsHeaders(headers: Headers): void {
  headers.set('Access-Control-Allow-Origin', '*');
  headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  headers.set('Access-Control-Allow-Headers', 'Content-Type, X-Requested-With, Accept');
  headers.set('Access-Control-Max-Age', '86400');
}

function jsonResponse(
  payload: unknown,
  status = 200,
  extraHeaders?: Record<string, string>
): Response {
  const headers = new Headers({'Content-Type': 'application/json; charset=utf-8'});
  applySecurityHeaders(headers);
  applyContactCorsHeaders(headers);
  if (extraHeaders) {
    for (const [key, value] of Object.entries(extraHeaders)) {
      headers.set(key, value);
    }
  }
  return new Response(JSON.stringify(payload), {status, headers});
}

export async function handleContactSubmission(
  request: Request,
  env: Env,
  fetchImpl: typeof fetch = fetch
): Promise<Response> {
  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return jsonResponse({error: 'Invalid JSON payload.'}, 400);
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return jsonResponse({error: 'Invalid JSON payload.'}, 400);
  }

  // Honeypot check (website form)
  if (typeof body.website_url === 'string' && body.website_url.trim().length > 0) {
    return jsonResponse({error: 'Submission rejected.'}, 400);
  }

  // Anti-bot submission timing check (both website and Android send formStartedAt)
  if (
    typeof body.formStartedAt === 'number' &&
    Number.isFinite(body.formStartedAt) &&
    body.formStartedAt > 0 &&
    Date.now() - body.formStartedAt < 1200
  ) {
    return jsonResponse(
      {error: 'Please take a moment to review your enquiry before submitting.'},
      400
    );
  }

  const fullName = sanitizeSingleLine(body.fullName, 120);
  const company = sanitizeSingleLine(body.company, 160);
  const email = sanitizeSingleLine(body.email, 254);
  const country = sanitizeSingleLine(body.country, 100);
  const rawType = sanitizeSingleLine(body.enquiryType ?? body.category, 100);
  const enquiryType = ENQUIRY_TYPES.includes(rawType as (typeof ENQUIRY_TYPES)[number])
    ? rawType
    : ENQUIRY_TYPES[0];
  const subject = sanitizeSingleLine(body.subject, 200);
  const message = sanitizeMessage(body.message, 4000);

  if (
    fullName.length < 2 ||
    company.length < 2 ||
    !EMAIL_REGEX.test(email) ||
    country.length < 2 ||
    subject.length < 4 ||
    message.length < 20
  ) {
    return jsonResponse({error: 'Please complete all required enquiry fields.'}, 400);
  }

  // Mandatory durable storage & Resend email configuration check (never return false HTTP 201)
  const kvStore = env.KAVENRIDGE_STORE;
  const resendApiKey = typeof env.RESEND_API_KEY === 'string' ? env.RESEND_API_KEY.trim() : '';
  const fromEmail =
    typeof env.CONTACT_FROM_EMAIL === 'string' ? env.CONTACT_FROM_EMAIL.trim() : '';
  const toEmail =
    (typeof env.CONTACT_TO_EMAIL === 'string' ? env.CONTACT_TO_EMAIL.trim() : '') ||
    DEFAULT_CONTACT_TO_EMAIL;

  if (
    !kvStore ||
    !resendApiKey ||
    isPlaceholderConfig(resendApiKey) ||
    !fromEmail ||
    isPlaceholderConfig(fromEmail) ||
    !EMAIL_REGEX.test(toEmail)
  ) {
    console.error(
      'Contact submission blocked: missing KAVENRIDGE_STORE, RESEND_API_KEY, or CONTACT_FROM_EMAIL.',
      {
        hasKvStore: Boolean(kvStore),
        hasResendApiKey: Boolean(resendApiKey) && !isPlaceholderConfig(resendApiKey),
        hasFromEmail: Boolean(fromEmail) && !isPlaceholderConfig(fromEmail),
        validToEmail: EMAIL_REGEX.test(toEmail),
      }
    );
    return jsonResponse(
      {
        error: `Online enquiry service is not fully configured yet. Please send your enquiry directly to ${DEFAULT_CONTACT_TO_EMAIL} using the Email App button.`,
        stored: false,
        emailDelivered: false,
      },
      503
    );
  }

  const referenceId = `KR-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  const submittedAt = new Date().toISOString();
  const kvKey = `enquiry:${referenceId}`;

  const baseRecord = {
    referenceId,
    fullName,
    company,
    email,
    country,
    enquiryType,
    subject,
    message,
    submittedAt,
    recipientEmail: toEmail,
    storageStatus: 'stored' as const,
    emailDeliveryStatus: 'pending' as 'pending' | 'sent' | 'failed',
  };

  // Step 1: Mandatory durable KV write BEFORE email send
  try {
    await kvStore.put(kvKey, JSON.stringify(baseRecord));
  } catch (err) {
    console.error('KV storage write failed:', err);
    return jsonResponse(
      {
        error: `Unable to save your enquiry securely right now. Please send directly to ${toEmail} via Email App.`,
        stored: false,
        emailDelivered: false,
      },
      503
    );
  }

  // Step 2: Deliver transactional email to kavenridge.group@gmail.com via Resend API
  const emailSubject = `[KAVENRIDGE Enquiry ${referenceId}] ${enquiryType}: ${subject}`;
  const plainTextBody = [
    'KAVENRIDGE GROUP OF INDUSTRIES — Business Enquiry',
    `Reference ID: ${referenceId}`,
    `Submitted At (UTC): ${submittedAt}`,
    `Enquiry Type: ${enquiryType}`,
    `Full Name: ${fullName}`,
    `Company / Organization: ${company}`,
    `Business Email: ${email}`,
    `Country / Region: ${country}`,
    `Subject: ${subject}`,
    '',
    'Message:',
    message,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0B1B2B; max-width: 680px; margin: 0 auto; padding: 24px; border: 1px solid #DCE2E8;">
      <p style="font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #525F6E; margin: 0 0 6px;">KAVENRIDGE GROUP OF INDUSTRIES</p>
      <h2 style="margin: 0 0 18px; font-size: 20px; color: #071321;">New Corporate Enquiry (${escapeHtml(referenceId)})</h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 18px;">
        <tr><td style="padding: 6px 8px; border-bottom: 1px solid #DCE2E8; font-weight: 600; width: 170px;">Reference ID</td><td style="padding: 6px 8px; border-bottom: 1px solid #DCE2E8;">${escapeHtml(referenceId)}</td></tr>
        <tr><td style="padding: 6px 8px; border-bottom: 1px solid #DCE2E8; font-weight: 600;">Submitted (UTC)</td><td style="padding: 6px 8px; border-bottom: 1px solid #DCE2E8;">${escapeHtml(submittedAt)}</td></tr>
        <tr><td style="padding: 6px 8px; border-bottom: 1px solid #DCE2E8; font-weight: 600;">Enquiry Type</td><td style="padding: 6px 8px; border-bottom: 1px solid #DCE2E8;">${escapeHtml(enquiryType)}</td></tr>
        <tr><td style="padding: 6px 8px; border-bottom: 1px solid #DCE2E8; font-weight: 600;">Full Name</td><td style="padding: 6px 8px; border-bottom: 1px solid #DCE2E8;">${escapeHtml(fullName)}</td></tr>
        <tr><td style="padding: 6px 8px; border-bottom: 1px solid #DCE2E8; font-weight: 600;">Company</td><td style="padding: 6px 8px; border-bottom: 1px solid #DCE2E8;">${escapeHtml(company)}</td></tr>
        <tr><td style="padding: 6px 8px; border-bottom: 1px solid #DCE2E8; font-weight: 600;">Business Email</td><td style="padding: 6px 8px; border-bottom: 1px solid #DCE2E8;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
        <tr><td style="padding: 6px 8px; border-bottom: 1px solid #DCE2E8; font-weight: 600;">Country</td><td style="padding: 6px 8px; border-bottom: 1px solid #DCE2E8;">${escapeHtml(country)}</td></tr>
        <tr><td style="padding: 6px 8px; border-bottom: 1px solid #DCE2E8; font-weight: 600;">Subject</td><td style="padding: 6px 8px; border-bottom: 1px solid #DCE2E8;">${escapeHtml(subject)}</td></tr>
      </table>
      <p style="font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: #525F6E; margin: 0 0 8px;">Message</p>
      <div style="padding: 14px; background: #F4F6F8; border: 1px solid #DCE2E8; white-space: pre-wrap; font-size: 14px; line-height: 1.55;">${escapeHtml(message)}</div>
    </div>
  `.trim();

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeoutId = controller ? setTimeout(() => controller.abort(), 10_000) : null;

  try {
    const resendResponse = await fetchImpl(RESEND_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `kavenridge-contact-${referenceId}`,
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: emailSubject,
        text: plainTextBody,
        html: htmlBody,
      }),
      signal: controller?.signal,
    });

    const responseText = await resendResponse.text();
    let resendData: {id?: string; message?: string} | null = null;
    try {
      resendData = JSON.parse(responseText) as {id?: string; message?: string};
    } catch {
      resendData = null;
    }

    if (!resendResponse.ok) {
      const errorDetail = (resendData?.message || `HTTP ${resendResponse.status}`).slice(0, 240);
      console.error(`Resend API error for ${referenceId}:`, resendResponse.status, errorDetail);
      try {
        await kvStore.put(
          kvKey,
          JSON.stringify({
            ...baseRecord,
            emailDeliveryStatus: 'failed',
            emailErrorStatus: resendResponse.status,
            emailErrorDetail: errorDetail,
          })
        );
      } catch {
        // Best effort audit status update
      }
      return jsonResponse(
        {
          error: `Your enquiry was logged (${referenceId}), but automated email delivery to ${toEmail} could not be confirmed. Please tap Email App to send directly.`,
          referenceId,
          stored: true,
          emailDelivered: false,
        },
        502
      );
    }

    const resendEmailId = typeof resendData?.id === 'string' ? resendData.id : '';
    const deliveredAt = new Date().toISOString();
    try {
      await kvStore.put(
        kvKey,
        JSON.stringify({
          ...baseRecord,
          emailDeliveryStatus: 'sent',
          resendEmailId,
          deliveredAt,
        })
      );
    } catch (updateErr) {
      console.error(`Post-delivery KV status update warning for ${referenceId}:`, updateErr);
    }

    return jsonResponse(
      {
        referenceId,
        submittedAt,
        stored: true,
        emailDelivered: true,
      },
      201
    );
  } catch (err) {
    console.error(`Resend network/timeout failure for ${referenceId}:`, err);
    try {
      await kvStore.put(
        kvKey,
        JSON.stringify({
          ...baseRecord,
          emailDeliveryStatus: 'failed',
          emailErrorDetail: err instanceof Error ? err.message.slice(0, 240) : 'Network failure',
        })
      );
    } catch {
      // Best effort audit status update
    }
    return jsonResponse(
      {
        error: `Your enquiry was logged (${referenceId}), but automated email delivery timed out or failed. Please tap Email App to send directly to ${toEmail}.`,
        referenceId,
        stored: true,
        emailDelivered: false,
      },
      502
    );
  } finally {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const origin = url.origin;

    if (url.pathname === '/robots.txt') {
      const headers = new Headers({'Content-Type': 'text/plain; charset=utf-8'});
      applySecurityHeaders(headers);
      return new Response(
        ['User-agent: *', 'Allow: /', 'Disallow: /api/', `Sitemap: ${origin}/sitemap.xml`].join(
          '\n'
        ),
        {status: 200, headers}
      );
    }

    if (url.pathname === '/sitemap.xml') {
      const routes = [
        '/',
        '/about',
        '/businesses',
        '/solutions',
        '/leadership',
        '/partnerships',
        '/faq',
        '/corporate-film',
        '/contact',
        '/privacy-policy',
        '/terms-of-use',
        '/cookie-policy',
        ...BUSINESS_DIVISIONS.map((d) => `/businesses/${d.slug}`),
      ];
      const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...routes.map((r) => `  <url><loc>${origin}${r}</loc></url>`),
        '</urlset>',
      ].join('\n');
      const headers = new Headers({'Content-Type': 'application/xml; charset=utf-8'});
      applySecurityHeaders(headers);
      return new Response(xml, {status: 200, headers});
    }

    if (url.pathname === '/api/contact') {
      if (request.method === 'OPTIONS') {
        const headers = new Headers();
        applySecurityHeaders(headers);
        applyContactCorsHeaders(headers);
        return new Response(null, {status: 204, headers});
      }
      if (request.method === 'POST') {
        try {
          return await handleContactSubmission(request, env);
        } catch (err) {
          console.error('Unhandled /api/contact error:', err);
          return jsonResponse(
            {
              error: `Unable to process your enquiry right now. Please contact us directly at ${DEFAULT_CONTACT_TO_EMAIL}.`,
              stored: false,
              emailDelivered: false,
            },
            500
          );
        }
      }
      return jsonResponse({error: 'Method not allowed.'}, 405, {Allow: 'POST, OPTIONS'});
    }

    const assetResponse = await env.ASSETS.fetch(request);
    const wrapped = new Response(assetResponse.body, assetResponse);
    applySecurityHeaders(wrapped.headers);
    return wrapped;
  },
};
