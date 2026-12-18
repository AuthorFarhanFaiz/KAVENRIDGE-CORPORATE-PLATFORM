# KAVENRIDGE GROUP OF INDUSTRIES — Native Android Application (Kotlin + Jetpack Compose)

This standalone native Android project delivers the mobile experience for **KAVENRIDGE GROUP OF INDUSTRIES** using Kotlin, Jetpack Compose, Material 3, and Navigation Compose.

## Architecture & Branding
- **Package Name**: `com.kavenridge.group`
- **Visual System**: Dark Mode default (`#071321` Midnight Navy, `#0B1B2B` Deep Corporate Navy, `#1C2632` Graphite, `#C4CBD3` Metallic Silver) with full Light Mode support (`#FFFFFF`, `#F4F6F8`, `#DCE2E8`).
- **Sections Included**: Home, About Us, Business Sectors, Solutions, Leadership, Insights, and Contact (`kavenridge.group@gmail.com` direct mailto + optional HTTPS API submission).
- **Security Controls**: Cleartext HTTP disabled (`network_security_config.xml`), device/cloud backups disabled (`allowBackup="false"`), R8 code shrinking enabled in `release` builds.

## Build Instructions

### 1. Open in Android Studio
Open the `/android-app` folder directly in Android Studio (Ladybug / 2024.2+ or newer with JDK 17). Let Gradle sync dependencies.

### 2. Debug APK (Testing on Device)
```bash
cd android-app
./gradlew assembleDebug
```
Output APK: `android-app/app/build/outputs/apk/debug/app-debug.apk`

### 3. Generate Release Keystore (First Time Only)
```bash
keytool -genkeypair -v \
  -keystore android-app/app/release/kavenridge-release.jks \
  -keyalg RSA -keysize 4096 -validity 10000 \
  -alias kavenridge_release
```
Copy `android-app/keystore.properties.example` to `android-app/keystore.properties` and enter your keystore credentials (keep `keystore.properties` and `.jks` files out of Git!).

### 4. Build Signed Release APK & Play Store App Bundle (AAB)
```bash
cd android-app
export KAVENRIDGE_API_BASE_URL="https://your-kavenridge-domain.workers.dev"
./gradlew assembleRelease   # Signed Release APK
./gradlew bundleRelease     # Signed Android App Bundle (.aab) for Google Play Store
```
Outputs:
- Signed APK: `android-app/app/build/outputs/apk/release/app-release.apk`
- Play Store AAB: `android-app/app/build/outputs/bundle/release/app-release.aab`
