/**
 * Cloudflare Workers Edge Entry Point for KAVENRIDGE GROUP OF INDUSTRIES
 * Handles security headers, technical SEO endpoints (/robots.txt, /sitemap.xml),
 * validated /api/contact submissions, and static SPA assets.
 */

import {BUSINESS_DIVISIONS, ENQUIRY_TYPES} from '../src/data/kavenridgeData';

interface Env {
  ASSETS: {
    fetch: (request: Request) => Promise<Response>;
  };
  KAVENRIDGE_STORE?: {
    get: (key: string) => Promise<string | null>;
    put: (key: string, value: string) => Promise<void>;
  };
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
      "connect-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
    ].join('; ')
  );
}

function jsonResponse(payload: unknown, status = 200): Response {
  const headers = new Headers({'Content-Type': 'application/json; charset=utf-8'});
  applySecurityHeaders(headers);
  return new Response(JSON.stringify(payload), {status, headers});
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

    if (url.pathname === '/api/contact' && request.method === 'POST') {
      let body: Record<string, unknown>;
      try {
        body = (await request.json()) as Record<string, unknown>;
      } catch {
        return jsonResponse({error: 'Invalid JSON payload.'}, 400);
      }

      if (typeof body.website_url === 'string' && body.website_url.trim().length > 0) {
        return jsonResponse({error: 'Submission rejected.'}, 400);
      }

      const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
      const company = typeof body.company === 'string' ? body.company.trim() : '';
      const email = typeof body.email === 'string' ? body.email.trim() : '';
      const country = typeof body.country === 'string' ? body.country.trim() : '';
      const rawType =
        typeof body.enquiryType === 'string'
          ? body.enquiryType.trim()
          : typeof body.category === 'string'
          ? body.category.trim()
          : ENQUIRY_TYPES[0];
      const enquiryType = ENQUIRY_TYPES.includes(rawType as (typeof ENQUIRY_TYPES)[number])
        ? rawType
        : ENQUIRY_TYPES[0];
      const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
      const message = typeof body.message === 'string' ? body.message.trim() : '';

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (
        fullName.length < 2 ||
        company.length < 2 ||
        !emailRegex.test(email) ||
        country.length < 2 ||
        subject.length < 4 ||
        message.length < 20
      ) {
        return jsonResponse({error: 'Please complete all required enquiry fields.'}, 400);
      }

      const referenceId = `KR-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
      const submittedAt = new Date().toISOString();

      if (env.KAVENRIDGE_STORE) {
        await env.KAVENRIDGE_STORE.put(
          `enquiry:${referenceId}`,
          JSON.stringify({
            referenceId,
            fullName,
            company,
            email,
            country,
            enquiryType,
            subject,
            message,
            submittedAt,
          })
        );
      }

      return jsonResponse({referenceId, submittedAt}, 201);
    }

    const assetResponse = await env.ASSETS.fetch(request);
    const wrapped = new Response(assetResponse.body, assetResponse);
    applySecurityHeaders(wrapped.headers);
    return wrapped;
  },
};
