# KAVENRIDGE GROUP OF INDUSTRIES — Ownership, Deployment & Operations Guide

This repository contains two cleanly separated deliverables:
1. **Corporate Web Application** (Root directory: React 19 + TypeScript + Tailwind CSS v4 + Express / Cloudflare Workers)
2. **Native Android Application** (`/android-app`: Kotlin + Jetpack Compose)

---

## 1. Web Application — Environment Variables
See `.env.example` for supported environment variables:
- `APP_URL`: Public HTTPS origin of the deployed site (used for `robots.txt` and `sitemap.xml`).
- `ADMIN_PASSCODE`: Optional server-side passcode for the Editorial CMS (`/editorial`).
  - If omitted on first launch, `/editorial` provides a one-time secure server setup form that hashes and stores your chosen administrator passcode using `scrypt`.
- `SESSION_SECRET`: Optional HMAC signing secret for editorial session tokens (defaults to a fresh cryptographic 256-bit in-memory key if omitted).

---

## 2. Web Deployment — Cloudflare Workers (Production)
1. Install dependencies and build the static bundle:
   ```bash
   npm install
   npm run build
   ```
2. Configure Cloudflare KV (optional, for persistent edge storage of `/api/contact` and `/api/insights`):
   - Create a KV namespace in Cloudflare Dashboard or via Wrangler:
     ```bash
     npx wrangler kv namespace create KAVENRIDGE_STORE
     ```
   - Uncomment the `[[kv_namespaces]]` block in `wrangler.toml` and insert the returned namespace ID.
3. Deploy to Cloudflare Workers:
   ```bash
   npx wrangler deploy
   ```

## 3. Web Deployment — Node / Express Server
For Node.js container or VM hosting:
```bash
npm install
npm run build
npm run start
```
The server runs on port `3000`, serves `dist/`, enforces security headers (CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`), rate-limits `/api/contact` and `/api/admin/*`, and persists editorial updates and enquiries under `server-data/`.

---

## 4. Native Android Application (APK & Google Play)
See `android-app/README.md` for complete Gradle build, keystore signing, signed release APK, and Play Store `.aab` generation instructions.
