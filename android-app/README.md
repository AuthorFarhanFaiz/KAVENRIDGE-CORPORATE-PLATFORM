# KAVENRIDGE GROUP OF INDUSTRIES — Native Android Application

Official native Android application for **KAVENRIDGE GROUP OF INDUSTRIES**, built with **Kotlin**, **Jetpack Compose**, and **Material 3**, connected to the live corporate platform at `https://kavenridge-corporate-platform.farhanfaiz-author.workers.dev`.

## Features & Architecture
- **Package ID**: `com.kavenridge.group` (`minSdk = 26`, `targetSdk = 35`, `compileSdk = 35`)
- **Branding**: Official KAVENRIDGE geometric vector emblem (`KavenridgeLogo.kt`), Midnight Navy (`#071321`), Deep Corporate Navy (`#0B1B2B`), Graphite (`#1C2632`), Metallic Silver (`#C4CBD3`), plus designed Light Mode (`#FFFFFF`, `#F4F6F8`).
- **Sections**: Home, About Us, Business Sectors, Solutions, Our Approach, Leadership, Insights (live sync from `/api/insights` with offline fallback & retry), and Contact (`kavenridge.group@gmail.com` direct email intent + HTTPS `/api/contact` submission).
- **Adaptive Layouts**: Bottom navigation bar on smartphones and `NavigationRail` + two-column grids on tablets (`>= 600dp`).
- **Splash Screen & Adaptive Icons**: Android 12+ `SplashScreen` API (`Theme.Kavenridge.Splash`) and Midnight Navy adaptive vector launcher icons.
- **Security**: HTTPS-only (`cleartextTrafficPermitted="false"`), backups disabled (`allowBackup="false"`), R8 code shrinking + log stripping enabled in release builds.

---

## Separating Into GitHub Repository `KAVENRIDGE-ANDROID-APP`
Push only the `/android-app` folder contents to your separate GitHub repository:

```bash
cd android-app
git init -b main
git add .
git commit -m "Initial native Android app for KAVENRIDGE GROUP OF INDUSTRIES"
git remote add origin https://github.com/AuthorFarhanFaiz/KAVENRIDGE-ANDROID-APP.git
git push -u origin main
```

Once pushed, the included `.github/workflows/android-release.yml` workflow will automatically build `app-debug.apk` (and signed release APK/AAB once signing secrets are added).

---

## Building Locally in Android Studio / Gradle

### 1. Open Project
Open `/android-app` in **Android Studio** (JDK 17, Android SDK 35) and allow Gradle sync to complete.

### 2. Build Debug APK
```bash
# Using Android Studio Terminal or local Gradle 8.10.2
gradle assembleDebug
```
Output: `app/build/outputs/apk/debug/app-debug.apk`

### 3. Generate Signing Keystore (First Time Only)
```bash
mkdir -p app/release
keytool -genkeypair -v \
  -keystore app/release/kavenridge-release.jks \
  -keyalg RSA -keysize 4096 -validity 10000 \
  -alias kavenridge_release
```
Copy `keystore.properties.example` to `keystore.properties` and enter your passwords. Never commit `keystore.properties` or `.jks` files.

### 4. Build Signed Release APK & Google Play App Bundle (`.aab`)
```bash
gradle assembleRelease bundleRelease
```
Outputs:
- Signed APK: `app/build/outputs/apk/release/app-release.apk`
- Google Play Bundle: `app/build/outputs/bundle/release/app-release.aab`

---

## Installing the APK on Android Devices
- **Via USB (ADB)**:
  ```bash
  adb install -r app/build/outputs/apk/release/app-release.apk
  ```
- **Direct Device Install**: Transfer `app-release.apk` to an Android device, tap to open, and allow installation from the file manager when prompted.

## Google Play Store Publishing Checklist
1. Enroll in Google Play Console and create the app (`com.kavenridge.group`).
2. Upload `app/build/outputs/bundle/release/app-release.aab` to an Internal / Closed Testing track with Play App Signing enabled.
3. Provide store listing graphics (512x512 icon, 1024x500 feature graphic, phone and tablet screenshots).
4. Set Privacy Policy URL to `https://kavenridge-corporate-platform.farhanfaiz-author.workers.dev/privacy-policy` and complete the Data Safety declaration (contact form fields submitted voluntarily for business correspondence only).
