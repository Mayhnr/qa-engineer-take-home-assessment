# Section 3 — Appium Android automation

## Prerequisites
- Java 11+, Maven, Android Studio emulator and Appium 2.
- Install UiAutomator2: appium driver install uiautomator2.
- Download the My Demo App APK specified in the assessment.

## Run
Start the emulator and Appium server, then set:
    export ANDROID_APP="/absolute/path/to/the-assessment-apk.apk"
    export APPIUM_SERVER="http://127.0.0.1:4723"
    cd 03-appium
    mvn test

The TestNG suite contains valid-login, invalid-password and checkout-validation scenarios. Credentials can be overridden with VALID_USER and VALID_PASSWORD.

**Environment note:** Accessibility IDs vary by app build. Inspect the supplied APK with Appium Inspector and adjust page-object IDs to match. The checkout case assumes the app exposes a checkout validation flow. This project has not been run against your emulator; do not present it as executed evidence until you run it.
