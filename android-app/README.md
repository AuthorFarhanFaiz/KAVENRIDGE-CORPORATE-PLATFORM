# KAVENRIDGE GROUP OF INDUSTRIES — Android Application (v2.0.0)

**Application ID:** `com.kavenridge.group`  
**Version:** `2.0.0` (`versionCode = 2`)  
**Min SDK:** 26 (Android 8.0) · **Target / Compile SDK:** 35 (Android 15)  
**Architecture:** Kotlin · Jetpack Compose · Material 3 · StateFlow · Jetpack DataStore

---

## Verified Corporate Identity

- **Company:** `KAVENRIDGE GROUP OF INDUSTRIES`
- **Tagline:** `Engineering Strength. Global Progress.`
- **Founder & CEO:** `Farhan Faiz`
- **Official Business Email:** `kavenridge.group@gmail.com`
- **Official Website (Worker Platform):** `https://kavenridge-corporate-platform.farhanfaiz-author.workers.dev`
  *(Configurable via `KAVENRIDGE_WEBSITE_URL` in `app/build.gradle.kts` — defaulted away from `kavenridge.site` while custom domain DNS is inactive.)*
- **Official YouTube Channel:** `https://youtube.com/@kavenridge_group`
- **Official Corporate Film Short:** `https://youtube.com/shorts/2jBQbgywVec?si=oqTe00wtlXejLewL`
- **Official X Profile:** `https://x.com/KavenridgeGroup`
- **Official X Video Post:** `https://x.com/KavenridgeGroup/status/2134234008619737555?a=7BEDQL3SqtlNxhPfpQg&s=19`

---

## Application Screens & Modules

1. **Home Dashboard** (`HomeScreen.kt`) — Hero corporate showcase, Corporate Film preview, 5 business divisions, solutions preview, and official channels.
2. **About KAVENRIDGE** (`AboutScreen.kt`) — Vision, mission, philosophy, strategic direction, and 6 corporate values.
3. **Corporate Profile** (`CorporateProfileScreen.kt`) — Institutional disclosure summary cleanly separating emerging plans from active commercial claims.
4. **Business Divisions & Detail** (`DivisionsScreen.kt`) — All 5 divisions with planned services, planned activities, industrial photography, and pre-filled inquiry actions.
5. **Solutions & Capabilities** (`SolutionsScreen.kt`) — 5 engineering solution frameworks.
6. **Dedicated FAQ Knowledge Base** (`FaqScreen.kt`, `KavenridgeFaqData.kt`) — **108 questions across 18 categories**, real-time keyword & category filtering, Expand/Collapse All, animated cards, Copy Answer, Share Q&A, clickable Related Questions, and empty-search support CTA.
7. **Executive Leadership** (`LeadershipScreen.kt`) — Verified Founder & CEO profile (`Farhan Faiz`) and strict governance disclosure standard.
8. **Corporate Film** (`CorporateFilmScreen.kt`) — Verified external playback on YouTube and X plus optional HTTPS MP4 stream support via build-time `KAVENRIDGE_FILM_MP4_URL`.
9. **Contact & Partnerships** (`ContactPartnershipsScreen.kt`) — 7-field Worker `/api/contact` integration with input sanitization, email validation, SHA-256 duplicate-submission prevention, timeout detection, honest receipt notice, and `mailto:` email handoff.
10. **Settings** (`SettingsScreen.kt`) — DataStore-persisted appearance theme (`System`, `Midnight Dark`, `Corporate Light`), confirmation haptics toggle, privacy/security summary, and build metadata.

---

## Setup & Build Instructions

### Prerequisites
- JDK 17 (Temurin or OpenJDK 17)
- Android Studio Ladybug / Meerkat+ (or Android SDK 35 with Build-Tools 34.0.0 / 35.0.0)

### Commands
```bash
# Run local unit tests
./gradlew testDebugUnitTest

# Run Android Lint verification
./gradlew lintDebug

# Build debug-signed APK
./gradlew assembleDebug
```

### Signed Release Builds (Local or CI)
Never store private keystores or credentials in source control.
1. Copy `keystore.properties.example` to `keystore.properties` (gitignored), or configure environment variables (`KAVENRIDGE_KEYSTORE_PATH`, `KAVENRIDGE_KEYSTORE_PASSWORD`, `KAVENRIDGE_KEYSTORE_ALIAS`).
2. Run:
   ```bash
   ./gradlew assembleRelease
   ```
3. To override platform origins securely at build time:
   - `KAVENRIDGE_API_BASE_URL`
   - `KAVENRIDGE_WEBSITE_URL`
   - `KAVENRIDGE_FILM_MP4_URL`

---

## External Backend & Domain Dependencies
- **Cloudflare Worker `/api/contact` Persistence:** The Worker validates enquiries and returns HTTP `201` with `{ referenceId, submittedAt }`, while durable KV storage depends on configuring the external `KAVENRIDGE_STORE` binding in Cloudflare Workers.
- **Custom Domain DNS:** `kavenridge.site` custom domain routing remains external to this Android project; configure `KAVENRIDGE_WEBSITE_URL` once active.
