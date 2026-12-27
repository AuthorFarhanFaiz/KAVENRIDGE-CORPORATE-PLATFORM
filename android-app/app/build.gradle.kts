import java.util.Properties

plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
    alias(libs.plugins.kotlin.compose)
}

val keystorePropertiesFile = rootProject.file("keystore.properties")
val keystoreProperties = Properties().apply {
    if (keystorePropertiesFile.exists()) {
        keystorePropertiesFile.inputStream().use { load(it) }
    }
}

android {
    namespace = "com.kavenridge.group"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.kavenridge.group"
        minSdk = 26
        targetSdk = 35
        versionCode = 4
        versionName = "2.2.0"

        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"

        val apiOrigin = System.getenv("KAVENRIDGE_API_BASE_URL")
            ?.trim()
            ?.takeIf { it.startsWith("https://") }
            ?: "https://kavenridge-corporate-platform.farhanfaiz-author.workers.dev"

        // Single maintainable website configuration: uses verified Worker URL while custom domain DNS is inactive.
        val websiteOrigin = System.getenv("KAVENRIDGE_WEBSITE_URL")
            ?.trim()
            ?.takeIf { it.startsWith("https://") }
            ?: "https://kavenridge-corporate-platform.farhanfaiz-author.workers.dev"

        val filmMp4Url = System.getenv("KAVENRIDGE_FILM_MP4_URL")
            ?.trim()
            ?.takeIf { it.startsWith("https://") }
            ?: ""

        buildConfigField("String", "API_BASE_URL", "\"$apiOrigin\"")
        buildConfigField("String", "WEBSITE_URL", "\"$websiteOrigin\"")
        buildConfigField("String", "CONTACT_EMAIL", "\"contact@kavenridge.site\"")
        buildConfigField("String", "CORPORATE_FILM_MP4_URL", "\"$filmMp4Url\"")
    }

    signingConfigs {
        if (keystorePropertiesFile.exists()) {
            val storePath = keystoreProperties.getProperty("storeFile")?.trim().orEmpty()
            if (storePath.isNotEmpty()) {
                val resolved = rootProject.file(storePath)
                create("release") {
                    storeFile = if (resolved.exists()) resolved else file(storePath)
                    storePassword = keystoreProperties.getProperty("storePassword")
                    keyAlias = keystoreProperties.getProperty("keyAlias")
                    keyPassword = keystoreProperties.getProperty("keyPassword")
                }
            }
        } else {
            val envPath = System.getenv("KAVENRIDGE_KEYSTORE_PATH")?.trim().orEmpty()
            if (envPath.isNotEmpty()) {
                val resolved = rootProject.file(envPath)
                create("release") {
                    storeFile = if (resolved.exists()) resolved else file(envPath)
                    storePassword = System.getenv("KAVENRIDGE_KEYSTORE_PASSWORD")
                    keyAlias = System.getenv("KAVENRIDGE_KEYSTORE_ALIAS")
                    keyPassword = System.getenv("KAVENRIDGE_KEY_PASSWORD") ?: System.getenv("KAVENRIDGE_KEYSTORE_PASSWORD")
                }
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
            signingConfigs.findByName("release")?.let {
                signingConfig = it
            }
        }
        debug {
            isDebuggable = true
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }

    buildFeatures {
        compose = true
        buildConfig = true
    }

    testOptions {
        unitTests.isReturnDefaultValues = true
    }

    packaging {
        resources {
            excludes += "/META-INF/{AL2.0,LGPL2.1}"
        }
    }
}

dependencies {
    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.core.splashscreen)
    implementation(libs.androidx.lifecycle.runtime.ktx)
    implementation(libs.androidx.lifecycle.runtime.compose)
    implementation(libs.androidx.lifecycle.viewmodel.compose)
    implementation(libs.androidx.activity.compose)
    implementation(platform(libs.androidx.compose.bom))
    implementation(libs.androidx.ui)
    implementation(libs.androidx.ui.graphics)
    implementation(libs.androidx.ui.tooling.preview)
    implementation(libs.androidx.material3)
    implementation(libs.androidx.material.icons.core)
    implementation(libs.androidx.navigation.compose)
    implementation(libs.androidx.datastore.preferences)

    testImplementation(libs.junit)
    testImplementation(libs.kotlinx.coroutines.test)
    testImplementation(libs.org.json)

    androidTestImplementation(libs.androidx.junit)
    androidTestImplementation(libs.androidx.espresso.core)
    androidTestImplementation(platform(libs.androidx.compose.bom))
    androidTestImplementation(libs.androidx.ui.test.junit4)
    androidTestImplementation(libs.androidx.navigation.testing)

    debugImplementation(libs.androidx.ui.tooling)
    debugImplementation(libs.androidx.ui.test.manifest)
}
