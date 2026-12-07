# Android release checklist

This project uses Capacitor 7 (`com.fitme.fitness`, app name `Fitme`). On a machine with Android Studio, Android SDK Platform Tools, JDK 17+, and Gradle available:

```bash
npm install
npx cap add android       # only on the first Android project setup
npx cap sync android
npx cap open android
```

In Android Studio, test on a physical Android phone first. Verify onboarding, sign-up/sign-in, offline mode, food logging, exercise set logging, sync after reconnecting, and app relaunch. Test at least one small-screen phone and one recent Android version.

For a signed release, use Android Studio **Build > Generate Signed Bundle / APK > APK**, create a private release keystore, and store its passwords securely outside the repository. Keep a protected backup of the keystore: updates to the published app must use the same signing identity. Do not share the keystore or passwords in source control.

The current source package does not contain an APK or a release keystore. Those require the Android SDK/build environment and a signing key controlled by the app owner.
