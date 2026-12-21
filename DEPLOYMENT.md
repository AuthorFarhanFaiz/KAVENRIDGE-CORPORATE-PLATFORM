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
2. Create and bind the mandatory Cloudflare KV namespace (`KAVENRIDGE_STORE`):
   - Create the KV namespace:
     ```bash
     npx wrangler kv namespace create KAVENRIDGE_STORE
     ```
   - Open `wrangler.toml` and replace `REPLACE_WITH_YOUR_KV_NAMESPACE_ID` with the returned namespace ID.
3. Configure Resend email delivery secrets (never commit these values to git):
   - Create an API key in Resend (`https://resend.com/api-keys`).
   - Store the Resend API key and verified sender address in Cloudflare Worker secrets:
     ```bash
     npx wrangler secret put RESEND_API_KEY
     npx wrangler secret put CONTACT_FROM_EMAIL
     ```
   - Note: `CONTACT_TO_EMAIL` defaults to `kavenridge.group@gmail.com` in `wrangler.toml` (`[vars]`). If using Resend's testing sender (`KAVENRIDGE Enquiries <onboarding@resend.dev>`), ensure the Resend account is registered/verified for `kavenridge.group@gmail.com`, or verify your own custom domain in Resend for `CONTACT_FROM_EMAIL`.
4. Deploy to Cloudflare Workers:
   ```bash
   npx wrangler deploy
   ```
5. Verify end-to-end delivery:
   - Submit an enquiry from the website (`/contact`) or Android app (**Submit Inquiry**).
   - Confirm HTTP `201` with `stored: true` and `emailDelivered: true`, verify the `enquiry:KR-...` entry in Cloudflare KV (`KAVENRIDGE_STORE`), and verify receipt in `kavenridge.group@gmail.com`.

## 3. Web Deployment — Node / Express Server
For Node.js container or VM hosting:
```bash
npm install
npm run build
npm run start
```
The server runs on port `3000`, serves `dist/`, enforces security headers (CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`), rate-limits `/api/contact` and `/api/admin/*`, and persists editorial updates and enquiries under `server-data/`.

---
