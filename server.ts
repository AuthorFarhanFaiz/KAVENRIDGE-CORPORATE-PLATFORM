import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express, {NextFunction, Request, Response} from 'express';
import {createServer as createViteServer} from 'vite';
import {
  BUSINESS_SECTORS,
  INITIAL_INSIGHTS,
  INSIGHT_CATEGORIES,
  InsightArticle,
  InsightCategory,
} from './src/data/kavenridgeData.ts';

dotenv.config();

const PORT = 3000;
const ROOT_DIR = process.cwd();
const DATA_DIR = path.resolve(ROOT_DIR, 'server-data');
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, {recursive: true});
  }
}

function resolveDataFile(filename: string): string {
  const safeName = path.basename(filename);
  const resolved = path.resolve(DATA_DIR, safeName);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid data file path');
  }
  return resolved;
}

function readJsonFile<T>(filename: string, fallback: T): T {
  ensureDataDir();
  const filePath = resolveDataFile(filename);
  if (!fs.existsSync(filePath)) {
    return fallback;
  }
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJsonFile(filename: string, data: unknown): void {
  ensureDataDir();
  const filePath = resolveDataFile(filename);
  const tmpPath = `${filePath}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpPath, filePath);
}

interface AdminCredentialStore {
  salt: string;
  hash: string;
  createdAt: string;
}

function hashPasscode(passcode: string, saltHex?: string): {salt: string; hash: string} {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passcode, salt, 64).toString('hex');
  return {salt, hash: derived};
}

function safeEqualHex(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) {
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

function createSessionToken(): string {
  const exp = Date.now() + 1000 * 60 * 60 * 8; // 8 hours
  const payload = Buffer.from(JSON.stringify({role: 'editorial_admin', exp})).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifySessionToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  if (!safeEqualHex(sig, expectedSig)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return parsed.role === 'editorial_admin' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

// Sliding-window in-memory rate limiter
const rateBuckets = new Map<string, number[]>();
function createRateLimiter(maxRequests: number, windowMs: number) {
  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const key = `${req.path}:${ip}`;
    const now = Date.now();
    const entries = (rateBuckets.get(key) || []).filter((ts) => now - ts < windowMs);
    if (entries.length >= maxRequests) {
      res.status(429).json({
        error: 'Too many requests. Please wait a few minutes before trying again.',
      });
      return;
    }
    entries.push(now);
    rateBuckets.set(key, entries);
    next();
  };
}

function requireMutatingHeader(req: Request, res: Response, next: NextFunction): void {
  const xrw = req.get('X-Requested-With');
  const contentType = req.get('Content-Type') || '';
  if (xrw !== 'XMLHttpRequest' && !contentType.includes('application/json')) {
    res.status(403).json({error: 'Invalid request origin or header.'});
    return;
  }
  next();
}

function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  const auth = req.get('Authorization') || '';
  const match = auth.match(/^Bearer\s+(.+)$/i);
  if (!match || !verifySessionToken(match[1])) {
    res.status(401).json({error: 'Unauthorized editorial session.'});
    return;
  }
  next();
}

function isValidAdminPasscode(input: string): boolean {
  const configured = (process.env.ADMIN_PASSCODE || '').trim();
  if (configured.length > 0) {
    const expectedHash = crypto.createHash('sha256').update(configured).digest('hex');
    const actualHash = crypto.createHash('sha256').update(input).digest('hex');
    return safeEqualHex(actualHash, expectedHash);
  }
  const stored = readJsonFile<AdminCredentialStore | null>('admin.json', null);
  if (!stored) return false;
  const candidate = hashPasscode(input, stored.salt);
  return safeEqualHex(candidate.hash, stored.hash);
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLen);
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use(express.json({limit: '64kb'}));

  // Security headers
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    if (req.secure || req.get('x-forwarded-proto') === 'https') {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    if (process.env.NODE_ENV === 'production') {
      res.setHeader(
        'Content-Security-Policy',
        [
          "default-src 'self'",
          "script-src 'self' 'unsafe-inline'",
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          "font-src 'self' https://fonts.gstatic.com data:",
          "img-src 'self' data: blob:",
          "connect-src 'self'",
          "object-src 'none'",
          "base-uri 'self'",
        ].join('; ')
      );
    }
    next();
  });

  // Ensure initial insights data exists
  if (!fs.existsSync(resolveDataFile('insights.json'))) {
    writeJsonFile('insights.json', INITIAL_INSIGHTS);
  }

  // Technical SEO routes
  app.get('/robots.txt', (req, res) => {
    const origin =
      process.env.APP_URL ||
      `${req.get('x-forwarded-proto') || req.protocol}://${req.get('host')}`;
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /editorial',
        'Disallow: /api/',
        `Sitemap: ${origin}/sitemap.xml`,
      ].join('\n')
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const origin =
      process.env.APP_URL ||
      `${req.get('x-forwarded-proto') || req.protocol}://${req.get('host')}`;
    const articles = readJsonFile('insights.json', INITIAL_INSIGHTS);
    const staticRoutes = [
      '/',
      '/about',
      '/sectors',
      '/solutions',
      '/approach',
      '/leadership',
      '/insights',
      '/contact',
      '/privacy-policy',
      '/terms-of-use',
      '/cookie-policy',
    ];
    const sectorRoutes = BUSINESS_SECTORS.map((s) => `/sectors/${s.slug}`);
    const articleRoutes = articles.map((a) => `/insights/${a.slug}`);
    const allRoutes = [...staticRoutes, ...sectorRoutes, ...articleRoutes];

    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...allRoutes.map(
        (route) =>
          `  <url><loc>${origin}${route}</loc><changefreq>weekly</changefreq><priority>${
            route === '/' ? '1.0' : '0.8'
          }</priority></url>`
      ),
      '</urlset>',
    ].join('\n');
    res.type('application/xml').send(xml);
  });

  // Public Insights API
  app.get('/api/insights', (_req, res) => {
    const articles = readJsonFile('insights.json', INITIAL_INSIGHTS);
    res.json({articles});
  });

  app.get('/api/insights/:slug', (req, res) => {
    const articles = readJsonFile('insights.json', INITIAL_INSIGHTS);
    const found = articles.find((a) => a.slug === req.params.slug);
    if (!found) {
      res.status(404).json({error: 'Article not found.'});
      return;
    }
    res.json({article: found});
  });

  // Contact API
  const contactLimiter = createRateLimiter(5, 15 * 60 * 1000);
  app.post('/api/contact', contactLimiter, requireMutatingHeader, (req, res) => {
    const body = req.body as Record<string, unknown>;

    // Honeypot & bot timing check
    const honeypot = sanitizeText(body.website_url, 100);
    if (honeypot.length > 0) {
      res.status(400).json({error: 'Submission rejected.'});
      return;
    }
    const formStartedAt = typeof body.formStartedAt === 'number' ? body.formStartedAt : 0;
    if (formStartedAt > 0 && Date.now() - formStartedAt < 1200) {
      res.status(400).json({error: 'Please take a moment to review your enquiry before submitting.'});
      return;
    }

    const fullName = sanitizeText(body.fullName, 120);
    const company = sanitizeText(body.company, 160);
    const email = sanitizeText(body.email, 160);
    const country = sanitizeText(body.country, 100);
    const category = sanitizeText(body.category, 100);
    const subject = sanitizeText(body.subject, 200);
    const message = sanitizeText(body.message, 4000);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (fullName.length < 2 || company.length < 2 || !emailRegex.test(email)) {
      res.status(400).json({error: 'Please enter a valid name, company, and business email.'});
      return;
    }
    if (country.length < 2 || subject.length < 4 || message.length < 20) {
      res.status(400).json({
        error: 'Please ensure country, subject, and message (minimum 20 characters) are complete.',
      });
      return;
    }

    const referenceId = `KR-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    const submittedAt = new Date().toISOString();
    const record = {
      referenceId,
      fullName,
      company,
      email,
      country,
      category: category || 'General Business Enquiries',
      subject,
      message,
      submittedAt,
    };

    const existing = readJsonFile<typeof record[]>('enquiries.json', []);
    existing.unshift(record);
    writeJsonFile('enquiries.json', existing.slice(0, 500));

    res.status(201).json({referenceId, submittedAt});
  });

  // Admin / Editorial Auth API
  const adminLimiter = createRateLimiter(15, 15 * 60 * 1000);
  app.get('/api/admin/status', (_req, res) => {
    const envConfigured = (process.env.ADMIN_PASSCODE || '').trim().length > 0;
    const stored = readJsonFile<AdminCredentialStore | null>('admin.json', null);
    res.json({needsBootstrap: !envConfigured && !stored});
  });

  app.post('/api/admin/bootstrap', adminLimiter, requireMutatingHeader, (req, res) => {
    const envConfigured = (process.env.ADMIN_PASSCODE || '').trim().length > 0;
    const stored = readJsonFile<AdminCredentialStore | null>('admin.json', null);
    if (envConfigured || stored) {
      res.status(409).json({error: 'Editorial passcode is already configured.'});
      return;
    }
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
    if (passcode.length < 10) {
      res.status(400).json({error: 'Passcode must be at least 10 characters.'});
      return;
    }
    const {salt, hash} = hashPasscode(passcode);
    writeJsonFile('admin.json', {
      salt,
      hash,
      createdAt: new Date().toISOString(),
    });
    res.status(201).json({token: createSessionToken()});
  });

  app.post('/api/admin/login', adminLimiter, requireMutatingHeader, (req, res) => {
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
    if (!passcode || !isValidAdminPasscode(passcode)) {
      res.status(401).json({error: 'Invalid editorial passcode.'});
      return;
    }
    res.json({token: createSessionToken()});
  });

  app.get('/api/admin/enquiries', requireAdminAuth, (_req, res) => {
    const enquiries = readJsonFile<unknown[]>('enquiries.json', []);
    res.json({enquiries});
  });

  app.post('/api/insights', requireAdminAuth, requireMutatingHeader, (req, res) => {
    const body = req.body as Record<string, unknown>;
    const title = sanitizeText(body.title, 180);
    const category = sanitizeText(body.category, 80);
    const author = sanitizeText(body.author, 100) || 'KAVENRIDGE Technical Research';
    const excerpt = sanitizeText(body.excerpt, 400);
    const image = sanitizeText(body.image, 300);
    const paragraphs = Array.isArray(body.body)
      ? body.body.map((p) => sanitizeText(p, 3000)).filter(Boolean)
      : [];

    if (
      title.length < 6 ||
      !INSIGHT_CATEGORIES.includes(category as (typeof INSIGHT_CATEGORIES)[number]) ||
      excerpt.length < 20 ||
      paragraphs.length === 0
    ) {
      res.status(400).json({error: 'Please provide valid article fields and category.'});
      return;
    }

    const safeImage = image.startsWith('/src/assets/images/')
      ? image
      : BUSINESS_SECTORS[0].image;

    const slug = `${slugify(title)}-${crypto.randomBytes(2).toString('hex')}`;
    const wordCount = paragraphs.join(' ').split(/\s+/).length;
    const readTime = `${Math.max(2, Math.ceil(wordCount / 180))} min read`;
    const newArticle: InsightArticle = {
      slug,
      title,
      category: category as InsightCategory,
      publishedAt: new Date().toISOString().slice(0, 10),
      readTime,
      author,
      excerpt,
      image: safeImage,
      imageAlt: `${title} — KAVENRIDGE Technical Briefing`,
      body: paragraphs,
    };

    const existing = readJsonFile('insights.json', INITIAL_INSIGHTS);
    existing.unshift(newArticle);
    writeJsonFile('insights.json', existing);
    res.status(201).json({article: newArticle});
  });

  app.delete('/api/insights/:slug', requireAdminAuth, requireMutatingHeader, (req, res) => {
    const existing = readJsonFile('insights.json', INITIAL_INSIGHTS);
    const next = existing.filter((a) => a.slug !== req.params.slug);
    if (next.length === existing.length) {
      res.status(404).json({error: 'Article not found.'});
      return;
    }
    writeJsonFile('insights.json', next);
    res.json({deleted: true});
  });

  // Frontend middleware (Vite in dev, static dist/ in prod)
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(DIST_DIR, {index: false}));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(DIST_DIR, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KAVENRIDGE server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
