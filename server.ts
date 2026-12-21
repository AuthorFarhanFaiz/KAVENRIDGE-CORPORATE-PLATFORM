import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express, {NextFunction, Request, Response} from 'express';
import {createServer as createViteServer} from 'vite';
import {BUSINESS_DIVISIONS, ENQUIRY_TYPES} from './src/data/kavenridgeData.ts';

dotenv.config();

const PORT = 3000;
const ROOT_DIR = process.cwd();
const DATA_DIR = path.resolve(ROOT_DIR, 'server-data');
const MEDIA_DIR = path.resolve(ROOT_DIR, 'media');
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');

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

function resolveMediaFile(filename: string): string {
  const safeName = path.basename(filename);
  const mediaCandidate = path.resolve(MEDIA_DIR, safeName);
  if (mediaCandidate.startsWith(MEDIA_DIR + path.sep) && fs.existsSync(mediaCandidate)) {
    return mediaCandidate;
  }
  return resolveDataFile(safeName);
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

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLen);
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
          "media-src 'self' blob:",
          "frame-src https://www.youtube.com https://www.youtube-nocookie.com",
          "connect-src 'self'",
          "object-src 'none'",
          "base-uri 'self'",
        ].join('; ')
      );
    }
    next();
  });

  // Technical SEO routes
  app.get('/robots.txt', (req, res) => {
    const origin =
      process.env.APP_URL ||
      `${req.get('x-forwarded-proto') || req.protocol}://${req.get('host')}`;
    res.type('text/plain').send(
      ['User-agent: *', 'Allow: /', 'Disallow: /api/', `Sitemap: ${origin}/sitemap.xml`].join('\n')
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const origin =
      process.env.APP_URL ||
      `${req.get('x-forwarded-proto') || req.protocol}://${req.get('host')}`;
    const staticRoutes = [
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
    ];
    const divisionRoutes = BUSINESS_DIVISIONS.map((d) => `/businesses/${d.slug}`);
    const allRoutes = [...staticRoutes, ...divisionRoutes];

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

  // Compatibility read endpoint for existing native Android client if queried
  app.get('/api/insights', (_req, res) => {
    const articles = readJsonFile<unknown[]>('insights.json', []);
    res.json({articles});
  });

  // Contact & Partnership Enquiry API
  const contactLimiter = createRateLimiter(8, 15 * 60 * 1000);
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
      res
        .status(400)
        .json({error: 'Please take a moment to review your enquiry before submitting.'});
      return;
    }

    const fullName = sanitizeText(body.fullName, 120);
    const company = sanitizeText(body.company, 160);
    const email = sanitizeText(body.email, 160);
    const country = sanitizeText(body.country, 100);
    const rawType = sanitizeText(body.enquiryType ?? body.category, 100);
    const enquiryType = ENQUIRY_TYPES.includes(rawType as (typeof ENQUIRY_TYPES)[number])
      ? rawType
      : ENQUIRY_TYPES[0];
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
      enquiryType,
      subject,
      message,
      submittedAt,
    };

    const existing = readJsonFile<typeof record[]>('enquiries.json', []);
    existing.unshift(record);
    writeJsonFile('enquiries.json', existing.slice(0, 500));

    res.status(201).json({referenceId, submittedAt});
  });

  app.get('/downloads/KAVENRIDGE-ANDROID-APP.zip', (_req, res) => {
    const zipPath = resolveDataFile('KAVENRIDGE-ANDROID-APP.zip');
    if (!fs.existsSync(zipPath)) {
      res.status(404).json({error: 'Android archive not available.'});
      return;
    }
    res.download(zipPath, 'KAVENRIDGE-ANDROID-APP.zip');
  });

  app.get('/downloads/KAVENRIDGE-X-BRAND-KIT.zip', (_req, res) => {
    const zipPath = resolveDataFile('KAVENRIDGE-X-BRAND-KIT.zip');
    if (!fs.existsSync(zipPath)) {
      res.status(404).json({error: 'X brand kit archive not available.'});
      return;
    }
    res.download(zipPath, 'KAVENRIDGE-X-BRAND-KIT.zip');
  });

  app.get('/downloads/KAVENRIDGE-YOUTUBE-BRAND-KIT.zip', (_req, res) => {
    const zipPath = resolveDataFile('KAVENRIDGE-YOUTUBE-BRAND-KIT.zip');
    if (!fs.existsSync(zipPath)) {
      res.status(404).json({error: 'YouTube brand kit archive not available.'});
      return;
    }
    res.download(zipPath, 'KAVENRIDGE-YOUTUBE-BRAND-KIT.zip');
  });

  app.get(
    ['/watch/KAVENRIDGE-CORPORATE-FILM-1080P.mp4', '/watch/KAVENRIDGE-CORPORATE-FILM.mp4'],
    (_req, res) => {
      const filePath = resolveMediaFile('KAVENRIDGE-CORPORATE-FILM-1080P.mp4');
      if (!fs.existsSync(filePath)) {
        res.status(404).json({error: '1080p corporate brand film video not available.'});
        return;
      }
      res.sendFile(filePath, {
        headers: {
          'Content-Type': 'video/mp4',
          'Content-Disposition': 'inline; filename="KAVENRIDGE-CORPORATE-FILM-1080P.mp4"',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Expose-Headers': 'Content-Range, Content-Length, Accept-Ranges',
          'Cache-Control': 'public, max-age=3600',
        },
      });
    }
  );

  app.get(
    ['/downloads/KAVENRIDGE-CORPORATE-FILM-1080P.mp4', '/downloads/KAVENRIDGE-CORPORATE-FILM.mp4'],
    (req, res) => {
      const filePath = resolveMediaFile('KAVENRIDGE-CORPORATE-FILM-1080P.mp4');
      if (!fs.existsSync(filePath)) {
        res.status(404).json({error: '1080p corporate brand film video not available.'});
        return;
      }
      const forwardedHost = (req.get('x-forwarded-host') || req.get('host') || '').toLowerCase();
      const isCloudRunProxy = forwardedHost.endsWith('.run.app');
      const isBrowserNavigate = req.get('sec-fetch-mode') === 'navigate' && !req.headers.range;
      // Cloud Run HTTP/1.1 proxies reject single non-Range responses larger than 32 MiB with HTTP 500.
      // Redirect direct Cloud Run browser navigations to the 4 MiB chunked Range downloader page.
      if (isCloudRunProxy && isBrowserNavigate) {
        res.redirect(302, '/corporate-film?autodownload=1');
        return;
      }
      res.setHeader('Content-Type', 'video/mp4');
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader(
        'Access-Control-Expose-Headers',
        'Content-Range, Content-Length, Accept-Ranges'
      );
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.download(filePath, 'KAVENRIDGE-CORPORATE-FILM-1080P.mp4');
    }
  );

  app.get('/watch/KAVENRIDGE-CORPORATE-FILM-4K.mp4', (_req, res) => {
    const filePath = resolveDataFile('KAVENRIDGE-CORPORATE-FILM-4K.mp4');
    if (!fs.existsSync(filePath)) {
      res.status(404).json({error: 'Corporate brand film video not available.'});
      return;
    }
    res.sendFile(filePath, {
      headers: {
        'Content-Type': 'video/mp4',
        'Content-Disposition': 'inline; filename="KAVENRIDGE-CORPORATE-FILM-4K.mp4"',
        'Access-Control-Allow-Origin': '*',
      },
    });
  });

  app.get('/downloads/KAVENRIDGE-CORPORATE-FILM-4K.mp4', (_req, res) => {
    const filePath = resolveDataFile('KAVENRIDGE-CORPORATE-FILM-4K.mp4');
    if (!fs.existsSync(filePath)) {
      res.status(404).json({error: 'Corporate brand film video not available.'});
      return;
    }
    res.setHeader('Content-Type', 'video/mp4');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.download(filePath, 'KAVENRIDGE-CORPORATE-FILM-4K.mp4');
  });

  app.get('/downloads/KAVENRIDGE-CORPORATE-FILM-VO.wav', (_req, res) => {
    const filePath = resolveDataFile('KAVENRIDGE-CORPORATE-FILM-VO.wav');
    if (!fs.existsSync(filePath)) {
      res.status(404).json({error: 'Voiceover audio track not available.'});
      return;
    }
    res.download(filePath, 'KAVENRIDGE-CORPORATE-FILM-VO.wav');
  });

  app.get('/downloads/KAVENRIDGE-CORPORATE-FILM-VO.mp3', (_req, res) => {
    const filePath = resolveDataFile('KAVENRIDGE-CORPORATE-FILM-VO.mp3');
    if (!fs.existsSync(filePath)) {
      res.status(404).json({error: 'Voiceover MP3 track not available.'});
      return;
    }
    res.download(filePath, 'KAVENRIDGE-CORPORATE-FILM-VO.mp3');
  });

  app.get('/downloads/KAVENRIDGE-CORPORATE-FILM.srt', (_req, res) => {
    const filePath = resolveDataFile('KAVENRIDGE-CORPORATE-FILM.srt');
    if (!fs.existsSync(filePath)) {
      res.status(404).json({error: 'Subtitles file not available.'});
      return;
    }
    res.download(filePath, 'KAVENRIDGE-CORPORATE-FILM.srt');
  });

  app.get('/downloads/KAVENRIDGE-CORPORATE-FILM-THUMBNAIL.png', (_req, res) => {
    const filePath = resolveDataFile('KAVENRIDGE-CORPORATE-FILM-THUMBNAIL.png');
    if (!fs.existsSync(filePath)) {
      res.status(404).json({error: 'Film thumbnail not available.'});
      return;
    }
    res.download(filePath, 'KAVENRIDGE-CORPORATE-FILM-THUMBNAIL.png');
  });

  app.get('/downloads/KAVENRIDGE-CORPORATE-FILM-PACK.zip', (_req, res) => {
    const zipPath = resolveDataFile('KAVENRIDGE-CORPORATE-FILM-PACK.zip');
    if (!fs.existsSync(zipPath)) {
      res.status(404).json({error: 'Corporate brand film archive not available.'});
      return;
    }
    res.download(zipPath, 'KAVENRIDGE-CORPORATE-FILM-PACK.zip');
  });

  // Frontend middleware (Vite in dev, static dist/ in prod)
  if (process.env.NODE_ENV !== 'production') {
    app.get('/KAVENRIDGE-ANDROID-APP-2.1.0-DEBUG.apk', (_req, res) => {
      const apkPath = path.resolve(ROOT_DIR, 'KAVENRIDGE-ANDROID-APP-2.1.0-DEBUG.apk');
      if (!apkPath.startsWith(ROOT_DIR + path.sep) || !fs.existsSync(apkPath)) {
        res.status(404).json({error: 'Debug APK not available.'});
        return;
      }
      res.setHeader('Content-Type', 'application/vnd.android.package-archive');
      res.setHeader(
        'Content-Disposition',
        'attachment; filename="KAVENRIDGE-ANDROID-APP-2.1.0-DEBUG.apk"'
      );
      res.setHeader('Cache-Control', 'no-store');
      res.sendFile(apkPath);
    });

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
