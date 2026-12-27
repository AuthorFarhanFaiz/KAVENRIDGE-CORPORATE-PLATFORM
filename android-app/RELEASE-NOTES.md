# KAVENRIDGE GROUP OF INDUSTRIES — Release Notes (v2.2.0)

**Version Name:** `2.2.0`  
**Version Code:** `4`  
**Package ID:** `com.kavenridge.group`  
**Min SDK:** `26` (Android 8.0) · **Target / Compile SDK:** `35` (Android 15)

## v2.2.0 — Corporate Correspondence & Distribution Readiness

- Updated the official in-app business contact address to `contact@kavenridge.site`.
- Added a root-level Android QA workflow so the Android project is actually tested by GitHub Actions.
- Production release signing is gated on the private keystore and credentials. CI verifies signed APK and Android App Bundle (AAB) outputs when signing secrets are configured; debug APKs remain QA artifacts only.
- The corporate film plays inside the app with no external video redirect or direct video-download action.

---

## What Is Included in v2.2.0

1. **Dedicated Business Partnerships & OEM Collaboration Module (`PartnershipsOemScreen.kt`)**
   - Added 6 structured strategic collaboration tracks covering EPC partners, industrial technology providers, renewable energy developers, capital partners, OEM hardware suppliers, and technical consultancies.
   - Added 3 detailed OEM & supplier equipment qualification domains (Power Distribution & Switchgear, Solar PV & Inverter Systems, Industrial Control & SCADA Hardware) with pre-filled business enquiry routing.
2. **Offline Native Legal & Governance Modules (`LegalDocumentScreen.kt`)**
   - Added dedicated in-app **Privacy Policy** and **Terms of Use** screens reachable directly from the navigation drawer, Settings, and Contact form footer, plus web version links and direct legal email actions.
3. **100% Backend Schema Parity (`/api/contact`)**
   - Expanded `InquiryCategory` to include all 7 Cloudflare Worker `ENQUIRY_TYPES` (including `Other`), backed by strict input sanitization, email syntax validation, SHA-256 duplicate-submission prevention, and `mailto:` email handoff.
4. **Validated Deep-Link Routing (`MainActivity.kt`, `SecurityValidator.kt`, `AndroidManifest.xml`)**
   - Added `ACTION_VIEW` intent filters and strict allowlist host/scheme resolution for `https://kavenridge-corporate-platform.farhanfaiz-author.workers.dev/*` and `kavenridge://app/*`.
5. **Accessibility & Theme Refinements**
   - Added `LiveRegionMode.Polite` result count announcements, semantic accordion state descriptions (`Expanded`/`Collapsed`), explicit `Role.Button` interactions, fixed related-question scroll synchronization in `FaqScreen.kt`, and standardized theme option labels (`System Default`, `Midnight Dark`, `Corporate Light`).
6. **Memory-Tuned Build Configuration & Expanded Verification**
   - Configured `gradle.properties` for stable low-memory sequential execution, added unit tests covering deep-link validation, 7 inquiry categories, partnership/OEM data, and all 108 FAQ items across 18 categories.
