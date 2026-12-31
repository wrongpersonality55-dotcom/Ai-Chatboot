# Hoor landing page

A static, responsive landing page for GitHub Pages or Vercel. It has no build step, backend, analytics, external fonts, or third-party tracking scripts. The bundled Android launcher icon is copied to `hoor-icon.png`.

## Configure the APK download

Edit `config.js` and set `releaseUrl` to the exact APK asset URL in your GitHub Release. The current `config.js` URL is `https://wrongpersonality55-dotcom.github.io/ai-chatapp/`, which is a GitHub Pages-style web app URL, not a direct `.apk` asset URL. The landing-page button therefore says **Open Hoor** and opens that web app. To offer APK installation, replace `releaseUrl` with the direct `.apk` asset URL from a GitHub Release; then update the button copy and Android install guidance accordingly. This package does not build an APK.

## Publish an APK without the Play Store

1. Build a signed release APK in Android Studio (`Build` → `Generate Signed Bundle / APK` → `APK`). Keep your signing key private and backed up.
2. In your GitHub repository, create a Release (for example, tag `v1.0.0`).
3. Attach the built `.apk` file under the release assets and publish the release.
4. Copy the APK asset's direct download URL into `config.js` (or use the release page URL if you prefer users to review release notes first).
5. Commit and deploy this landing page. No Play Store listing is required for GitHub-hosted distribution. Users may need to permit installation from the browser or file manager they used to download the APK.

For GitHub Pages, publish the contents of this folder as the site root. For Vercel, import the repository and use the default static deployment (no build command; output directory `.`).

## Accuracy note

The supplied Android project stores app data using Android Room, not browser `localStorage`. Its manifest does not declare the Android `INTERNET` permission. This page describes local Android storage accordingly. The package README included with the source archive contains stale AI Studio/Gemini setup instructions; verify and remove any obsolete build configuration before creating a public release. This landing page is not a security audit.
