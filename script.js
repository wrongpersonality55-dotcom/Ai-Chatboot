(() => {
  const config = window.HOOR_CONFIG || {};
  const fallback = "https://github.com/wrongpersonality55-dotcom/ai-chatapp/releases/latest";
  const releaseUrl = typeof config.releaseUrl === "string" && /^https:\/\//i.test(config.releaseUrl)
    ? config.releaseUrl : fallback;
  const button = document.getElementById("download-button");
  const message = document.getElementById("device-message");
  const androidSteps = document.getElementById("android-steps");
  const desktopNote = document.getElementById("desktop-note");
  const isAndroid = /Android/i.test(navigator.userAgent);

  button.href = releaseUrl;
  button.setAttribute("download", config.apkFileName || "hoor.apk");
  if (isAndroid) {
    message.textContent = "Android device detected — tap the button to download Hoor v" + (config.version || "") + ".";
    androidSteps.hidden = false;
    button.classList.add("download-ready");
  } else {
    message.textContent = "Download the APK here, then transfer it to your Android phone.";
    desktopNote.hidden = false;
  }
  document.getElementById("year").textContent = String(new Date().getFullYear());
})();
