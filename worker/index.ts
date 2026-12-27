/**
 * Cloudflare Workers Edge Entry Point for KAVENRIDGE GROUP OF INDUSTRIES
 * Handles security headers, technical SEO endpoints (/robots.txt, /sitemap.xml),
 * validated /api/contact submissions (mandatory KV storage + Resend email delivery),
 * and static SPA assets.
 */

import {BUSINESS_DIVISIONS, ENQUIRY_TYPES, OFFICIAL_CORPORATE} from '../src/data/kavenridgeData';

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
  CONTACT_NO_REPLY_EMAIL?: string;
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
  const noReplyEmail =
    typeof env.CONTACT_NO_REPLY_EMAIL === 'string' ? env.CONTACT_NO_REPLY_EMAIL.trim() : '';
  const toEmail =
    (typeof env.CONTACT_TO_EMAIL === 'string' ? env.CONTACT_TO_EMAIL.trim() : '') ||
    DEFAULT_CONTACT_TO_EMAIL;

  if (
    !kvStore ||
    !resendApiKey ||
    isPlaceholderConfig(resendApiKey) ||
    !fromEmail ||
    isPlaceholderConfig(fromEmail) ||
    !noReplyEmail ||
    isPlaceholderConfig(noReplyEmail) ||
    !EMAIL_REGEX.test(fromEmail) ||
    !EMAIL_REGEX.test(noReplyEmail) ||
    !EMAIL_REGEX.test(toEmail)
  ) {
    console.error(
      'Contact submission blocked: missing KAVENRIDGE_STORE, RESEND_API_KEY, CONTACT_FROM_EMAIL, or CONTACT_NO_REPLY_EMAIL.',
      {
        hasKvStore: Boolean(kvStore),
        hasResendApiKey: Boolean(resendApiKey) && !isPlaceholderConfig(resendApiKey),
        hasFromEmail: Boolean(fromEmail) && !isPlaceholderConfig(fromEmail),
        hasNoReplyEmail: Boolean(noReplyEmail) && !isPlaceholderConfig(noReplyEmail),
        validToEmail: EMAIL_REGEX.test(toEmail),
      }
    );
    return jsonResponse(
      {
        error: `Online enquiry service is not fully configured yet. Please contact us directly at contact@kavenridge.site.`,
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
    confirmationEmailDeliveryStatus: 'pending' as 'pending' | 'sent' | 'failed',
  };

  // Step 1: Mandatory durable KV write BEFORE email send
  try {
    await kvStore.put(kvKey, JSON.stringify(baseRecord));
  } catch (err) {
    console.error('KV storage write failed:', err);
    return jsonResponse(
      {
        error: `Unable to save your enquiry securely right now. Please contact us directly at contact@kavenridge.site.`,
        stored: false,
        emailDelivered: false,
      },
      503
    );
  }

  // Step 2: Send the official internal notification, then the customer acknowledgement.
  const emailSubject = `[KAVENRIDGE Enquiry ${referenceId}] ${enquiryType}: ${subject}`;
  const plainTextBody = [
    'KAVENRIDGE GROUP OF INDUSTRIES — Corporate Correspondence',
    'Engineering Strength. Global Progress.',
    'https://kavenridge.site',
    'Official contact: contact@kavenridge.site',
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
    <div style="margin:0;padding:28px 12px;background:#F1F4F7;font-family:Arial,Helvetica,sans-serif;color:#172536;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:680px;margin:0 auto;background:#FFFFFF;border:1px solid #D9E0E7;border-collapse:collapse;">
        <tr><td style="padding:30px 34px 24px;background:#071321;">
          <img src="https://kavenridge.site/x-brand-kit/kavenridge_x_profile_400x400.png" width="64" height="64" alt="KAVENRIDGE emblem" style="display:block;width:64px;height:64px;object-fit:contain;border:0;margin:0 0 18px;">
          <div style="font-size:12px;line-height:1.5;letter-spacing:2px;text-transform:uppercase;color:#D0D7DF;font-weight:700;">KAVENRIDGE GROUP OF INDUSTRIES</div>
          <div style="font-size:11px;line-height:1.6;letter-spacing:1.4px;color:#AAB6C4;margin-top:5px;">ENGINEERING STRENGTH. GLOBAL PROGRESS.</div>
        </td></tr>
        <tr><td style="padding:32px 34px 12px;">
          <div style="font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#647386;font-weight:700;">Corporate correspondence</div>
          <h1 style="font-size:25px;line-height:1.25;color:#071321;margin:10px 0 8px;">New Corporate Enquiry</h1>
          <p style="font-size:14px;line-height:1.7;color:#536274;margin:0;">A new enquiry has been submitted through the official KAVENRIDGE website. Review the details below and reply directly to the sender using this email's Reply function.</p>
          <div style="display:inline-block;margin-top:18px;padding:9px 13px;background:#EEF2F6;border:1px solid #D9E0E7;color:#172536;font-size:12px;font-weight:700;letter-spacing:.5px;">REFERENCE&nbsp; ${escapeHtml(referenceId)}</div>
        </td></tr>
        <tr><td style="padding:18px 34px 30px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;font-size:13px;">
            <tr><td style="width:34%;padding:11px 10px;border-bottom:1px solid #E5E9EE;color:#647386;font-weight:700;">Submitted (UTC)</td><td style="padding:11px 10px;border-bottom:1px solid #E5E9EE;color:#172536;">${escapeHtml(submittedAt)}</td></tr>
            <tr><td style="padding:11px 10px;border-bottom:1px solid #E5E9EE;color:#647386;font-weight:700;">Enquiry type</td><td style="padding:11px 10px;border-bottom:1px solid #E5E9EE;color:#172536;">${escapeHtml(enquiryType)}</td></tr>
            <tr><td style="padding:11px 10px;border-bottom:1px solid #E5E9EE;color:#647386;font-weight:700;">Full name</td><td style="padding:11px 10px;border-bottom:1px solid #E5E9EE;color:#172536;">${escapeHtml(fullName)}</td></tr>
            <tr><td style="padding:11px 10px;border-bottom:1px solid #E5E9EE;color:#647386;font-weight:700;">Company</td><td style="padding:11px 10px;border-bottom:1px solid #E5E9EE;color:#172536;">${escapeHtml(company)}</td></tr>
            <tr><td style="padding:11px 10px;border-bottom:1px solid #E5E9EE;color:#647386;font-weight:700;">Business email</td><td style="padding:11px 10px;border-bottom:1px solid #E5E9EE;color:#172536;"><a href="mailto:${escapeHtml(email)}" style="color:#173D63;">${escapeHtml(email)}</a></td></tr>
            <tr><td style="padding:11px 10px;border-bottom:1px solid #E5E9EE;color:#647386;font-weight:700;">Country / region</td><td style="padding:11px 10px;border-bottom:1px solid #E5E9EE;color:#172536;">${escapeHtml(country)}</td></tr>
            <tr><td style="padding:11px 10px;border-bottom:1px solid #E5E9EE;color:#647386;font-weight:700;">Subject</td><td style="padding:11px 10px;border-bottom:1px solid #E5E9EE;color:#172536;">${escapeHtml(subject)}</td></tr>
          </table>
          <h2 style="font-size:13px;letter-spacing:1px;text-transform:uppercase;color:#647386;margin:26px 0 10px;">Message</h2>
          <div style="padding:18px;background:#F5F7F9;border:1px solid #E1E6EB;color:#263648;font-size:14px;line-height:1.75;white-space:pre-wrap;">${escapeHtml(message)}</div>
        </td></tr>
        <tr><td style="padding:22px 34px;background:#071321;color:#D0D7DF;">
          <div style="font-size:12px;font-weight:700;letter-spacing:1.2px;">KAVENRIDGE GROUP OF INDUSTRIES</div>
          <div style="font-size:12px;line-height:1.8;color:#AAB6C4;margin-top:7px;">Official correspondence: <a href="mailto:contact@kavenridge.site" style="color:#FFFFFF;text-decoration:underline;">contact@kavenridge.site</a><br><a href="https://kavenridge.site" style="color:#FFFFFF;text-decoration:underline;">kavenridge.site</a></div>
          <div style="font-size:10px;line-height:1.6;color:#8290A0;margin-top:14px;">This notification contains information submitted through the KAVENRIDGE corporate enquiry form. Please handle the information as confidential business correspondence.</div>
        </td></tr>
      </table>
    </div>
  `.trim();

  const sendEmail = async (payload: Record<string, unknown>, idempotencyKey: string) => {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 10_000) : null;
    try {
      const response = await fetchImpl(RESEND_API_URL, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
          'Idempotency-Key': idempotencyKey,
        },
        body: JSON.stringify(payload),
        signal: controller?.signal,
      });
      const responseText = await response.text();
      let data: {id?: string; message?: string} | null = null;
      try {
        data = JSON.parse(responseText) as {id?: string; message?: string};
      } catch {
        data = null;
      }
      return {ok: response.ok, status: response.status, id: data?.id || '', error: (data?.message || `HTTP ${response.status}`).slice(0, 240)};
    } catch (err) {
      return {
        ok: false,
        status: 0,
        id: '',
        error: err instanceof Error ? err.message.slice(0, 240) : 'Network failure',
      };
    } finally {
      if (timeoutId !== null) clearTimeout(timeoutId);
    }
  };

  try {
    // Internal notification: official contact identity; replying targets the customer.
    const internalResult = await sendEmail({
      from: `${OFFICIAL_CORPORATE.companyName} <${fromEmail}>`,
      to: [toEmail],
      reply_to: email,
      subject: emailSubject,
      text: plainTextBody,
      html: htmlBody,
    }, `kavenridge-enquiry-internal-${referenceId}`);

    if (!internalResult.ok) {
      console.error(`Resend internal notification failed for ${referenceId}:`, internalResult.status, internalResult.error);
      await kvStore.put(kvKey, JSON.stringify({
        ...baseRecord,
        emailDeliveryStatus: 'failed',
        confirmationEmailDeliveryStatus: 'not_sent',
        emailErrorStatus: internalResult.status,
        emailErrorDetail: internalResult.error,
      })).catch(() => undefined);
      return jsonResponse({
        error: `Your enquiry could not be fully processed by our correspondence service. Please contact contact@kavenridge.site and quote ${referenceId}.`,
        referenceId,
        stored: true,
        emailDelivered: false,
        confirmationEmailDelivered: false,
      }, 502);
    }

    const confirmationText = [
      'KAVENRIDGE GROUP OF INDUSTRIES',
      'Engineering Strength. Global Progress.',
      '',
      `Dear ${fullName},`,
      'Thank you for contacting KAVENRIDGE GROUP OF INDUSTRIES. We have received your enquiry and recorded it in our correspondence system.',
      `Reference ID: ${referenceId}`,
      `Enquiry type: ${enquiryType}`,
      `Subject: ${subject}`,
      `Received (UTC): ${submittedAt}`,
      '',
      'Our team will review your message. To reply or provide additional information, contact contact@kavenridge.site and quote your reference ID.',
      '',
      'This is an automated acknowledgement. Please do not reply to this no-reply address.',
      '',
      'KAVENRIDGE GROUP OF INDUSTRIES',
      'https://kavenridge.site',
      'contact@kavenridge.site',
    ].join('\\n');

    const confirmationHtml = `
      <div style="margin:0;padding:28px 12px;background:#F1F4F7;font-family:Arial,Helvetica,sans-serif;color:#172536;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:640px;margin:0 auto;background:#FFFFFF;border:1px solid #D9E0E7;border-collapse:collapse;">
          <tr><td style="padding:28px 32px;background:#071321;color:#FFFFFF;">
            <div style="font-size:12px;letter-spacing:2px;font-weight:700;">KAVENRIDGE GROUP OF INDUSTRIES</div>
            <div style="font-size:11px;letter-spacing:1.4px;color:#AAB6C4;margin-top:6px;">ENGINEERING STRENGTH. GLOBAL PROGRESS.</div>
          </td></tr>
          <tr><td style="padding:30px 32px;">
            <p style="font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#647386;font-weight:700;">Enquiry acknowledgement</p>
            <h1 style="font-size:24px;line-height:1.3;color:#071321;">We have received your enquiry</h1>
            <p style="font-size:14px;line-height:1.7;color:#536274;">Dear ${escapeHtml(fullName)}, thank you for contacting KAVENRIDGE GROUP OF INDUSTRIES. Your message has been received and recorded.</p>
            <div style="padding:14px 16px;background:#EEF2F6;border:1px solid #D9E0E7;margin:20px 0;">
              <div style="font-size:10px;letter-spacing:1.2px;color:#647386;font-weight:700;">YOUR REFERENCE</div>
              <div style="font-size:20px;font-weight:700;color:#071321;margin-top:5px;">${escapeHtml(referenceId)}</div>
            </div>
            <p style="font-size:13px;line-height:1.7;color:#536274;"><strong>Enquiry:</strong> ${escapeHtml(enquiryType)}<br><strong>Subject:</strong> ${escapeHtml(subject)}<br><strong>Received (UTC):</strong> ${escapeHtml(submittedAt)}</p>
            <p style="font-size:14px;line-height:1.7;color:#536274;">Our team will review your message. To reply or send additional information, email <a href="mailto:contact@kavenridge.site" style="color:#173D63;">contact@kavenridge.site</a> and include your reference number.</p>
          </td></tr>
          <tr><td style="padding:20px 32px;background:#071321;color:#D0D7DF;font-size:12px;line-height:1.8;">
            <strong>KAVENRIDGE GROUP OF INDUSTRIES</strong><br>
            <a href="https://kavenridge.site" style="color:#FFFFFF;">kavenridge.site</a> · <a href="mailto:contact@kavenridge.site" style="color:#FFFFFF;">contact@kavenridge.site</a><br>
            <span style="color:#AAB6C4;">Automated acknowledgement sent from a no-reply address. Replies are directed to our official contact desk.</span>
          </td></tr>
        </table>
      </div>
    `.trim();

    const customerResult = await sendEmail({
      from: `${OFFICIAL_CORPORATE.companyName} <${noReplyEmail}>`,
      to: [email],
      reply_to: fromEmail,
      subject: `We received your enquiry — ${referenceId}`,
      text: confirmationText,
      html: confirmationHtml,
    }, `kavenridge-enquiry-confirmation-${referenceId}`);

    const deliveredAt = new Date().toISOString();
    await kvStore.put(kvKey, JSON.stringify({
      ...baseRecord,
      emailDeliveryStatus: 'sent',
      confirmationEmailDeliveryStatus: customerResult.ok ? 'sent' : 'failed',
      internalResendEmailId: internalResult.id,
      confirmationResendEmailId: customerResult.id || null,
      deliveredAt,
      ...(customerResult.ok ? {} : {
        confirmationEmailErrorStatus: customerResult.status,
        confirmationEmailErrorDetail: customerResult.error,
      }),
    })).catch((updateErr) => {
      console.error(`Post-delivery KV status update warning for ${referenceId}:`, updateErr);
    });

    if (!customerResult.ok) {
      console.error(`Customer acknowledgement failed for ${referenceId}:`, customerResult.status, customerResult.error);
    }

    return jsonResponse({
      referenceId,
      submittedAt,
      stored: true,
      emailDelivered: true,
      confirmationEmailDelivered: customerResult.ok,
    }, 201);
  } catch (err) {
    console.error(`Resend network/timeout failure for ${referenceId}:`, err);
    await kvStore.put(kvKey, JSON.stringify({
      ...baseRecord,
      emailDeliveryStatus: 'failed',
      emailErrorDetail: err instanceof Error ? err.message.slice(0, 240) : 'Network failure',
    })).catch(() => undefined);
    return jsonResponse({
      error: `Your enquiry was saved as ${referenceId}, but the email service could not complete delivery. Please contact contact@kavenridge.site and quote this reference.`,
      referenceId,
      stored: true,
      emailDelivered: false,
      confirmationEmailDelivered: false,
    }, 502);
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
