plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

val appPackageId = project.findProperty("appPackageId") as String? ?: "com.example.miwebapp"
val appName = project.findProperty("appName") as String? ?: "Mi Web App"
val appVersionCode = (project.findProperty("appVersionCode") as String?)?.toIntOrNull() ?: 1
val appVersionName = project.findProperty("appVersionName") as String? ?: "1.0.0"
val appMode = project.findProperty("appMode") as String? ?: "online"
val appUrl = project.findProperty("appUrl") as String? ?: "https://example.com"
val appEntryFile = project.findProperty("appEntryFile") as String? ?: "index.html"
val appThemeColor = project.findProperty("appThemeColor") as String? ?: "#0F172A"
val appPullToRefresh = (project.findProperty("appPullToRefresh") as String?)?.toBooleanStrictOrNull() ?: true
val appAllowExternalLinks = (project.findProperty("appAllowExternalLinks") as String?)?.toBooleanStrictOrNull() ?: true
val appKeepScreenOn = (project.findProperty("appKeepScreenOn") as String?)?.toBooleanStrictOrNull() ?: false

fun escapeString(value: String): String =
    value.replace("\\", "\\\\").replace("\"", "\\\"")

android {
    namespace = "com.webview.wrapper"
    compileSdk = 35

    defaultConfig {
        applicationId = appPackageId
        minSdk = 24
        targetSdk = 35
        versionCode = appVersionCode
        versionName = appVersionName

        resValue("string", "app_name", escapeString(appName))
        buildConfigField("String", "APP_MODE", "\"${escapeString(appMode)}\"")
        buildConfigField("String", "APP_URL", "\"${escapeString(appUrl)}\"")
        buildConfigField("String", "ENTRY_FILE", "\"${escapeString(appEntryFile)}\"")
        buildConfigField("String", "THEME_COLOR", "\"${escapeString(appThemeColor)}\"")
        buildConfigField("boolean", "PULL_TO_REFRESH", appPullToRefresh.toString())
        buildConfigField("boolean", "ALLOW_EXTERNAL_LINKS", appAllowExternalLinks.toString())
        buildConfigField("boolean", "KEEP_SCREEN_ON", appKeepScreenOn.toString())
    }

    signingConfigs {
        val keystoreFile = file("release.keystore")
        if (keystoreFile.exists()) {
            create("release") {
                storeFile = keystoreFile
                storePassword = System.getenv("KEYSTORE_PASSWORD") ?: ""
                keyAlias = System.getenv("KEY_ALIAS") ?: ""
                keyPassword = System.getenv("KEY_PASSWORD") ?: ""
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            val releaseSigning = signingConfigs.findByName("release")
            signingConfig = releaseSigning ?: signingConfigs.getByName("debug")
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }

    buildFeatures {
        buildConfig = true
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.15.0")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("androidx.webkit:webkit:1.12.1")
    implementation("androidx.swiperefreshlayout:swiperefreshlayout:1.1.0")
    implementation("androidx.activity:activity-ktx:1.9.3")
}
